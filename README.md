<p align="center"><img src="https://raw.githubusercontent.com/EvgenyKrinets/ev-neighbor-charger/main/custom_components/ev_neighbor_charger/brand/logo.png" width="540" alt="EV Neighbor Charger"></p>

# EV Charger

Share one EV charger through Home Assistant. The Home Assistant domain remains `ev_neighbor_charger` to preserve existing installations. Each allowed user starts their own session and sees energy, cost and history. Setup, access, automatic shutoff and email delivery are configured in the UI.

[![HACS validation](https://github.com/EvgenyKrinets/ev-neighbor-charger/actions/workflows/validate.yml/badge.svg)](https://github.com/EvgenyKrinets/ev-neighbor-charger/actions/workflows/validate.yml)
[![Release](https://img.shields.io/github/v/release/EvgenyKrinets/ev-neighbor-charger)](https://github.com/EvgenyKrinets/ev-neighbor-charger/releases)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

<p align="center"><img src="https://raw.githubusercontent.com/EvgenyKrinets/ev-neighbor-charger/main/docs/ev-neighbor-charger-hero.jpg" width="100%" alt="Shared EV charging with a mobile control panel"></p>

*Presentation illustration. The actual panel is rendered inside Home Assistant.*

> **Upgrade to 0.5.0** — External starts now use automatic idle shutoff. Review the power threshold and delay before upgrading, especially if another application keeps the relay on while waiting for a vehicle. Voice control is optional.

## Features

- Optional Assist tools for personal charging, reservations, status and costs in Russian, English and Hebrew.

- One charger with a switch, cumulative energy meter (Wh/kWh) and power sensor (W/kW).
- UI configuration, tariff in one of 32 currencies (default ILS), selected Home Assistant users and automatic shutoff.
- Live power, session energy and cost, with preparing / charging / finishing states.
- Mobile charging history with calendar presets and a custom date-and-time range in the Home Assistant time zone. The panel remembers the last selection per account on the device.
- History totals, energy chart, session cards and manual CSV use the same period and user filter. Administrators can filter by neighbor. Each neighbor can see and export their own sessions.
- The history includes sessions that overlap the period. Partial energy and cost use meter readings when available. The `≈` symbol marks estimates based on elapsed time.
- English, Russian and Hebrew, including right-to-left layout.
- Optional email for session start/end and monthly per-user reports with CSV attachments.
- SMTP presets for Gmail, Yahoo, iCloud, Brevo and Mailjet, plus custom SMTP. Test sending from integration settings.
- One instance per Home Assistant installation. Minimum Home Assistant: 2025.1.0.

## Install with HACS

1. Open **HACS**, search for **EV Charger**, and download the integration.
2. Restart Home Assistant.
3. Open **Settings → Devices & services → Add integration → EV Charger** (older installations may show **EV Neighbor Charger**).
4. Select the switch, energy and power sensors, tariff, allowed users and shutoff settings.
5. Open **EV зарядка** in the sidebar.

If the integration does not yet appear in HACS search, add `https://github.com/EvgenyKrinets/ev-neighbor-charger` under **HACS → ⋮ → Custom repositories**, category **Integration**, then download it and follow the steps above.

The charger must be off and the energy sensor numeric before starting a session. Settings can later be changed using **Settings → Devices & services → EV Charger → Configure**. No YAML or external shutoff automation is needed.

## Administrator integration settings

The panel displays a **⚙ gear** only for Home Assistant administrators. Press it to open the EV Charger integration page in **Settings → Devices & services**. Select **Configure** there to edit the charger switch, power and energy sensors, tariff, authorized users, shutdown timer or outgoing email settings. Home Assistant integration configuration is not the same as the user's **@** email profile button. The gear is not shown to neighbors, and the server does not expose the configuration entry ID to non-admins.

Home Assistant versions that classify the integration as a helper may show the existing entry under **Settings → Devices & services → Helpers**. If **Add integration** says *Only one charger can be configured*, the instance already exists. Do not delete it merely to find settings.

## Chart costs and billing currency

Select any bar in **History** to see energy and cost for that hour, day or month. The chart uses the same account and period filters as the totals. Sessions crossing midnight are split using available meter readings. The ≈ mark identifies an estimate. The final session cost is preserved across the split.

In **EV Charger → Configure → Charging and access**, choose the currency and enter the price per kWh in that currency. This is a billing setting, with no exchange-rate conversion. The currency and rate are saved at the start of each session. Earlier sessions without a currency remain in ILS. Totals are grouped by currency in the panel, email reports and Assist. CSV exports include the currency code. Amounts use two decimal places.

**Русский** — Нажмите на столбец в истории, чтобы увидеть энергию и стоимость за час, день или месяц. В разделе «Зарядка и доступ» выберите валюту и задайте в ней цену за кВт·ч. Старые сеансы сохранят прежнюю валюту. Пересчёта по курсу нет.

**עברית** — לחצו על עמודה בהיסטוריה כדי לראות את צריכת האנרגיה ואת העלות לשעה, ליום או לחודש. בהגדרות הטעינה בחרו מטבע והזינו מחיר לקוט״ש במטבע זה. בחירת המטבע חלה על טעינות חדשות בלבד. אין המרה לפי שערי חליפין.

## External switch control

EV Charger reads the configured switch when the panel opens and subscribes to switch state changes. If the switch is ON but no EV Charger-owned session is active, it shows **In use by another application** (Russian: **Используется другим приложением**) and blocks a second charging start. The external session is **not billed**, but EV Charger switches it off after the configured continuous idle interval, even before the first load. A reading above the threshold, an unavailable power sensor or an OFF switch resets the countdown. On reload or restart a fresh interval begins if the relay is already on and idle. No owner or billing record is created. When the switch is OFF, the panel returns to Available unless a scheduled reservation exists.

If the external switch is turned on while there is a **pending scheduled reservation**, the reservation remains recorded but automatic launch is deferred. An error is shown to the authorized owner/admin and the system retries after the switch becomes available. The owner/admin can cancel the reservation. Switch state alone cannot reveal which third-party app started charging. External means simply that no active EV Charger session owns this switch.

## Automatic shutoff and accounting

The configured threshold is used both for the live status and the shutoff timer (defaults: **100 W, 120 seconds**).

After starting, the panel shows **Preparing to charge** until measured power exceeds the threshold. It then shows **Charging**. When power falls to/below the threshold it shows **Finishing charging** and the idle timer runs. Renewed load cancels the timer and returns to Charging. If the power sensor is unavailable, the panel shows that fact.

For an immediate start, the same idle timer also applies while preparing, so connect the vehicle within the configured delay. For scheduled starts, automatic low-power shutoff begins only after the first load above the threshold. There is no timeout while waiting for the vehicle. Only sessions started through this integration are billed. A completed session records its user, start/end, duration, energy difference, tariff, cost and stop reason.

Period filters use the Home Assistant time zone and include overlapping sessions. Monthly reports use the Home Assistant timezone and session end date.

<p align="center"><img src="https://raw.githubusercontent.com/EvgenyKrinets/ev-neighbor-charger/main/docs/charging-flow.svg" width="100%" alt="Authorization, charging, automatic shutoff and session history"></p>

## Optional voice control with Assist

The panel, reservations, history, email and automatic shutdown work without Assist, a microphone, Gemini or any cloud account. Skip this section for a panel-only installation.

1. Use an Assist conversation agent that supports additional Home Assistant LLM APIs. Enable Conversation before loading EV Charger. Reload EV Charger if you enabled Conversation later.
2. In the conversation agent settings select **EV Charger Assist** alongside any existing tools. Choose that agent in your Assist pipeline. Voice recognition, speech output and language support depend on the configured pipeline.
3. Remove the physical charger switch from **Settings → Voice assistants → Expose → Assist** to prevent direct relay commands from bypassing account tracking. Review any other scripts that control it directly.
4. Test from a personal signed-in device with “Is the charger free?” or “How much did my last charge cost?” Check the result against the panel before issuing commands.

The six tools provide status, personal history, start, stop, schedule and cancellation. Try “Start charging my car”, “Stop my charge”, “Schedule charging tomorrow at 10 PM” or “Cancel my reservation”. Use an explicit date and time for scheduling. Times without an offset use the Home Assistant time zone. History returns your latest completed session and totals for a requested month (current month by default).

The caller is the active Home Assistant account, identified by the request context. There is no speaker identification. Anyone using an unlocked shared client could act as its signed-in user. Requests without an authorized account are rejected. Even administrators use only their own sessions through these tools. Use the admin panel for other accounts. An external start cannot be claimed by voice. When using a cloud agent the selected results are sent to that provider.

**Русский** — Голосовое управление по желанию. В настройках агента выберите **EV Charger Assist** и уберите прямой выключатель из Assist. Учитывается аккаунт Home Assistant на устройстве. Примеры вопросов и команд — «Свободна ли зарядка?», «Сколько стоила моя последняя зарядка?», «Запланируй зарядку на завтра на десять вечера».

**עברית** — השליטה הקולית היא אפשרות בלבד. בהגדרות סוכן השיחה בחרו **EV Charger Assist** והסירו את המתג הישיר מרשימת המכשירים החשופים ל־Assist. החיוב משויך לחשבון המחובר במכשיר. אפשר לשאול ״האם המטען פנוי?״ או ״כמה עלתה הטעינה האחרונה שלי?״. בהפעלה חיצונית המטען יכבה אחרי זמן ההמתנה שהוגדר אם ההספק נשאר בסף או מתחתיו. אין חיוב על הפעלה חיצונית.

## User access

Administrators see all history and can open the normal Home Assistant menu. Allowed users see only their own charging history and save their own email through the **@** button.

The optional **kiosk mode** opens the charging page and hides navigation for selected non-admin users. It changes display only: **kiosk mode does not modify groups or permissions**. Administrators configure account groups and access in Home Assistant. Each charger command separately checks the allowed user list. Neighbors receive only their own session history.

**Kiosk mode is not security isolation from other Home Assistant APIs.** Use dedicated neighbor accounts with permissions configured by the administrator. Use a separate portal if full isolation is required. Administrators are never put in kiosk mode.

### Optional permission restriction (explicit opt-in, 0.4.20)

**Configure → Charging and access → Restrict selected users’ Home Assistant permissions** is a separate switch, **off by default**, including upgrades. Old kiosk settings never enable it. Only an administrator can explicitly enable it in the native integration configuration.

When enabled, EV Charger saves the selected non-admin users’ current group memberships before removing all groups. This blocks general entity read and control access. It is **not Home Assistant Read Only**. The integration’s authenticated charger commands still use the allowed-user list. Administrators are never restricted.

Original groups are restored on integration unload/disable, entry removal, options reload, or when the restriction is disabled. If an administrator has assigned new groups in the meantime, those groups are preserved rather than overwritten. A crash/restart recovers saved groups before applying an explicitly enabled restriction again. If installation files are deleted manually without unloading the integration, automatic restoration cannot run: restore account groups manually in HA. This option is not full isolation from all HA APIs.

**Русский:** отдельная опция ограничения прав по умолчанию выключена. Явное включение убирает все группы выбранных пользователей, включая общее чтение сущностей. Группы восстанавливаются при выгрузке/отключении или удалении интеграции. Новые группы администратора не перезаписываются. Киоск настраивается независимо.

**עברית:** הגבלת הרשאות היא אפשרות נפרדת וכבויה כברירת מחדל. הפעלה מפורשת מסירה את כל קבוצות המשתמשים שנבחרו, כולל גישת קריאה כללית. הקבוצות משוחזרות בפריקה, השבתה או הסרה, תוך שמירת קבוצות חדשות שהמנהל הקצה. מצב קיוסק מוגדר בנפרד.

### Upgrading from 0.4.18 or earlier

Older releases could remove all groups from selected users. On first setup after upgrading, saved groups are restored only for non-admin accounts that still have no groups. If the administrator already assigned groups, those memberships are preserved. The legacy group backup is then cleared. Check the neighbor accounts under **Settings → People → Users** and explicitly choose their access. Existing kiosk preferences, history, profiles and reservations remain stored.

Disabling or removing the integration removes its sidebar panel, releases kiosk navigation and makes its WebSocket commands refuse requests. It restores group memberships changed by the optional permission restriction, and does not switch off a charging session on unload. Re-enable the integration to resume management.

## Email setup

Open **Configure → Outgoing email**, select a provider and enter its credentials. Use **Test sending**, choose or type a recipient, inspect the result, then save.

| Provider | Username | Password | Sender |
| --- | --- | --- | --- |
| Gmail / Yahoo / iCloud | Full email address | App password | Account email |
| Brevo | SMTP login from Brevo | SMTP key | Verified sender email |
| Mailjet | API Key | Secret Key | Verified sender email |
| Custom SMTP | SMTP username, if required | SMTP password | Sender email |

Gmail app passwords require Google two-step verification. Microsoft password-only SMTP is not supported. OAuth is required. Registration and sender verification take place on the provider's website.

Users save their recipient email and report language from the panel. Home Assistant local users have no separate email field. An email-shaped local username can be suggested, but must be confirmed by saving.

Start and end notifications include the session details available at that time. Monthly reports contain completed sessions from the previous month, totals and a CSV attachment. Missed months are caught up after restart. Empty months are skipped. Failed mail stays in a local retry queue (checked every five minutes). SMTP acceptance does not guarantee inbox delivery. Check spam. A connection failure after acceptance can cause a duplicate on retry.

Session history and email profiles are stored locally in Home Assistant. SMTP credentials are stored in its integration configuration. They are not uploaded to GitHub.

## Updates and support

Update through HACS, restart Home Assistant and reopen the panel. The panel displays the running integration version. Local brand images are included. Their display in integration views depends on Home Assistant version. Some HACS update cards use the external Home Assistant brands service.

[Releases](https://github.com/EvgenyKrinets/ev-neighbor-charger/releases) · [Report an issue](https://github.com/EvgenyKrinets/ev-neighbor-charger/issues) · [MIT license](LICENSE)

## Краткая инструкция на русском

1. Найдите **EV Charger** в HACS и установите. Если поиск пока не находит интеграцию, добавьте адрес репозитория через **HACS → ⋮ → Пользовательские репозитории**, тип **Интеграция**.
2. Установите, перезапустите HA и добавьте **EV Charger** в **Настройки → Устройства и службы**.
3. Выберите выключатель, накопительный счётчик энергии, мощность, цену, пользователей и задержку отключения.
4. Пользователь запускает зарядку под своим аккаунтом. история и email привязаны к нему.
5. Кнопка **@** открывает почту пользователя. SMTP и тест отправки находятся в настройках интеграции.
6. В истории доступны «Сегодня», «7 дней», «Месяц», «Год» и «Свой период». В своём периоде укажите дату и время начала и конца по часовому поясу Home Assistant.
7. Итоги, график, карточки и ручной CSV используют текущие фильтры. Для пересекающих границу сессий учитывается только часть внутри периода. Значок `≈` обозначает оценку.
8. Администратор открывает настройки интеграции через **⚙** на верхней панели (далее **Настроить**). Кнопка **@** предназначена для почты пользователя. При включении станции извне появляется статус **«Используется другим приложением»**. внешний запуск отключается после той же задержки при мощности не выше порога. Начислений за него нет.

Киоск только скрывает навигацию и открывает страницу зарядки. Группы и права задаёт администратор HA. При обновлении старые сохранённые группы восстанавливаются только для аккаунтов, у которых группы до сих пор пустые. последующие изменения администратора сохраняются. Киоск не обеспечивает изоляцию от других API HA.

## Scheduled charging (0.4.16 and later)

Choose **Schedule charging**, select a future date/time (shown in the device’s local timezone), and save. The station is immediately reserved and shows the owner and planned start to all allowed users. Only one reservation is supported. Occupied stations cannot be reserved. The switch stays off until launch.

The owner or an administrator can change/cancel the reservation or choose **Start now**. Launch runs inside Home Assistant, without an open app. Reservations survive integration reloads and HA restarts. An overdue reservation starts after HA recovers and the switch/energy sensor are ready. Launch errors are displayed to the owner/admin, the reservation is retained, and HA retries when available. Removed or disabled users cannot launch.

Session time, energy and cost start at actual switch activation, excluding reservation waiting time. A scheduled session has **no timeout before the first charging load**. After load appears, the existing finishing/low-power timer applies. Scheduling does not override the vehicle’s own charging settings.

**Русский:** «Запланировать зарядку» резервирует станцию сразу. Владелец или администратор может изменить время, отменить бронь или начать сейчас. Расписание сохраняется после перезапуска HA. Отдельного таймера отмены при отсутствии нагрузки нет.

**עברית:** תזמון טעינה שומר את המטען עבור המשתמש מיד. המשתמש או מנהל יכולים לשנות את השעה, לבטל או להתחיל עכשיו. ההזמנה נשמרת לאחר הפעלה מחדש. אין ביטול אוטומטי בזמן ההמתנה לצריכת החשמל הראשונה.
