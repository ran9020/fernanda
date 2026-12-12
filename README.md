# Fernanda 💁🏻‍♀️ (phase A)

A personal assistant for tasks, habits and money, with a shared space for the people you live with.
It runs as a static site on GitHub Pages and has no server. Shared data lives in a Google Sheet owned by whoever creates the space. Each person's private data lives in their own Drive, and their personal tasks live in their own Google Tasks.

## Setup (one time, about 10 minutes)

### 1. Create the repo
1. On GitHub, click **New repository**. Name it `fernanda` and make it **Public**. Click **Create repository**.
2. Click **uploading an existing file** and drag in **all** the files from this folder (not the folder itself). Click **Commit changes**.
3. Go to **Settings → Pages**. Under *Branch*, choose `main` and `/ (root)`, then click **Save**.
4. Wait about a minute. The app will be at `https://ran9020.github.io/fernanda/`.

### 2. Google Cloud (the same project the old app uses)
Open https://console.cloud.google.com and select the old app's project.

1. **Enable 2 APIs.** Go to **APIs & Services → Library**, search for each of these, and click **Enable**:
   - **Google Sheets API**
   - **Google Tasks API**
   (Google Drive API should already be on from the old app. If it isn't, enable it too.)
2. **Add the new address to the OAuth client.** Go to **APIs & Services → Credentials** and click the existing *OAuth 2.0 Client ID* (Web application).
   - Under **Authorized redirect URIs**, click **Add URI** and paste exactly: `https://ran9020.github.io/fernanda/`
   - Under **Authorized JavaScript origins**, make sure `https://ran9020.github.io` is listed.
   - Click **Save**. The change can take a few minutes to start working.
3. **Test users.** Go to **APIs & Services → OAuth consent screen → Audience** (or *Test users*). Make sure both Gmail addresses (yours and Martín's) are listed as test users.

### 3. First login (you)
1. Open `https://ran9020.github.io/fernanda/` on your phone and tap **כניסה עם גוגל**.
2. Google will warn that the app isn't verified. Tap **Continue**. When it lists the permissions (Sheets, Drive, Tasks), **check all of them**.
3. Tap **יצירה** to create the shared space.
4. *(Optional)* Go to **Settings → ייבוא מהאפליקציה הקודמת**. Paste the link to the old app's Google Sheet, pick who was A and who was B, and tap **ייבוא**. This brings over shared expenses, the shopping list, staples and open tasks. You can run it again; duplicates are skipped.
5. Add it to your home screen: in Safari tap **Share → Add to Home Screen**.

### 4. Invite Martín
1. Go to **Settings → הזמנה למרחב**, enter his Gmail, and tap **שליחה**. This shares the sheet with him and opens the share menu with his join link.
2. He opens the link, logs in, checks all the permissions, and he's in.

## Where things are saved
| What | Where |
|---|---|
| Shopping list, staples, shared expenses, shared and assigned tasks, members | `Fernanda – משותף` sheet (the creator's Drive, shared with members) |
| Habits, personal money, settings | `Fernanda – פרטי` sheet in **each person's own** Drive |
| Personal tasks | Each person's own **Google Tasks** (time and repeat are stored in the private sheet) |

Don't sort or delete rows in the sheets by hand: the app finds rows by their position. Deleting in the app only marks the row as deleted.

## Phase B: push, reminders, widgets, backup (one time, about 15 minutes)

Phase B adds a small Google Apps Script "worker". It runs every 5 minutes under **your** account and reads only the shared sheet (never anyone's private sheet).

### 1. Create the worker
1. Go to https://script.google.com and click **New project**. Rename it `Fernanda worker`.
2. Delete everything in `Code.gs` and paste the contents of `worker/Code.gs` from this zip.
3. Click ⚙️ **Project Settings** and check **Show "appsscript.json" manifest file in editor**. Go back to the editor, open `appsscript.json`, and replace its contents with `worker/appsscript.json`.
4. In the Fernanda app, open **Settings → 👫 הגיליון המשותף ↗**. Copy the long ID from the address bar (the part between `/d/` and `/edit`). Paste it into `SHARED_ID` at the top of `Code.gs`. Click 💾 **Save**.

### 2. Run setup
1. In the function dropdown at the top, choose `setup` and click **▶ Run**.
2. Google asks for permissions. Click **Review permissions**, choose your account, then **Advanced → Go to Fernanda worker (unsafe) → Allow**. It's your own script, so the "unsafe" warning is expected.
3. The log should end with `Fernanda worker is set up ✓`.

### 3. Publish it as a web app (for widgets, Shortcuts and the test button)
1. Click **Deploy → New deployment**. Click ⚙️ next to *Select type* and choose **Web app**.
2. Set *Execute as* to **Me**, and set *Who has access* to **Anyone**.
3. Click **Deploy** and copy the **Web app URL** (it ends with `/exec`).
4. Open `config.js` in the GitHub repo (click the file → ✏️), paste the URL into `workerUrl` instead of `PASTE_WORKER_URL`, and click **Commit changes**.

### 4. Turn on push on each phone
1. Open Fernanda **from the home screen icon** (on iPhone, push works only there).
2. Go to **Settings → 🔔 פוש → הפעלת פוש בטלפון הזה** and allow notifications.
3. Tap **שלחי לי פוש לדוגמה**. A notification should arrive within a few seconds.
4. Martín does the same on his phone.

The old app (Mitá mitá) used the same push service. If it's still installed, it may also receive Fernanda's pushes. Removing it from the home screen stops that.

### What runs when
| When | What |
|---|---|
| Every 5 minutes | Reminders, tasks with a time, and pushes about what the other person did (new expense, a task for you, a task you gave that was done, comments, settle-ups, new shopping items if you chose them) |
| Every morning at 09:00 | On the settle-up day: who owes whom |
| Sunday at 10:00 | Weekly summary push, plus a backup copy of the shared sheet in Drive → `Fernanda – גיבויים` (the last 8 are kept) |

### Widgets and Shortcuts
In the app: **Settings → 📱 Widgets ו-Shortcuts**. It has a button to copy the widget script for the free **Scriptable** app, and ready links for Shortcuts (add to shopping, shared expense, task). Each link contains your personal key, so don't share it.

### Updating the worker later
Paste the new `Code.gs`, keep your `SHARED_ID`, and save. If the web app part changed, click **Deploy → Manage deployments → ✏️ → Version: New version → Deploy**. The URL stays the same.
