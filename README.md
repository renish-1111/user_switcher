# User Switcher

**Switch between user accounts with one key. See exactly what each user sees.**

User Switcher is a Frappe and ERPNext app for developers, implementers, and QA teams. It adds a floating switcher to every Desk page and website page. Use it to check permissions, workflows, dashboards, and portal pages as any user. Return to your own account with one key.

![Frappe v15 | v16](https://img.shields.io/badge/Frappe-v15%20%7C%20v16-0089FF)
![Python 3.10+](https://img.shields.io/badge/Python-3.10%2B-3776AB)
![License: MIT](https://img.shields.io/badge/License-MIT-green)
[![GitHub](https://img.shields.io/badge/GitHub-renish--1111%2Fuser__switcher-181717?logo=github)](https://github.com/renish-1111/user_switcher)

<p align="center">
  <img src="docs/screenshots/switcher-light.png" alt="The switcher open while viewing as a user. It shows the Back to Administrator button, the action tiles, the Groups row, pinned users with a Current tag, the most-used users, ID-card badges on users linked to an employee, and the amber 'Viewing as' banner" width="400">
  &nbsp;
  <img src="docs/screenshots/manage-roles-dark.png" alt="The Manage roles panel in dark mode. The current roles of the user are ticked and listed first, one role is tagged Removing and one Adding, and the bottom bar counts the changes" width="400">
</p>

<p align="center">
  <img src="docs/screenshots/drag-reorder-light.png" alt="A pinned user is dragged to a new place. The row shows as a dashed slot and the other rows slide out of the way" width="400">
  &nbsp;
  <img src="docs/screenshots/how-to-guide-light.png" alt="The how-to guide that opens from the info button, written in plain language" width="400">
</p>

> [!WARNING]
> This is a development and testing tool. It is off by default. It works only when `user_switcher_enabled` is on in the site config (see [Configuration](#configuration)). Only Administrator can use it. Every switch is logged. Do not turn it on for a live site unless you accept the risk.

---

## Contents

- [Features](#features)
- [Installation](#installation)
- [Usage](#usage)
- [Keyboard shortcuts](#keyboard-shortcuts)
- [Configuration](#configuration)
- [Security model](#security-model)
- [How it works](#how-it-works)
- [API reference](#api-reference)
- [Troubleshooting](#troubleshooting)
- [Development](#development)
- [License](#license)

---

## Features

| | |
|---|---|
| **Floating switcher on every page** | Works in Desk (`/app`) and on website and portal pages. It shows the user you are viewing as. It gets an amber ring while you are switched. |
| **Pinned users** | Click the star on a user to pin that user at the top. Each pinned user keeps a fixed number (1, 2, 3, and so on), even after you switch. |
| **Drag to reorder** | Drag a pinned user up or down. The other rows slide out of the way, and the new order is saved when you drop. |
| **Most used** | Users you switch to often come next. They are ranked by how often and how recently you pick them. |
| **Groups** | Save a named set of users for one kind of testing, such as "Expense claim testing" or "Shift and attendance". Pick a group to list only its users, each with its own number. Groups are saved on the server. |
| **Employee link** | Click a user's picture to link that user to an Employee, change the employee, or remove the link. A badge on the picture shows linked users. Search finds users by employee ID or name. Needs ERPNext or HRMS. |
| **Keyboard first** | Press `Ctrl+Shift+S` to open the switcher. Press `1` to `9` to switch. Press `Ctrl+Shift+A` to go back from any page. |
| **"Viewing as" banner** | While you are switched, a thin amber frame and a "Viewing as … · Back" pill show on every page. They never block clicks. |
| **Manage roles** | Give or remove roles for the user you are viewing as. The roles that user already has show first, ticked. |
| **Doctype access** | Choose which roles can select, read, write, create, delete, submit, cancel, or amend a doctype. The roles of the user you are viewing as show first. |
| **Fix access** | While you are switched, a "Not permitted" error shows a **Fix access** link. It opens Doctype access for that doctype. |
| **Create test users** | Make a user with the roles you choose, and optionally link it to an employee. Switch into that user right away. The app sends no welcome email. |
| **Search and filters** | Search by name, email, employee ID, or employee name. Show all users or only System users, or filter by role. |
| **How-to guide** | Click the **ⓘ** button next to **Hide**. A short guide in plain language explains every feature. |
| **Audit trail** | Every switch is saved in the read-only **User Switch Log**. A report lists the log with filters. |
| **Safe by default** | It is off until you turn it on in the site config, and only Administrator can use it. It ends a switched session when the real user loses the right to switch. It logs refused requests. |
| **Looks native** | It uses the Frappe theme colors, so it follows light mode and dark mode. It works on small screens and respects the reduced-motion setting. |

---

## Installation

```bash
cd ~/frappe-bench                  # your bench folder
SITE=mysite.localhost              # your site name (see: ls sites/)

bench get-app https://github.com/renish-1111/user_switcher --branch develop
bench --site $SITE install-app user_switcher
bench --site $SITE migrate
bench build --app user_switcher
bench --site $SITE clear-cache
```

Then turn the app on for the site with `bench --site $SITE set-config user_switcher_enabled 1` (see [Configuration](#configuration)). Log in as Administrator and hard-refresh the browser with `Ctrl+Shift+R`. The switcher button shows at the bottom-right of every page.

**Requirements:** Frappe v15 or v16, and Python 3.10 or newer. ERPNext or HRMS is optional. Without them the app works on plain Frappe, and the employee features are hidden.

---

## Usage

### Switching users

1. Click the round avatar button at the bottom-right, or press **`Ctrl+Shift+S`**.
2. Type in the search box, use the arrow keys, or press the number of a user (**`1`** to **`9`**).
3. The page reloads as that user.

Desk opens at `/app` after a switch. The page you were on may not be allowed for the new user.

### Going back

Use any of these to return to the account you logged in with:

- Press **`Ctrl+Shift+A`** on any page.
- Press **`0`** while the switcher is open.
- Click the **Back to …** button in the switcher or in the amber banner.

### Pinned users

1. Hover over a user and click the star **☆**. The user moves to the **Pinned** group at the top.
2. Click the star again to unpin.

Pinned users keep their numbers. The numbers do not change after you switch.

If you are viewing as a pinned user, that user stays in its numbered place with a green **Current** tag. A click or a number key on that row does nothing, because you are already that user.

To change the order, drag a pinned user up or down. The other pinned users slide out of the way as you drag. Release the mouse to save the order. Release the mouse outside the switcher to cancel.

> [!NOTE]
> Drag and drop needs a mouse. It does not work on touch screens. The order is saved in your browser, not on the server.

### Groups

A group is a named set of users for one kind of testing, for example "Expense claim testing" with an employee, an approver, and an accountant.

1. Open the switcher. The row under **All** and **System** shows **All users**, one chip for each group, and **+ Group**.
2. Click **+ Group**. A panel opens inside the switcher.
3. Type a name. Search for users and tick them. The ticked users show at the top under **In this group**.
4. Click **Save**. The new group is selected.

<p align="center">
  <img src="docs/screenshots/group-light.png" alt="The group Expense claim testing is selected. Its four users are numbered 1 to 4 in the group's own order, and the user you are viewing as has the Current tag" width="400">
  &nbsp;
  <img src="docs/screenshots/group-panel-light.png" alt="The Edit group panel inside the switcher, with the group name, a user search box, the ticked users under In this group, and Delete, Cancel and Save buttons" width="400">
</p>

Click a group's chip to list only its users. Click **All users** to see everyone again. The switcher remembers the group you picked last.

Inside a group:

- Every user has a number, **1**, **2**, **3**, and so on, in the group's own order. The number keys switch to them.
- Drag a user up or down to change its number. The new order is saved when you drop.
- If you are viewing as a user of the group, that user stays in its place with the green **Current** tag.
- The pin star is hidden. Pins belong to **All users**.

To rename a group, add or remove users, or delete it, select the group and click the small edit button next to its chip. Deleting a group does not change its users.

Groups are saved on the server for the account you logged in with, so they show in every browser. Other users do not see your groups.

### Linking a user to an employee

This needs the Employee doctype, from ERPNext or HRMS.

1. Open the switcher and click a user's **picture** (the round initials or photo). Clicking anywhere else on the row still switches to that user.
2. A panel opens. It shows the employee the user is linked to now, if any.
3. Search for an employee and pick one. The list shows only employees that have no user yet and have not left.
4. Click **Link**, or **Change link** if the user already had one. To unlink, click **Remove link**.

<p align="center"><img src="docs/screenshots/link-employee-light.png" alt="The Link employee panel for a user who is not linked yet. Three employees without a user are listed, one is picked, and the Link button is on" width="400"></p>

A linked user has a dark ID-card badge on the corner of the picture, and the employee ID shows after the email. Search also finds users by employee ID or employee name.

The app sets **User ID** on the Employee. ERPNext then gives the user the **Employee** role and copies the date of birth and gender, as it always does. The app refuses an employee that is already linked to another user. When the app deletes a test user in **Clean up**, it clears the employee link first.

### Creating a test user

1. Open the switcher and click **New test user**.
2. Enter a full name. The email fills in as `<name>@example.com`. You can change it.
3. Optional: pick an employee in **Link to employee**. The list shows only employees with no user yet. An empty name fills in from the employee. The new user becomes that employee's User ID.
4. Tick the roles, or click a **Role profile** in the row above them to tick that profile's roles in one go (scroll the row sideways to see more; click it again to clear). The bottom bar shows if the result is a **System User** or a **Website User**. Frappe decides this from the roles.
5. Click **Create & switch**, or click **Create**.

<p align="center"><img src="docs/screenshots/create-test-user-light.png" alt="The new test user form with a name, an email and an employee to link. The Accountant role profile is picked, so its three roles are ticked" width="400"></p>

The app sends no welcome email to a test user. The bio of the user says "Test user created with User Switcher by …". Use the bio to find and delete test users later.

### Managing roles

1. Open the switcher.
2. Click **Manage roles**. This changes the roles of the user you are viewing as, or your own roles if you are not switched.
3. Read the list. The roles the user already has show first, under **Current roles**, and they are ticked.
4. Tick the roles to add. Untick the roles to remove. Each change is tagged **Adding** or **Removing**, and the bar at the bottom counts them.
5. Click **Save roles**. The button stays off until you change something.
6. The page reloads so the new roles apply.

These rules apply:

- The **Manage roles** button does not show when you are viewing as Administrator.
- You cannot edit Administrator or Guest.
- The roles All, Guest, Administrator, and Desk User are never offered.

Roles are saved on the User. The change shows in the Version history of that user.

### Giving a role access to a doctype

1. Open the switcher on the page of a doctype, for example a Sales Invoice.
2. Click **Doctype access**. The doctype of the page fills in. Type another name to change it.
3. Read the box at the top. It shows what the user you are viewing as can do (**Allowed**) and what is **Missing**.
4. Click a right, for example **Create**, on one of that user's roles. The roles of that user show first, even roles with no access yet.
5. To give access to another role, type its name in **Search roles or add one** and click it under **Add a role**.
6. Click **Save & reload**. A blue ring marks each change that is not saved yet.

Some rights need others. The screen turns them on for you. For example, **Submit** also turns on **Write** and **Read**, and **Cancel** also turns on **Submit**. Turning a right off also turns off the rights that need it. Tick **All rights** to see Print, Email, Report, Import, Export, and Share.

<p align="center"><img src="docs/screenshots/doctype-access-light.png" alt="Doctype access for Sales Invoice. A summary shows what the user can and cannot do, and each role lists its rights as chips; one unsaved change has a blue ring" width="400"></p>

If a page says **Not permitted** while you are switched, click **Fix access** in the message. It opens the same screen for that doctype.

These rules apply:

- A change applies to **every** user with that role, not only the user you are viewing as.
- The app saves the rules in **Custom DocPerm**, the same place as Role Permission Manager. After the first change to a doctype, app updates no longer change its standard rules. Reset the doctype in Role Permission Manager to get them back.
- The rules for All, Guest, and Desk User show under **Everyone**, but you cannot change them here, because they apply to every user.
- Field-level rules and "only if creator" rules are not on this screen. Click **Role Permission Manager ↗** in the bottom bar to open it for the same doctype. If the user you are viewing as is not a System Manager, the app first switches you back to your own account, because that page is for System Managers only.
- The doctypes DocType, Patch Log, Module Def, and child tables are not offered.

### How-to guide

Click the **ⓘ** button next to **Hide** at the bottom of the switcher. The guide opens inside the switcher. Click the back arrow, click **ⓘ** again, or press `Esc` to return to the list.

### Hiding the switcher

Click **Hide** at the bottom of the switcher. The button stays hidden until your next browser session. Press `Ctrl+Shift+S` to bring it back.

### Audit log

Every switch creates a record in the **User Switch Log**. A System Manager can open the **User Switch Log** list from the Desk search bar. Administrator can also open the **User Switch Log Report**. It filters by date, real user, target user, action, and IP address. The log is read-only. Nobody can edit or delete a record in the app.

---

## Keyboard shortcuts

| Shortcut | Where | Action |
|---|---|---|
| `Ctrl+Shift+S` / `⌘+Shift+S` | Any page | Open or close the switcher |
| `1` – `9` | Switcher open, search box empty | Switch to the user with that number |
| `0` | Switcher open, while switched | Switch back |
| `↑` `↓` `Enter` | Switcher open | Move through the list and switch |
| `Esc` | Switcher open | Close the guide, leave a form, or close the switcher |
| `Backspace` | A screen inside the switcher, not typing in a box | Go back to the user list (same as the ‹ arrow next to the picture) |
| `Ctrl+Shift+A` / `⌘+Shift+A` | Any page | Switch back to the account you logged in with (usually Administrator) |

The number keys do nothing while the how-to guide or a form is open.

> [!NOTE]
> The app does not use `Ctrl+S`, because Frappe uses it for **Save**. `Ctrl+Shift+A` replaces the "Search tabs" shortcut of Chrome, but only on the pages of your Frappe site.

---

## Configuration

The switcher works only when `user_switcher_enabled` is on in the site config. `developer_mode` is not needed.

```bash
bench --site $SITE set-config user_switcher_enabled 1
bench --site $SITE clear-cache
```

To turn the app off, remove the setting or set it to `0`. The button disappears and the API refuses all requests. A session that someone switched into ends on its next request.

**Who can switch:** only **Administrator**. System Managers cannot use the switcher. To let more roles switch, add them to `ALLOWED_ROLES` in `user_switcher/api.py`. A user with such a role still cannot switch into Administrator, or into another user of an allowed role, unless the first user created the second user and the second user has no password.

**Logs:** the app writes refused requests, ended sessions, and doctype access changes to `logs/user_switcher.log` in the bench folder. It writes the same lines to `sites/$SITE/logs/user_switcher.log`.

---

## Security model

User Switcher lets Administrator act as other users. The app limits this power with the rules below.

| Rule | How the app enforces it |
|---|---|
| Only allowed users can switch | The server checks every API call. Hiding the button in the browser is only a convenience. |
| Off by default | The app needs `user_switcher_enabled` in the site config. Only Administrator can switch, unless you add roles to `ALLOWED_ROLES`. |
| Permission follows the **real** user | The check uses the account that logged in. Switching into a user with fewer rights does not stop you from switching back. |
| No escalation to Administrator | Only the real Administrator can switch into `Administrator`. |
| No cross-site request forgery | Switching, creating users, and changing roles accept only POST requests, protected by the Frappe CSRF token. |
| Links cannot switch you | The app has no page or link that starts a switch. A switch starts only from a button in the switcher, and it sends a POST request with the CSRF token. |
| Real sessions | The app creates a new session, with the same method as the Frappe Impersonate feature. It then deletes the old session. |
| No orphaned sessions | A switched session ends on its next request if the real user is disabled, loses the right to switch, or the app is turned off. |
| Auditable | Every switch is saved in the read-only **User Switch Log** (who, into whom, when, IP address). The app writes the log first. If the write fails, the switch does not happen. |
| Role changes are traceable | The app saves role changes on the User. They show in the Version history, tagged as impersonated when someone makes them while switched. |
| Refusals are logged | The app writes refused switch, role, and test-user requests to `logs/user_switcher.log`, with the user, the target, and the IP address. |
| Safe output | The app escapes names, emails, and image URLs as HTML wherever it shows them. |
| Test-user safety | The app checks role names against the Role list. It never assigns `Administrator`, `All`, `Guest`, or `Desk User`. |
| Doctype access limits | Only a user who can switch can change doctype rules. The rules for `All`, `Guest`, `Administrator`, and `Desk User` cannot be changed. The app writes each change to `logs/user_switcher.log`. |
| Role management limits | Only a user who can switch can change roles. Administrator and Guest cannot be edited. |
| Employee links and groups | Only a user who can switch can link employees or use groups. An employee that belongs to another user is refused. Each account sees only its own groups. |

---

## How it works

```
┌───────────────── browser ─────────────────┐        ┌──────────── server ─────────────┐
│ user_switcher.bundle.js                   │        │ user_switcher/api.py            │
│   floating widget  ── get_context ────────┼──GET──►│   _can_switch(real user)        │
│   Ctrl+Shift+S/A   ── switch_to_user ─────┼─POST──►│   write User Switch Log         │
│   Back buttons     ── switch_back ────────┼─POST──►│   login_manager.login_as()      │
│   Manage roles     ── set_user_roles ─────┼─POST──►│   session.set_impersonated()    │
│   banner           ── create_test_user ───┼─POST──►│   delete the old session        │
│                                           │        │                                 │
│ localStorage: pins + usage, per real user │        │ groups: DefaultValue, per real  │
│                                           │        │   user; Employee.user_id link   │
│                                           │        │ hooks: extend_bootinfo,         │
│                                           │        │        before_request           │
└───────────────────────────────────────────┘        └─────────────────────────────────┘
```

- **Switching:** the app writes the User Switch Log. It then creates a new session with `LoginManager.login_as()` and marks the session with `impersonated_by = <real user>`. This is the same flag the Frappe **Impersonate** feature uses. The "Impersonating" pill in Desk and the tags in the Version history work as usual.
- **Assets:** Frappe loads the app files with `app_include_*` (Desk) and `web_include_*` (website). Every build has a new file name, so a browser never runs an old copy.
- **Boot:** the `extend_bootinfo` hook sets `frappe.boot.user_switcher_allowed`. Desk makes no extra request when a page loads. Website pages ask once for each browser session and remember the answer.
- **Orphaned sessions:** the `before_request` hook checks every switched session. It ends the session if the real user may no longer switch.
- **Pins and usage:** the browser keeps them in `localStorage`, separately for each real user. They stay in that browser. The app never sends them to the server.
- **Groups:** the server keeps each group as a `DefaultValue` row under `__user_switcher_combos:<real user>`, with the user ids in order. The group you picked last is kept in `localStorage`.
- **Employee link:** the app sets `User ID` on the Employee. `get_context` tells the browser if the Employee doctype exists, because website pages do not get the Desk boot info.
- **Side panels:** the group and employee screens are built inside the switcher with plain inputs. They do not use Frappe dialogs, so they work the same on Desk and website pages.
- **Drag and drop:** the browser swaps the pinned rows in the page while you drag and animates the move. It saves the new order only when you drop.

### Project layout

```
user_switcher/
├── user_switcher/
│   ├── api.py                          # access checks, switching, roles, test users
│   ├── boot.py                         # frappe.boot.user_switcher_allowed
│   ├── hooks.py                        # asset includes, boot, before_request
│   ├── patches/                        # one-time clean-up patches
│   ├── public/
│   │   ├── js/user_switcher.bundle.js  # widget, shortcuts, banner, guide, drag and drop
│   │   └── css/user_switcher.bundle.css
│   ├── tests/test_api.py               # server tests
│   └── user_switcher/
│       ├── doctype/user_switch_log/    # read-only audit log
│       └── report/user_switch_log_report/
├── cypress/e2e/                        # browser tests
└── docs/screenshots/
```

---

## API reference

All methods are in `user_switcher.api`. The **real** user of the caller must be allowed to switch.

| Method | HTTP | Arguments | Returns |
|---|---|---|---|
| `get_context` | GET | `txt?`, `user_type?` (`System User` or `Website User`), `role?`, `role_match?`, `combo?` (a group name), `limit=30` (maximum 100, `0` only checks permission) | `{allowed, real_user, current_user, is_switched, has_employee, users[]}`. Each user includes `roles`, and `employee` and `employee_name` when Employee exists. |
| `switch_to_user` | POST | `target_user` | `{current_user}`. Sets the new session cookie. |
| `switch_back` | POST | none | The same as `switch_to_user(<real user>)` |
| `get_assignable_roles` | GET | none | `[{name, desk_access}]` |
| `get_user_roles` | GET | `user` | `["Role", ...]` (without the automatic roles) |
| `set_user_roles` | POST | `user`, `roles` (list or JSON) | `{name, user_type, roles}` |
| `create_test_user` | POST | `full_name`, `email`, `roles` (list or JSON), `switch=1`, `employee?` | `{name, full_name, user_type, roles, employee}` |
| `get_combos` | GET | none | Your groups: `[{name, users[]}]`, users in order |
| `save_combo` | POST | `name`, `users` (list or JSON, in order), `old_name?` (to rename) | All your groups |
| `delete_combo` | POST | `name` | All your groups that are left |
| `search_unlinked_employees` | GET | `txt?`, `limit=20` (maximum 100) | Employees with no user that have not left: `[{name, employee_name, company, status}]` |
| `set_user_employee` | POST | `user`, `employee` (empty removes the link) | `{user, employee, employee_name}` |

Example:

```js
frappe.call({
  method: "user_switcher.api.switch_to_user",
  args: { target_user: "jane@example.com" },
  type: "POST",
}).then(() => (window.location.href = "/app"));
```

Other client code can call `frappe.user_switcher.switch_to({ name })` and `frappe.user_switcher.switch_back()`. The function `frappe.user_switcher.open()` is available after the widget renders.

---

## Troubleshooting

| Problem | Fix |
|---|---|
| The button does not show | Make sure `user_switcher_enabled` is set. Make sure you are logged in as Administrator. Run `bench build --app user_switcher`, `bench restart`, and `bench --site $SITE clear-cache`. Then hard-refresh the browser. |
| Old behavior or `[object Object]` labels | The build is old. Rebuild, clear the cache, and hard-refresh the browser. |
| Ctrl+K no longer switches users | The app removed this feature. Use the switcher button or `Ctrl+Shift+S`. |
| The old `/app/user-switch` page still opens after an update | Run `bench --site $SITE migrate`. A patch deletes the page record. |
| "You are not permitted to switch into this user" | The target is Administrator, or you are not logged in as Administrator. |
| The **Manage roles** button is missing | You are viewing as Administrator. The app does not edit the roles of Administrator. |
| Drag and drop does not work | It needs a mouse. It does not work on touch screens. |
| No badge on the pictures, no employee search | The site has no Employee doctype. Install ERPNext or HRMS. |
| The employee list is empty | Every employee already has a user, or has left. Only employees with no user are offered. |
| You are signed out while switched | The real user lost the right to switch, or an admin turned the app off. Log in again. Check `logs/user_switcher.log`. |
| The widget covers part of the page | Click **Hide** in the switcher. It stays hidden until the next browser session. Press `Ctrl+Shift+S` to bring it back. |

---

## Development

```bash
cd apps/user_switcher
pre-commit install                                    # ruff, eslint, prettier, pyupgrade
bench build --app user_switcher --watch               # or: bench start
```

### Tests

Server tests need a site with the app installed and tests allowed:

```bash
bench --site $SITE set-config allow_tests true
bench --site $SITE run-tests --app user_switcher
bench --site $SITE set-config allow_tests false
```

The tests roll back their changes. Where the code commits (the `before_request` hook), the test replaces the commit. The employee tests run only when the Employee doctype exists, and they create their own employees.

Browser tests use Cypress and a running site with `user_switcher_enabled` on:

```bash
cd apps/user_switcher
npm install
CYPRESS_baseUrl=http://$SITE:8000 CYPRESS_adminPassword=<admin password> npx cypress run
```

`cypress/e2e/groups_and_employees.cy.js` creates its own test users and group and deletes them at the end. Its employee tests are skipped when the site has no Employee doctype or no employee without a user.

Contributions are welcome. [Open an issue](https://github.com/renish-1111/user_switcher/issues) that describes the change before you send a large pull request.

---

## License

[MIT](license.txt) © 2026 [renish-1111](https://github.com/renish-1111)
