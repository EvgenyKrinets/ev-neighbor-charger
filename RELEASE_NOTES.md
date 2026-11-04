# EV Charger 0.4.19

Addresses HACS review #11898:

- Remove automatic user group restriction. The legacy option now controls display-only kiosk navigation; user permissions remain administrator-managed.
- One-time migration restores saved groups only for non-admin accounts still without groups, preserving subsequent administrator changes.
- Correct permission explanations in English, Russian and Hebrew, and document migration and kiosk limitations.
- Reject entry WebSocket commands after unload/removal, including old handlers after reload. Guard in-flight starts before switch activation.
- Remove the sidebar panel on unload and release kiosk navigation when the entry is unavailable.
- Lead installation instructions with HACS search, retaining custom repository setup as a fallback.
- Preserve scheduled starts, accounting, external switch detection, email and the existing post-load end timer; no 30-minute waiting timer.
