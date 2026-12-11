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

## Coming in phase B
Push reminders (every ~5 minutes), the monthly settle-up reminder, a weekly summary, Scriptable widgets and Shortcuts, copying received tasks to Google Tasks, and a weekly backup.
