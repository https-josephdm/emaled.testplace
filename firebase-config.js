// Firebase settings shared by login.html, admin-dashboard.html and news.html.
// The apiKey/appId below are NOT secrets (Firebase web config is public by design).
// Real protection = Firebase Authentication + the Firestore rules in firestore.rules.
// NEVER put the admin password in this file or anywhere in the code.

export const firebaseConfig = {
  apiKey: "AIzaSyDlt6D0HQ4yGvaovjVNayEAEPWWq1vXOag",
  authDomain: "emaled-e92f4.firebaseapp.com",
  projectId: "emaled-e92f4",
  storageBucket: "emaled-e92f4.firebasestorage.app",
  messagingSenderId: "420094280728",
  appId: "1:420094280728:web:8056fae10cbade91d56f6d"
};

// Firebase logs in with an email, so the username maps to this account.
// Create exactly this user in Firebase Console > Authentication > Users.
export const ADMIN_USERNAME = "emaled_admin";
export const ADMIN_EMAIL = "emaled_admin@emaled.app";
