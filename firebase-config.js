// Firebase settings shared by login.html, admin-dashboard.html and news.html.
// The apiKey/appId below are NOT secrets (Firebase web config is public by design).
// Real protection = Firebase Authentication + the Firestore rules in firestore.rules.
// NEVER put the admin password in this file or anywhere in the code.

export const firebaseConfig = {
  apiKey: "PASTE_API_KEY",
  authDomain: "PASTE_PROJECT_ID.firebaseapp.com",
  projectId: "PASTE_PROJECT_ID",
  storageBucket: "PASTE_PROJECT_ID.firebasestorage.app",
  messagingSenderId: "PASTE_SENDER_ID",
  appId: "PASTE_APP_ID"
};

// Firebase logs in with an email, so the username maps to this account.
// Create exactly this user in Firebase Console > Authentication > Users.
export const ADMIN_USERNAME = "emaled_admin";
export const ADMIN_EMAIL = "emaled_admin@emaled.app";
