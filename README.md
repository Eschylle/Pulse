# Pulse

**Pulse is a personal work-management app**, in the spirit of monday.com, that runs in your web browser and installs on your phone like a regular app. You organise your work on **boards** (projects, to-dos, contacts, content plans…), each made of colored **groups** and **items**, and look at them as a table, kanban, calendar, timeline, workload, chart or quick-entry form.

**Your data lives in one file in your own Google Drive**, called `Pulse data.json`. The app on your computer and the app on your phone both read and write that same file, so they always show the same thing (changes appear on your other device within about 10 seconds). Nothing is stored on your devices, and nobody else can see your data.

## What each file does

| File | What it does | Edit it? |
|---|---|---|
| `index.html` | **The whole app**: every screen, style and piece of code. Web addresses always open the file named `index.html`, so this name is required. | No |
| `config.js` | **Your settings**: the Google sign-in key that lets the app save to your Drive, the data file's name, and how often it checks for changes. | **Yes**, once (Part 3) |
| `manifest.webmanifest` | Tells phones the app's name, colors and icon, so "Add to Home Screen" installs it like a real app. The name is the standard one phones look for. | No |
| `logo_512px.png`, `logo_192px.png` | The app logo in two sizes (512 and 192 pixels), for phone home screens and app switchers. | No |
| `logo_180px.png` | The logo at the size iPhones and iPads use on the home screen. | No |
| `logo_32px.png` | The small logo in the browser tab. | No |
| `README.md` | This guide. GitHub shows it automatically on the project's front page. | No |

## Setup in short

Setup takes about 20–30 minutes, once:

1. **Put Pulse online** so it has a web address you can open on your computer and phone (free, with GitHub Pages).
2. **Create your Google sign-in key** so Pulse is allowed to save its one file in your Drive (free, in Google Cloud).
3. **Connect the two** by pasting the key into `config.js`.
4. **Install it on your phone** with "Add to Home Screen".

Each part is explained step by step below.

---

## Part 1 — Put Pulse online (GitHub Pages, free)

1. Go to **github.com** and create a free account (skip this if you already have one). Your username becomes part of your Pulse address.
2. Click **+** (top right) → **New repository**.
   - Repository name: `Pulse`
   - Choose **Public**. Free GitHub Pages needs a public repository. That only makes the *app code* public. **Your data is never in GitHub.** It stays in your Google Drive.
   - Click **Create repository**.
3. On the new repository's page, click **uploading an existing file**. Drag in **all the files from this folder** (see the table above for what each one is). Click **Commit changes**.
4. Open **Settings** → **Pages** (in the left menu).
   - Under **Build and deployment** → **Source**, choose **Deploy from a branch**.
   - Branch: **main**, folder: **/ (root)** → **Save**.
5. Wait 1–2 minutes and refresh that page. It shows your address, which looks like:

   **`https://YOUR-USERNAME.github.io/Pulse/`**

   Write it down, because you need it in Part 2. Opening it now shows an "Almost ready" screen. That's expected.

---

## Part 2 — Create your Google sign-in key (Google Cloud, free)

Use the **same Google account whose Drive you want Pulse to use**.

1. Go to **console.cloud.google.com** and sign in.
2. **Create a project.** Click the project picker at the top → **New project** → name it `Pulse` → **Create**. Make sure `Pulse` is selected at the top afterwards.
3. **Turn on the Drive API.** In the search bar at the top, type **Google Drive API**, open it, and click **Enable**.
4. **Set up sign-in.** Search for **Google Auth Platform** and open it, then click **Get started**:
   - App name: `Pulse`. User support email: your email → **Next**
   - Audience: **External** → **Next**
   - Contact information: your email → **Next**
   - Agree to the policy → **Create**
5. **Allow only Pulse's own file.** In the Google Auth Platform menu, open **Data Access** → **Add or remove scopes**. Find and tick:

   `.../auth/drive.file`: *"See, edit, create and delete only the specific Google Drive files you use with this app"*

   Click **Update**, then **Save**. This is the narrowest Drive permission Google offers. Pulse can't see any of your other files.
6. **Let yourself in.** Open **Audience** → under **Test users**, click **Add users** → enter your own Gmail address → **Save**. Leave the app in **Testing**. That means only the people you list (just you) can sign in.
7. **Create the key.** Open **Clients** → **Create client**:
   - Application type: **Web application**
   - Name: `Pulse web`
   - **Authorized JavaScript origins** → **Add URI** →
     `https://YOUR-USERNAME.github.io`
     (no slash at the end, no `/Pulse`)
   - **Authorized redirect URIs** → **Add URI** →
     `https://YOUR-USERNAME.github.io/Pulse/`
     (exactly your Pulse address, **with** the slash at the end)
   - Click **Create**.
8. Copy the **Client ID**. It looks like `1234567890-abc123def456.apps.googleusercontent.com`. You don't need the client secret, because Pulse doesn't use one.

> The Client ID is not a password. Google designs it to sit inside public web pages. It only works from the address you listed in step 7, and only for the people you allowed in step 6.

---

## Part 3 — Connect them

1. On GitHub, open your `Pulse` repository → click `config.js` → click the **pencil icon** (Edit).
2. Replace `PASTE-YOUR-CLIENT-ID-HERE.apps.googleusercontent.com` with your Client ID. Keep the quotes around it.
3. Click **Commit changes**. Wait about a minute for GitHub to update the site.
4. Open your Pulse address and click **Sign in with Google**. Choose your account.
   - Google will say **"Google hasn't verified this app."** That's normal for an app only you use. Click **Continue**.
   - Allow access to *"the specific Google Drive files you use with this app"* (tick the box if Google shows one).
5. Pick a template to create your first board. Pulse creates `Pulse data.json` in your **My Drive**, and you're done.

---

## Part 4 — Install it on your phone

Open your Pulse address on the phone and sign in with Google once, then:

- **iPhone or iPad (Safari):** tap **Share** → **Add to Home Screen**.
- **Android (Chrome):** tap **⋮** → **Add to Home screen** (or **Install app**).

It opens full-screen with its own icon, like a regular app.

---

## How syncing works

- **Saving:** about 1 second after each change, Pulse saves the whole workspace to `Pulse data.json` in your Drive. The bottom of the left menu shows *Saved to your Google Drive*.
- **Other devices:** each open copy of Pulse checks Drive every 10 seconds, plus right away when you switch back to it. A change on your phone appears on your computer within about 10 seconds. To check more or less often, change `pollSeconds` in `config.js`.
- **Two devices at once:** if you change different things on the same item on two devices at the same moment (say, the name on one and the status on the other), both changes are kept. If you change the *same* field on both, the one saved last wins.
- **Staying signed in:** Google's sign-in lasts about an hour. Pulse renews it automatically when you're not typing, and the page may blink once while it does. If you were offline or the device was asleep, tap **Reconnect Google Drive** at the bottom of the menu.
- **Nothing is stored on your devices.** The only exception is during a sign-in renewal: any change from the last second or two is held in that browser tab's temporary memory, then saved to Drive and wiped as soon as the page reloads.

## Backups and undo

- **Undo:** Ctrl/⌘ + Z, or the Undo button in a board's toolbar or in the message that pops up after a change.
- **Drive's version history:** in Google Drive, right-click `Pulse data.json` → **File information** → **Manage versions**. You can download an older version and load it with **Preferences → Restore from backup**.
- **Your own copy:** **Preferences → Back up everything** downloads the full file whenever you like.

**Don't rename `Pulse data.json`.** Pulse finds it by name. You can move it to another folder. To use a different name, change `fileName` in `config.js` first.

---

## Troubleshooting

| What you see | What to do |
|---|---|
| "Almost ready" screen | `config.js` still has the placeholder, or GitHub hasn't updated yet. Check Part 3, wait a minute, then refresh. |
| **Error 400: redirect_uri_mismatch** | The redirect URI in Part 2 step 7 must match your Pulse address exactly, including `https://`, `/pulse/` and the final slash. |
| **origin_mismatch** | The JavaScript origin must be `https://YOUR-USERNAME.github.io`, with no path and no final slash. |
| **Access blocked** / **access_denied** | Add your Gmail address as a test user (Part 2 step 6), and sign in with that same account. |
| "Google Drive: … API has not been used / is disabled" | Turn on the Google Drive API for the `Pulse` project (Part 2 step 3). |
| Changes don't show on the other device | Check that both devices are signed in to the **same** Google account. Then wait 10 seconds or switch away and back to the app. |
| Red dot and "Reconnect Google Drive" | Tap it and sign in again. Unsaved changes are kept and saved afterwards. |

**Prefer not to use GitHub?** Any static web host works. For example, on **app.netlify.com/drop** you drag this folder onto the page and get an address. Then use *that* address for the origin and redirect URI in Part 2 step 7.

---

## What's included

Boards with colored groups, items and subitems. Column types: status, person, date, timeline, text, long text, numbers (with sums), tags, dropdown, checkbox, rating, progress, formula, time tracking, dependency, link, email, phone, creation log and last-updated.

Views: table, kanban, calendar, timeline (Gantt) with drag-to-reschedule and dependency arrows, workload, chart and a quick-entry form.

Also: automations (status changes, new items, dates arriving, schedules, subitems done and more), a dashboard across boards, My Work, an inbox for notifications, item updates and activity log, search, filters, sorting, bulk actions, archive, undo, CSV import and export, JSON backup and restore, and dark mode.

**Not included:** monday.com features that depend on its servers or other companies' services. That means connections to other apps (Gmail, Slack, Zoom and so on), email or push notifications, inviting other people, guest access and monday's AI features. Automations and reminders run while Pulse is open on at least one device.
