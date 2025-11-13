import { initializeApp, getApps, getApp } from "firebase/app"
import { getAuth } from "firebase/auth"
import { getFirestore } from "firebase/firestore"

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
}

const isFirebaseConfigured =
  firebaseConfig.apiKey && firebaseConfig.authDomain && firebaseConfig.projectId && firebaseConfig.appId

if (!isFirebaseConfigured) {
  console.warn("[SmartBudget] Firebase environment variables are not set. Please configure them in the Vars section.")
}

let app
let auth
let db

try {
  if (isFirebaseConfigured) {
    const existingApps = getApps()
    if (existingApps.length > 0) {
      app = getApp()
    } else {
      app = initializeApp(firebaseConfig)
    }
    auth = getAuth(app)
    db = getFirestore(app)
  } else {
    console.log("[SmartBudget] Firebase not initialized - missing environment variables")
  }
} catch (error) {
  console.error("[SmartBudget] Firebase initialization error:", error)
}

export { app, auth, db, isFirebaseConfigured }
