# EV Charger 0.4.21

- Added a mobile charging history with date-and-time ranges in the Home Assistant time zone, per-account preferences, session cards, four totals, an interactive energy chart and manual CSV export.
- History and export use the same calendar interval and user filter. Administrators can select a neighbor, and shared-charger users can view and export their own sessions.
- Included sessions that overlap the interval and used the measured energy during that interval where available. Time-based estimates are marked with `≈` in the panel, chart and CSV.
- Added intermediate meter readings for new sessions and live history for active sessions.
- Updated English, Russian and Hebrew history labels, including right-to-left Hebrew layout.
