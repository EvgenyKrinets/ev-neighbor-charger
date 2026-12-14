# EV Charger 0.5.0

**Upgrade notice** — A charger turned on outside EV Charger now switches off automatically after the same continuous low-power delay as an immediate panel start. Check your threshold and delay before upgrading. Defaults are 100 W and 120 seconds. An external start has no owner and creates no charge on anyone’s bill.

- Returning load, loss of power readings or switching off resets the external timer. Scheduled sessions still wait for the first load.
- Optional **EV Charger Assist** tools let the signed-in Home Assistant user check status, review personal costs and energy, start or stop charging, schedule a start and cancel their own reservation.
- No voice service is required for normal panel operation. Account identity comes from Home Assistant. Voice matching is not used.
- Updated the README with setup in English, Russian and Hebrew and corrected the history time zone and period rules.

Update via HACS, restart Home Assistant and refresh the panel. To enable voice, select **EV Charger Assist** in a compatible conversation agent and remove the physical switch from Assist exposure. Start with a status question. [Setup guide](https://github.com/EvgenyKrinets/ev-neighbor-charger#optional-voice-control-with-assist).
