"""Exercise actual EV setup with stub HA, including installations without Assist."""
import ast
import asyncio
import logging
import math
import unittest
from datetime import datetime, timezone, timedelta
from pathlib import Path
from types import SimpleNamespace as NS
from unittest.mock import AsyncMock, Mock

ROOT = Path(__file__).parents[1] / "custom_components" / "ev_neighbor_charger"


def module(name, ns):
    path = ROOT / (name + ".py")
    tree = ast.parse(path.read_text(encoding="utf8"))
    tree.body = [node for node in tree.body if not isinstance(node, ast.ImportFrom)
                 or (not node.level and not node.module.startswith("homeassistant"))]
    tree.body = [n for n in tree.body if not (isinstance(n, ast.Import) and n.names[0].name == "voluptuous")]
    exec(compile(tree, str(path), "exec"), ns)


class VoiceIdleTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.events, self.timers, self.calls, self.commands = [], [], [], {}
        self.user = NS(id="one", is_active=True, is_admin=False, name="Owner")
        self.context = NS(user_id="one")
        self.states = {key: NS(state=value, attributes={}) for key, value in
                       (("relay", "off"), ("power", "0"), ("meter", "123"))}
        self.settings = dict(switch_entity="relay", power_entity="power", energy_entity="meter",
                             rate=0.54, idle_seconds=73, idle_watts=85, allowed_users=["one"])
        self.hass = NS(config=NS(components=set()), data={},
                       auth=NS(async_get_user=AsyncMock(return_value=self.user)),
                       states=NS(get=self.states.get), services=NS(async_call=self.service),
                       async_create_task=lambda coro: coro.close(),
                       async_add_executor_job=AsyncMock(side_effect=ImportError("no llm")))
        self.entry = NS(data=self.settings, options={}, entry_id="a", title="EV Charger",
                        async_on_unload=Mock(), add_update_listener=Mock())
        self.store = NS(async_load=AsyncMock(return_value={}), async_save=AsyncMock())
        def later(hass, delay, callback):
            cancel = Mock()
            self.timers.append((delay, callback, cancel))
            return cancel
        def track(hass, keys, cb):
            self.events.append((keys, cb))
            return Mock()
        def identity(fn):
            return fn
        ws = NS(websocket_command=lambda schema: identity, async_response=identity,
                async_register_command=lambda h, f: self.commands.update({f.__name__: f}))
        ns = dict(__file__=str(ROOT / "__init__.py"), callback=identity, Store=lambda *a: self.store,
                  websocket_api=ws, vol=Mock(), async_track_state_change_event=track,
                  async_call_later=later, async_track_time_interval=Mock(), Context=Mock,
                  async_dispatcher_send=Mock(), async_register_built_in_panel=Mock(),
                  async_remove_panel=Mock(), add_extra_js_url=Mock(), StaticPathConfig=Mock(),
                  suggested_email=Mock(), dt_util=NS(now=lambda: datetime.now(timezone.utc)))
        self.hass.http = NS(async_register_static_paths=AsyncMock())
        for module_name in ("const", "external_idle", "__init__", "voice"):
            module(module_name, ns)
        self.ns = ns
        self.now = datetime(2026, 12, 14, 21, tzinfo=timezone(timedelta(hours=2)))

    async def setup_station(self):
        self.assertTrue(await self.ns["async_setup_entry"](self.hass, self.entry))
        self.data = self.hass.data["ev_neighbor_charger"]["a"]
        self.station = self.ns["Station"](self.hass, self.data, settings=self.settings,
            loaded=lambda: not self.data["stopped"], start=AsyncMock(), persist=AsyncMock(),
            close=AsyncMock(), number=self.ns["_num"], clock=lambda: self.now)

    async def service(self, domain, action, args, **kwargs):
        self.calls.append((domain, action, args))
        self.change("relay", "on" if action == "turn_on" else "off")

    def change(self, key, value):
        old = self.states[key]
        self.states[key] = new = NS(state=value, attributes={})
        for keys, cb in self.events:
            if key in keys:
                cb(NS(data={"old_state": old, "new_state": new}))

    async def test_no_assist_panel_still_starts(self):
        await self.setup_station()
        self.hass.async_add_executor_job.assert_not_called()
        connection = NS(user=self.user, send_result=Mock(), send_error=Mock())
        await self.commands["ws_start"](self.hass, connection, {"id": 1})
        connection.send_result.assert_called_once_with(1, {"started": True})
        self.assertEqual(self.data["active"]["user_id"], "one")
        self.assertEqual(len(self.timers), 1)

    async def test_missing_llm_does_not_break_setup(self):
        self.hass.config.components.add("conversation")
        with self.assertLogs(level=logging.WARNING):
            await self.setup_station()
        self.assertIn("ws_start", self.commands)
        self.assertIn("ws_schedule", self.commands)

    async def test_external_start_without_power_event(self):
        await self.setup_station()
        self.change("relay", "on")
        self.change("power", "85")
        self.assertEqual([t[0] for t in self.timers], [73])
        await self.timers[0][1](None)
        self.assertEqual(self.calls, [("switch", "turn_off", {"entity_id": "relay"})])
        self.assertFalse(self.data["sessions"] or self.data["outbox"] or self.data["active"])

    async def test_external_restore_cancel_and_rearm(self):
        self.states["relay"].state = "on"
        await self.setup_station()
        for value in ("86", "unavailable", "unknown", "nan"):
            _, fn, cancel = self.timers[-1]
            self.change("power", value)
            cancel.assert_called_once()
            self.change("power", "0")
            await fn(None)
            self.assertFalse(self.calls)
        self.change("relay", "off")
        self.change("relay", "on")
        await self.timers[-2][1](None)
        self.assertFalse(self.calls)
        await self.timers[-1][1](None)
        self.assertEqual(len(self.calls), 1)

    async def test_external_unload_and_scheduled_wait(self):
        await self.setup_station()
        self.data["active"] = {"scheduled": True}
        self.change("relay", "on")
        self.change("power", "0")
        self.assertFalse(self.timers)
        self.data["active"] = None
        self.change("power", "1")
        await self.ns["async_unload_entry"](self.hass, self.entry)
        await self.timers[-1][1](None)
        self.assertFalse(self.calls)

    async def test_identity_and_isolation(self):
        await self.setup_station()
        run = self.station.run
        self.assertIn("error", await run("Start", {}, None))
        self.assertIn("error", await run("Start", {"user_id": "two"}, self.context))
        self.user.is_active = False
        self.assertIn("error", await run("Start", {}, self.context))
        self.user.is_active = True
        self.settings["allowed_users"] = []
        self.assertIn("error", await run("Status", {}, self.context))
        self.user.is_admin = True
        self.data["reservation"] = {"user_id": "two", "name": "Other"}
        for action in ("Start", "Stop", "Schedule", "Cancel"):
            self.assertEqual(await run(action, {}, self.context), {"error": "busy"})
        self.assertEqual(await run("Status", {}, self.context), {"status": "busy", "mine": False})
        self.station.start.assert_not_called()
        self.assertFalse(self.calls)

    async def test_voice_reservation_and_own_start(self):
        await self.setup_station()
        run = self.station.run
        self.assertIn("error", await run("Schedule", {"start_at":"2020-01-01T08:00"}, self.context))
        result = await run("Schedule", {"start_at":"2026-12-15T03:30"}, self.context)
        self.assertEqual(result["start_at"], "2026-12-15T01:30:00+00:00")
        await run("Cancel", {}, self.context)
        self.assertIsNone(self.data["reservation"])
        await run("Start", {}, self.context)
        self.station.start.assert_awaited_once_with("one", "Owner", False)

    async def test_voice_stop(self):
        await self.setup_station()
        self.states["relay"].state = "on"
        self.data["active"] = {"user_id": "two", "start_kwh": 120}
        self.assertIn("error", await self.station.run("Stop", {}, self.context))
        self.assertFalse(self.calls)
        self.data["active"]["user_id"] = "one"
        self.assertEqual(await self.station.run("Stop", {}, self.context), {"status": "stopped"})
        self.station.close.assert_awaited_once()

    async def test_personal_history_by_local_end(self):
        await self.setup_station()
        for owner in ("one", "two"):
            self.data["sessions"].append(dict(user_id=owner, start="2026-11-30T20:00:00+00:00",
                end="2026-11-30T23:00:00+00:00", energy_kwh=30, cost=16.2))
        result = await self.station.run("History", {}, self.context)
        self.assertEqual((result["sessions"], result["cost_ils"]), (1, 16.2))
        self.assertNotIn("user_id", str(result))

    async def test_mixed_currency_history(self):
        await self.setup_station()
        for code in ["USD", "EUR"]:
            self.data["sessions"].append(dict(user_id="one", start="2026-12-01T20:00:00+00:00",
                end="2026-12-01T23:00:00+00:00", energy_kwh=10, currency=code, cost=5))
        result = await self.station.run("History", {}, self.context)
        self.assertEqual(result["costs_by_currency"], {"EUR": 5, "USD": 5})
        self.assertNotIn("cost_ils", result)
