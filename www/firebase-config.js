// Swingers Golf: connection to your Firebase project (the "server").
// 1. Firebase console -> Project settings -> General -> Your apps -> Web app -> "Config".
// 2. Copy the values into the fields below, replacing the PASTE_... text.
// 3. Commit the change on GitHub. A new APK and admin website are built automatically.
window.SWG_FIREBASE = {
  apiKey: "PASTE_API_KEY",
  authDomain: "PASTE_PROJECT_ID.firebaseapp.com",
  projectId: "PASTE_PROJECT_ID",
  storageBucket: "PASTE_PROJECT_ID.appspot.com",
  messagingSenderId: "PASTE_SENDER_ID",
  appId: "PASTE_APP_ID",

  // The two shared logins you create in Firebase -> Authentication -> Users.
  // Players log in with code 2027   (Firebase password: swg-2027)
  // Admin logs in with code admin2027 (Firebase password: swg-admin2027)
  playerEmail: "players@swingers.golf",
  adminEmail: "admin@swingers.golf"
};
