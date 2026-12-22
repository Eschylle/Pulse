# Groundwork setup

Groundwork is your personal work-management app. Your boards live in **one file in your own Google Drive**, called `Groundwork data.json`. Every device where you open Groundwork reads and writes that same file. Nobody else, including whoever wrote this code, ever has access to it.

Setup takes about 20–30 minutes, once. There are three parts:

1. **Put Groundwork online** so it has a web address you can open on your computer and phone (free, with GitHub Pages).
2. **Create your Google sign-in key** so Groundwork is allowed to save its file in your Drive (free, in Google Cloud).
3. **Connect the two** by pasting the key into `config.js`.

## What's in this folder

| File | What it is |
|---|---|
| `index.html` | The whole app |
| `config.js` | Your settings. **The only file you edit** |
| `manifest.webmanifest`, `icon-192.png`, `icon-512.png` | Let your phone install Groundwork with its own icon |
| `SETUP.md` | This guide |

---

## Part 1 — Put Groundwork online (GitHub Pages, free)

1. Go to **github.com** and create a free account (skip this if you already have one). Your username becomes part of your Groundwork address.
2. Click **+** (top right) → **New repository**.
   - Repository name: `Groundwork`
   - Choose **Public**. Free GitHub Pages needs a public repository. That only makes the *app code* public. **Your data is never in GitHub.** It stays in your Google Drive.
   - Click **Create repository**.
3. On the new repository's page, click **uploading an existing file**. Drag in **all the files from this folder**: `index.html`, `config.js`, `manifest.webmanifest`, `icon-192.png`, `icon-512.png` (you can include `SETUP.md` too). Click **Commit changes**.
4. Open **Settings** → **Pages** (in the left menu).
   - Under **Build and deployment** → **Source**, choose **Deploy from a branch**.
   - Branch: **main**, folder: **/ (root)** → **Save**.
5. Wait 1–2 minutes and refresh that page. It shows your address, which looks like:

   **`https://YOUR-USERNAME.github.io/Groundwork/`**

   Write it down, because you need it in Part 2. Opening it now shows an "Almost ready" screen. That's expected.

---

## Part 2 — Create your Google sign-in key (Google Cloud, free)

Use the **same Google account whose Drive you want Groundwork to use**.

1. Go to **console.cloud.google.com** and sign in.
2. **Create a project.** Click the project picker at the top → **New project** → name it `Groundwork` → **Create**. Make sure `Groundwork` is selected at the top afterwards.
3. **Turn on the Drive API.** In the search bar at the top, type **Google Drive API**, open it, and click **Enable**.
4. **Set up sign-in.** Search for **Google Auth Platform** and open it, then click **Get started**:
   - App name: `Groundwork`. User support email: your email → **Next**
   - Audience: **External** → **Next**
   - Contact information: your email → **Next**
   - Agree to the policy → **Create**
5. **Allow only Groundwork's own file.** In the Google Auth Platform menu, open **Data Access** → **Add or remove scopes**. Find and tick:

   `.../auth/drive.file`: *"See, edit, create and delete only the specific Google Drive files you use with this app"*

   Click **Update**, then **Save**. This is the narrowest Drive permission Google offers. Groundwork can't see any of your other files.
6. **Let yourself in.** Open **Audience** → under **Test users**, click **Add users** → enter your own Gmail address → **Save**. Leave the app in **Testing**. That means only the people you list (just you) can sign in.
7. **Create the key.** Open **Clients** → **Create client**:
   - Application type: **Web application**
   - Name: `Groundwork web`
   - **Authorized JavaScript origins** → **Add URI** →
     `https://YOUR-USERNAME.github.io`
     (no slash at the end, no `/Groundwork`)
   - **Authorized redirect URIs** → **Add URI** →
     `https://YOUR-USERNAME.github.io/Groundwork/`
     (exactly your Groundwork address, **with** the slash at the end)
   - Click **Create**.
8. Copy the **Client ID**. It looks like `1234567890-abc123def456.apps.googleusercontent.com`. You don't need the client secret, because Groundwork doesn't use one.

> The Client ID is not a password. Google designs it to sit inside public web pages. It only works from the address you listed in step 7, and only for the people you allowed in step 6.

---

## Part 3 — Connect them

1. On GitHub, open your `Groundwork` repository → click `config.js` → click the **pencil icon** (Edit).
2. Replace `PASTE-YOUR-CLIENT-ID-HERE.apps.googleusercontent.com` with your Client ID. Keep the quotes around it.
3. Click **Commit changes**. Wait about a minute for GitHub to update the site.
4. Open your Groundwork address and click **Sign in with Google**. Choose your account.
   - Google will say **"Google hasn't verified this app."** That's normal for an app only you use. Click **Continue**.
   - Allow access to *"the specific Google Drive files you use with this app"* (tick the box if Google shows one).
5. Pick a template to create your first board. Groundwork creates `Groundwork data.json` in your **My Drive**, and you're done.

---

## Part 4 — Install it on your phone

Open your Groundwork address on the phone and sign in with Google once, then:

- **iPhone or iPad (Safari):** tap **Share** → **Add to Home Screen**.
- **Android (Chrome):** tap **⋮** → **Add to Home screen** (or **Install app**).

It opens full-screen with its own icon, like a regular app.

---

## How syncing works

- **Saving:** about 1 second after each change, Groundwork saves the whole workspace to `Groundwork data.json` in your Drive. The bottom of the left menu shows *Saved to your Google Drive*.
- **Other devices:** each open copy of Groundwork checks Drive every 10 seconds, plus right away when you switch back to it. A change on your phone appears on your computer within about 10 seconds. To check more or less often, change `pollSeconds` in `config.js`.
- **Two devices at once:** if you change different things on the same item on two devices at the same moment (say, the name on one and the status on the other), both changes are kept. If you change the *same* field on both, the one saved last wins.
- **Staying signed in:** Google's sign-in lasts about an hour. Groundwork renews it automatically when you're not typing, and the page may blink once while it does. If you were offline or the device was asleep, tap **Reconnect Google Drive** at the bottom of the menu.
- **Nothing is stored on your devices.** The only exception is during a sign-in renewal: any change from the last second or two is held in that browser tab's temporary memory, then saved to Drive and wiped as soon as the page reloads.

## Backups and undo

- **Undo:** Ctrl/⌘ + Z, or the Undo button in a board's toolbar or in the message that pops up after a change.
- **Drive's version history:** in Google Drive, right-click `Groundwork data.json` → **File information** → **Manage versions**. You can download an older version and load it with **Preferences → Restore from backup**.
- **Your own copy:** **Preferences → Back up everything** downloads the full file whenever you like.

**Don't rename `Groundwork data.json`.** Groundwork finds it by name. You can move it to another folder. To use a different name, change `fileName` in `config.js` first.

---

## Troubleshooting

| What you see | What to do |
|---|---|
| "Almost ready" screen | `config.js` still has the placeholder, or GitHub hasn't updated yet. Check Part 3, wait a minute, then refresh. |
| **Error 400: redirect_uri_mismatch** | The redirect URI in Part 2 step 7 must match your Groundwork address exactly, including `https://`, `/groundwork/` and the final slash. |
| **origin_mismatch** | The JavaScript origin must be `https://YOUR-USERNAME.github.io`, with no path and no final slash. |
| **Access blocked** / **access_denied** | Add your Gmail address as a test user (Part 2 step 6), and sign in with that same account. |
| "Google Drive: … API has not been used / is disabled" | Turn on the Google Drive API for the `Groundwork` project (Part 2 step 3). |
| Changes don't show on the other device | Check that both devices are signed in to the **same** Google account. Then wait 10 seconds or switch away and back to the app. |
| Red dot and "Reconnect Google Drive" | Tap it and sign in again. Unsaved changes are kept and saved afterwards. |

**Prefer not to use GitHub?** Any static web host works. For example, on **app.netlify.com/drop** you drag this folder onto the page and get an address. Then use *that* address for the origin and redirect URI in Part 2 step 7.

---

## What's included

Boards with colored groups, items and subitems. Column types: status, person, date, timeline, text, long text, numbers (with sums), tags, dropdown, checkbox, rating, progress, formula, time tracking, dependency, link, email, phone, creation log and last-updated.

Views: table, kanban, calendar, timeline (Gantt) with drag-to-reschedule and dependency arrows, workload, chart and a quick-entry form.

Also: automations (status changes, new items, dates arriving, schedules, subitems done and more), a dashboard across boards, My Work, an inbox for notifications, item updates and activity log, search, filters, sorting, bulk actions, archive, undo, CSV import and export, JSON backup and restore, and dark mode.

**Not included:** monday.com features that depend on its servers or other companies' services. That means connections to other apps (Gmail, Slack, Zoom and so on), email or push notifications, inviting other people, guest access and monday's AI features. Automations and reminders run while Groundwork is open on at least one device.
