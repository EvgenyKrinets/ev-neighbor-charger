# EV Charger 0.4.20

- Restore optional user permission restriction as a separate explicit opt-in switch, off by default for new and upgraded installations.
- Keep display-only kiosk preferences separate; the legacy option never opts users into permission changes.
- Save original non-admin group memberships before removing all groups. Explain that both general entity read and control access are blocked.
- Restore original groups on unload/disable, entry removal and configuration reload, preserving newly assigned administrator memberships.
- Recover saved groups after restart; roll back partial application failures.
- Update English, Russian and Hebrew setup help, README and lifecycle regression tests.
- Preserve 0.4.19 command guards, panel cleanup, scheduled charging and existing post-load timer behavior.
