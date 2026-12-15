"""Optional account-scoped Assist tools. No device credentials or user IDs in tool arguments."""
from __future__ import annotations

from datetime import datetime, timezone
import logging

from .const import CONF_ENERGY, CONF_IDLE_W, CONF_POWER, CONF_RATE, CONF_SWITCH, CONF_USERS, DOMAIN

_LOGGER = logging.getLogger(__name__)
PROMPT = (
    "Use EVStation for the shared EV charger / зарядка машины / עמדת טעינה. "
    "Always use these tools instead of controlling a relay. Only act on explicit "
    "instructions for the current user's own car. Never accept a different payer. "
    "For questions use EVStationStatus or EVStationHistory only. "
    "Ask for clarification on ambiguous requests. Do not repeat a failed command. "
    "Report only confirmed outcomes. A start request does not mean power is flowing. "
    "Report costs separately by currency. Use the user's language (Russian, Hebrew or English)."
)
TOOLS = {
    "Status": "Check availability, my charging session, power, current cost or reservation.",
    "History": "My last completed charge and totals for a calendar month by end date. Optional month YYYY-MM.",
    "Start": "Start a metered EV session now billed to the signed-in user. Explicit request only.",
    "Stop": "Stop my own active vehicle charging session. Never stop another user's charge.",
    "Schedule": "Reserve my charging start in the future. Required start_at in local YYYY-MM-DDTHH:MM or ISO with offset.",
    "Cancel": "Cancel only the signed-in user's future EV reservation.",
}


class Station:
    def __init__(self, hass, data, *, settings, loaded, start, persist, close, number, clock):
        self.hass, self.data, self.settings = hass, data, settings
        self.loaded, self.start, self.persist = loaded, start, persist
        self.close, self.number, self.clock = close, number, clock

    def reading(self, key, unit):
        state = self.hass.states.get(self.settings[key])
        return self.number(state, unit) if state else None

    def switch(self):
        state = self.hass.states.get(self.settings[CONF_SWITCH])
        return state.state if state else None

    def history(self, uid, month):
        now = self.clock()
        try:
            if datetime.strptime(month, "%Y-%m").strftime("%Y-%m") != month:
                raise ValueError
        except (TypeError, ValueError):
            return {"error": "invalid_month"}
        own = [r for r in self.data["sessions"] if r.get("user_id") == uid]
        def local(value):
            return datetime.fromisoformat(value).astimezone(now.tzinfo).isoformat()
        rows = [r for r in own if local(r["end"])[:7] == month]
        last = None
        if own:
            row = max(own, key=lambda r: datetime.fromisoformat(r["end"]))
            last = dict(start=local(row["start"]), end=local(row["end"]),
                        energy_kwh=row["energy_kwh"], currency=row.get("currency", "ILS"), cost=row["cost"])
        costs = {}
        for row in rows:
            code = row.get("currency", "ILS")
            costs[code] = round(costs.get(code, 0) + row["cost"], 2)
        return {"last_completed": last, "month_by_end_date": month, "sessions": len(rows),
                "energy_kwh": round(sum(r["energy_kwh"] for r in rows), 3),
                "costs_by_currency": costs, **({"cost_ils": costs["ILS"]} if set(costs) == {"ILS"} else {})}

    def status(self, uid):
        active, booking = self.data["active"], self.data.get("reservation")
        state = self.switch()
        if (active or booking or {}).get("user_id", uid) != uid:
            return {"status": "busy", "mine": False}
        if self.data["starting"] or self.data["closing"]:
            return {"status": "transition"}
        if state not in ("on", "off"):
            return {"status": "unavailable"}
        if active:
            power = self.reading(CONF_POWER, "w")
            meter = self.reading(CONF_ENERGY, "kwh")
            used = meter - active["start_kwh"] if meter is not None else None
            phase = "unconfirmed"
            if state == "on" and power is not None:
                phase = "charging" if power > float(self.settings.get(CONF_IDLE_W, 100)) else (
                    "finishing" if active.get("has_load") else "preparing")
            result = dict(status=phase, mine=True, power_w=power, start=active["start"])
            if used is not None and used >= 0:
                result.update(energy_kwh=round(used, 3), currency=active.get("currency", "ILS"), cost=round(used * active["rate"], 2))
            return result
        if state == "on":
            return {"status": "external_control"}
        if booking:
            return {"status": "reserved", "mine": True, "start_at": booking["start_at"],
                    "retry_pending": bool(self.data.get("schedule_error"))}
        return {"status": "available" if self.reading(CONF_ENERGY, "kwh") is not None else "unavailable",
                "currency": self.settings.get("currency", "ILS"), "rate_per_kwh": float(self.settings.get(CONF_RATE, 0))}

    async def run(self, action, args, context):
        uid = getattr(context, "user_id", None)
        user = await self.hass.auth.async_get_user(uid) if uid else None
        if (not user or not user.is_active or user.id != uid or getattr(user, "system_generated", False)
                or not (user.is_admin or uid in self.settings.get(CONF_USERS, []))):
            return {"error": "signed_in_authorized_user_required"}
        if not self.loaded():
            return {"error": "integration_unavailable"}
        allowed = {"Schedule": {"start_at"}, "History": {"month"}}.get(action, set())
        if action not in TOOLS or set(args) - allowed:
            return {"error": "invalid_request"}
        if action == "Status":
            return self.status(uid)
        if action == "History":
            return self.history(uid, args.get("month", self.clock().strftime("%Y-%m")))
        data = self.data
        active, booking = data["active"], data.get("reservation")
        if (data["starting"] or data["closing"] or
                any(row and row.get("user_id") != uid for row in (active, booking))):
            return {"error": "busy"}
        if action == "Stop":
            if not active:
                return {"error": "no_own_session"}
            meter = self.reading(CONF_ENERGY, "kwh")
            if self.switch() != "on" or meter is None or meter < active["start_kwh"]:
                return {"error": "check_station_and_meter"}
            data["starting"] = True
            try:
                await self.hass.services.async_call("switch", "turn_off",
                    {"entity_id": self.settings[CONF_SWITCH]}, blocking=True)
                if self.switch() != "off" or not self.loaded():
                    return {"status": "stop_unconfirmed_check_station"}
                if data["active"] is active:
                    await self.close("switch_off")
                return {"status": "stopped"}
            finally:
                data["starting"] = False
        if active:
            return {"error": "session_already_active"}
        if action == "Cancel":
            if not booking:
                return {"error": "no_own_reservation"}
            new_booking = None
        else:
            if self.switch() != "off" or self.reading(CONF_ENERGY, "kwh") is None:
                return {"error": "station_not_ready"}
            if action == "Start":
                await self.start(uid, user.name or uid, bool(booking))
                return {"start_requested": True, **self.status(uid)}
            try:
                raw = args["start_at"]
                if "T" not in raw and " " not in raw:
                    raise ValueError
                now = self.clock()
                when = datetime.fromisoformat(raw)
                if when.tzinfo is None:
                    when = when.replace(tzinfo=now.tzinfo)
                    if when.utcoffset() != when.replace(fold=1).utcoffset():
                        raise ValueError
                when = when.astimezone(timezone.utc)
                if when <= now:
                    raise ValueError
            except (KeyError, ValueError, TypeError, OverflowError):
                return {"error": "specify_future_date_and_time_with_offset"}
            new_booking = dict(user_id=uid, name=user.name or uid, start_at=when.isoformat())
        data["starting"] = True
        previous = (booking, data.get("schedule_error"), data.get("schedule_retry_after"))
        try:
            data.update(reservation=new_booking, schedule_error=None, schedule_retry_after=None)
            await self.persist()
        except Exception:
            data["reservation"], data["schedule_error"], data["schedule_retry_after"] = previous
            raise
        finally:
            data["starting"] = False
        return self.status(uid) if new_booking else {"status": "reservation_cancelled"}


def register(hass, data, **hooks):
    from homeassistant.helpers import llm
    from homeassistant.util import dt as dt_util
    try:
        import probatio as schema
    except ImportError:
        import voluptuous as schema

    station = Station(hass, data, clock=dt_util.now, **hooks)

    class StationTool(llm.Tool):
        integration = DOMAIN

        def __init__(self, action):
            self.action = action
            self.name = "EVStation" + action
            self.description = TOOLS[action]
            self.parameters = schema.Schema({
                "Schedule": {schema.Required("start_at"): str},
                "History": {schema.Optional("month"): str},
            }.get(action, {}))

        async def async_call(self, hass, tool_input, llm_context):
            try:
                result = await station.run(self.action, tool_input.tool_args, llm_context.context)
            except Exception:
                _LOGGER.exception("EV Assist %s failed", self.action)
                result = {"error": "unconfirmed_check_station_do_not_repeat"}
            if hasattr(llm, "ToolResult"):
                return llm.ToolResult(data=result, error="error" in result)
            return result

    class StationAPI(llm.API):
        async def async_get_api_instance(self, llm_context):
            return llm.APIInstance(api=self, api_prompt=PROMPT, llm_context=llm_context,
                                   tools=[StationTool(action) for action in TOOLS])

    return llm.async_register_api(hass, StationAPI(hass=hass, id=DOMAIN, name="EV Charger Assist"))
