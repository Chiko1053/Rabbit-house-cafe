/* =========================================================================
   RABBIT HOUSE CAFÉ — FIREBASE CLOUD SAVE & GOOGLE SIGN-IN CONFIG
   =========================================================================
   How to enable free Google Login + Cross-Device Cloud Saves (2 minutes):
   1. Go to https://console.firebase.google.com/ and click "Add project"
      (Free Spark Plan — no credit card required).
   2. Add a Web App (</>) and copy the 6 config values below.
   3. In Authentication -> Sign-in method -> Enable "Google".
      In Authentication -> Settings -> Authorized domains -> Add:
      "chiko1053.github.io" (or your GitHub Pages domain).
   4. In Firestore Database -> Create database (Production mode) and paste
      the security rules from firestore.rules into the Rules tab.
   5. Commit & push this file to your GitHub repo!
   ========================================================================= */

window.RABBIT_HOUSE_FIREBASE_CONFIG = {
  apiKey: "YOUR_API_KEY",
  apiKey: "AIzaSyDIdHgmZBirnhjYRggk2LyclboTq5Q2hv4",
  authDomain: "rabbitcaffe-ff63b.firebaseapp.com",
  projectId: "rabbitcaffe-ff63b",
  storageBucket: "rabbitcaffe-ff63b.firebasestorage.app",
  messagingSenderId: "732306742894",
  appId: "1:732306742894:web:4beccbc814ddbeb25e507f",
  measurementId: "G-DG36LQZB75"
};
