# ☕ Rabbit House Café — 64-Bit HD Chibi Pixel Art Game

A cozy *Is the Order a Rabbit?* inspired café grinding game built in crisp **64-Bit HD (`1280 × 720`)** pixel art with rounded chibi characters (**Cocoa**, **Chino with Tippy**, **Rize**, and guests), 3 lighting moods (`Morning`, `Golden`, `Evening`), Perspective & 2D views, automatic local saves, **Google Sign-In**, and **Firebase Cloud Firestore** cross-device progress sync.

---

## ✨ Features
- **Grinding Progression**: Keep your wallet cash, lifetime orders served, best combo, and hired Rabbit House staff across sessions and shifts (`Continue Grinding`).
- **Google Account Cloud Save**: Every player signs in with their own Google account and picks up right where they left off on PC or mobile.
- **Instant Local Auto-Save + Backup Codes**: Works automatically even before Firebase is configured, plus one-click `RHC1:...` backup code export/import.
- **100% Free Hosting**: Zero backend servers needed — runs on **GitHub Pages (Free)** + **Firebase Spark Plan (Free)**.

---

## 🚀 Step 1: Host Free on GitHub Pages
1. Create a **Public** GitHub repository named `Rabbit-house-cafe` under your account (`https://github.com/new`).
2. Push this folder to GitHub:
   ```bash
   git remote add origin https://github.com/Chiko1053/Rabbit-house-cafe.git
   git push -u origin main
   ```
3. In your repo on GitHub, open **Settings → Pages**:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main` / `/ (root)` → Click **Save**.
4. After ~1 minute, your game is live at:
   `https://chiko1053.github.io/Rabbit-house-cafe/`

---

## ☁️ Step 2: Enable Free Google Sign-In & Cloud Save (Firebase)
1. Go to [Firebase Console](https://console.firebase.google.com/) and create a free **Spark Plan** project (no credit card needed).
2. Click **Add app → Web (`</>`)**, register the app, and copy the `firebaseConfig` object into [`firebase-config.js`](./firebase-config.js).
3. Go to **Build → Authentication → Sign-in method** and enable **Google**.
4. Go to **Build → Authentication → Settings → Authorized domains** and add:
   - `chiko1053.github.io`
5. Go to **Build → Firestore Database → Create database** (Production mode), then open the **Rules** tab and paste the contents of [`firestore.rules`](./firestore.rules) → **Publish**.
6. Commit & push your updated `firebase-config.js` — every player can now click **Sign In** in the top bar!
