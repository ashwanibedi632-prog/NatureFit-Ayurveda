# Firebase Setup — Kayakalp Booking System

This guide walks you through connecting the booking system to Firebase (Firestore + Email/Password Authentication) with no build step.

## Prerequisites
- A Google account
- Access to https://console.firebase.google.com

## Step 1: Create a Firebase project
1. Go to the Firebase Console and click **Add project**.
2. Enter a project name (e.g., `kayakalp-wellness`).
3. Decide whether to enable Google Analytics (optional), then click **Create project**.

## Step 2: Enable Firestore
1. In the left menu, go to **Build > Firestore Database**.
2. Click **Create database**.
3. Choose **Start in test mode** (we will replace rules with `firestore.rules`).
4. Pick a location close to your users and click **Enable**.

## Step 3: Enable Email/Password Authentication
1. In the left menu, go to **Build > Authentication**.
2. Click **Get started**.
3. Go to the **Sign-in method** tab.
4. Click **Email/Password**, enable it, and click **Save**.

## Step 4: Create the admin user
1. In Authentication > **Users**, click **Add user**.
2. Enter an admin email and password (e.g., `admin@kayakalp.example.com`).
3. Click **Add user**. Save these credentials — you will use them to sign in to `admin.html`.

## Step 5: Register a web app and copy config
1. In the project overview, click the **</>** (web app) icon.
2. Register the app (e.g., `kayakalp-web`). Do NOT check "Hosting" unless you use Firebase Hosting.
3. Copy the `firebaseConfig` object shown.

## Step 6: Paste config into js/firebase-config.js
Open `js/firebase-config.js` and replace every `REPLACE_WITH_YOUR_...` placeholder with the values copied in Step 5:

```js
export const firebaseConfig = {
  apiKey: "your-actual-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "your-sender-id",
  appId: "your-app-id",
  measurementId: "your-measurement-id"
};
```

## Step 7: Publish Firestore security rules
1. Go to **Firestore Database > Rules**.
2. Replace the contents with the full text from `firestore.rules`.
3. Click **Publish**.

These rules let anyone create an order (with field validation) but allow read/update/delete only when logged in.

## Step 8: Authorize your GitHub Pages domain
1. Go to **Authentication > Settings**.
2. Under **Authorized domains**, click **Add domain**.
3. Add your GitHub Pages domain (e.g., `youruser.github.io`) and also `localhost` for local testing.
4. Click **Save**.

Without this step, Firebase Authentication will reject sign-ins from your GitHub Pages domain.

## Step 9: Create the `orders` collection
The `orders` collection is created automatically the first time someone submits the booking form (`book.html`). You do not need to create it manually.

## Step 10: Deploy to GitHub Pages
1. Push all files (including `book.html`, `admin.html`, `js/firebase-config.js`, `firestore.rules`) to your repository.
2. Enable GitHub Pages in **Settings > Pages** (source: `main` branch, root folder).
3. Your booking page will be at `https://youruser.github.io/kayakalp/book.html` and admin at `https://youruser.github.io/kayakalp/admin.html`.

## How it works
- `book.html`: visitors submit the form; data is written to the `orders` Firestore collection with status `new`. A hidden honeypot field and button-disable-after-submit provide basic bot/rate protection.
- `admin.html`: sign in with the admin credentials created in Step 4. Reads all orders, supports search, goal/status filters, status changes (New → Contacted → Completed), click-to-call, WhatsApp links, CSV export, and logout.
- `admin.html` has a `noindex` meta tag and is not linked from any public page.

## File reference
| File | Purpose |
|------|---------|
| `js/firebase-config.js` | Firebase project config (replace placeholders) |
| `book.html` | Public booking form |
| `admin.html` | Private order management dashboard |
| `firestore.rules` | Firestore security rules |
| `FIREBASE_SETUP.md` | This file |
