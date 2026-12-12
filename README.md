# Swingers Golf

Live Stableford scoring for the Swingers golf group. One scorer per four-ball enters gross scores; the app works out handicap strokes and points, and every phone sees the leaderboard update live.

- **Android app (.APK):** built automatically by GitHub every time `main` changes. Download it from the [Releases page](../../releases/latest).
- **Windows desktop app:** `SwingersGolf-Setup.exe` on the same Releases page. It's the same app in its own window, handy for admin work on a laptop.
- **Admin website:** the same app, published by GitHub Pages, for importing courses and players, making teams, drawing four-balls and closing rounds.
- **Server:** [Firebase](https://firebase.google.com) (Google). It stores the data and pushes live updates. The free "Spark" plan is plenty for a golf group, and there is no server for you to run.

Logins: **2027** for players, **admin2027** for the admin.

---

## One-time setup (about 20 minutes)

### 1. Create the Firebase project (the server)

1. Go to <https://console.firebase.google.com> and sign in with a Google account.
2. **Create a project** and name it e.g. `swingers-golf`. Google Analytics is not needed.
3. Under **Build → Firestore Database**, click **Create database**, choose a location near you (e.g. `africa-south1` Johannesburg) and start in **production mode**.
4. Open the **Rules** tab, delete what is there, paste in the contents of [`firestore.rules`](firestore.rules) and click **Publish**.
5. Under **Build → Authentication**, click **Get started**, then enable **Email/Password** under Sign-in method.
6. On the **Users** tab, add two users:

   | Email | Password | Who uses it |
   |---|---|---|
   | `players@swingers.golf` | `swg-2027` | Players type **2027** |
   | `admin@swingers.golf` | `swg-admin2027` | Admin types **admin2027** |

   These emails don't need to be real inboxes. The app adds `swg-` in front of the code.
7. Under **Project settings (⚙) → General → Your apps**, click the **Web** icon `</>`, register an app called `Swingers`, and copy the `firebaseConfig` values it shows.

### 2. Connect the app to Firebase

1. In this repo on GitHub, open [`www/firebase-config.js`](www/firebase-config.js) and click the ✏️ pencil to edit it.
2. Replace each `PASTE_...` value with the matching value from step 1.7, then click **Commit changes**.

That commit starts the builds. These Firebase web keys are meant to be in the app; the security rules and the logins protect the data.

### 3. Turn on the admin website

Repo **Settings → Pages → Build and deployment → Source: GitHub Actions**. Then open the **Actions** tab, choose **Admin website (GitHub Pages)** and click **Run workflow**. Its address appears on the Pages settings screen (e.g. `https://lightmongerrsa-png.github.io/swingers-app/`).

### 4. Install the app on Android phones

1. On the phone, open the [latest release](../../releases/latest) and download **SwingersGolf.apk**.
2. Open the file. Android asks you to allow installs from your browser ("Install unknown apps"); allow it once.
3. Open **Swingers Golf** and enter the code.

New versions install over the old one, and scores stay in Firebase. iPhones can use the admin website address in Safari and choose **Share → Add to Home Screen**.

---

## Running a round

1. **Admin → Courses:** import a CSV with `Hole,Par,SI` columns, one row per hole.
2. **Admin → Players:** import a CSV with `Name,Handicap,Team` columns, or add players one by one.
3. **Admin → Teams:** check the teams; give each player a team on the Players tab.
4. **Admin → Events:** add the date, course and format. These show on the Fixtures calendar.
5. **Admin → Four-balls:** choose the players for each group, or use **Auto-draw**, then **Save draw**. Lock the draw before scoring starts.
6. On the day, one player per group opens **Score**, picks their four-ball and enters each hole.
7. After the round, **Admin → Events → Close round** adds it to the Season (YTD) standings.

Scores entered with no signal are kept on the phone and sync when signal returns.

## Changing the codes

Change the passwords of the two users in Firebase → Authentication. The new code is the password without `swg-` (password `swg-golf99` means code `golf99`). No app update is needed.

## Project layout

| Path | What it is |
|---|---|
| `www/index.html` | The whole app (scoring engine, leaderboards, admin) |
| `www/firebase-config.js` | Your Firebase connection settings |
| `firestore.rules` | Server security rules: players write scores, only the admin login changes everything else |
| `assets/` | App icon and splash screen |
| `.github/workflows/android.yml` | Builds the APK and the Windows app and publishes both on Releases |
| `desktop/` | Windows desktop app (Electron) |
| `.github/workflows/admin-site.yml` | Publishes the admin website |
| `signing/debug.keystore` | Fixed signing key so updates install over the old app |

### Google Play Store (optional, later)

The APK here is for direct install. To publish on Google Play ($25 one-off developer fee), make a private release key, store it as GitHub Actions secrets rather than in the repo, and build an `.aab` with `./gradlew bundleRelease`.

### Building on your own computer

You need Node 20+, Android Studio and JDK 21. Run `npm install`, `npx cap add android` (first time only), then `npm run android`.
