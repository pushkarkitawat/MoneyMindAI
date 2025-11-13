# SmartBudget AI - Firebase Setup Guide

## Overview
SmartBudget AI is a personal finance management app built with Next.js, Firebase, and the Vercel AI SDK. This guide will help you set up the application.

## Prerequisites
- Node.js 18+ installed
- A Firebase account (free tier available at firebase.google.com)
- An OpenAI API key or Vercel AI Gateway access

## Step 1: Firebase Project Setup

1. Go to [firebase.google.com](https://firebase.google.com)
2. Click "Go to console" and sign in with your Google account
3. Click "Create a project" and name it "SmartBudget AI"
4. Disable Google Analytics (optional)
5. Click "Create project"

## Step 2: Enable Authentication

1. In the Firebase console, go to **Authentication** (left sidebar)
2. Click **"Get started"**
3. Select **"Email/Password"** provider
4. Enable both "Email/Password" and "Password reset" options
5. Click **"Save"**

## Step 3: Enable Firestore Database

1. Go to **Firestore Database** (left sidebar)
2. Click **"Create database"**
3. Select **"Production mode"** (we'll set security rules)
4. Choose your region (closest to your location)
5. Click **"Create"**

## Step 4: Set Firestore Security Rules

1. In Firestore, go to the **"Rules"** tab
2. Replace the default rules with:

\`\`\`javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /transactions/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
      allow create: if request.auth != null && request.auth.uid == request.resource.data.userId;
    }
  }
}
\`\`\`

3. Click **"Publish"**

## Step 5: Get Firebase Credentials

1. Go to **Project Settings** (click the gear icon)
2. Go to the **"General"** tab
3. Scroll down to "Your apps" and click the web icon (</>)
4. Register a new web app (name it "smartbudget-ai")
5. Copy the Firebase config object - you'll need these values:
   - apiKey
   - authDomain
   - projectId
   - storageBucket
   - messagingSenderId
   - appId

## Step 6: Add Environment Variables

In the v0 chat sidebar, go to **"Vars"** and add these environment variables with your Firebase credentials:

\`\`\`
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
\`\`\`

## Step 7: Deploy to Vercel

1. Click the **"Publish"** button in v0 to deploy
2. Connect your GitHub account
3. Select the repository
4. Vercel will automatically add your environment variables
5. Your app will be live!

## Features

- **Authentication**: Secure email/password login
- **Transaction Management**: Add income and expense entries with categories
- **Financial Dashboard**: View summary cards with total income, expenses, and savings
- **Data Visualization**: Pie charts for category breakdown, line charts for monthly trends
- **AI Insights**: Get personalized money-saving suggestions powered by OpenAI
- **Real-time Sync**: All data updates in real-time across devices

## Database Schema

### Transactions Collection
\`\`\`
{
  userId: string,           // Firebase user ID
  type: "income" | "expense",
  amount: number,
  category: string,         // food, travel, bills, entertainment, salary, other
  description: string,
  transactionDate: string,  // YYYY-MM-DD format
  createdAt: timestamp
}
\`\`\`

## Troubleshooting

### "Your project's URL and Key are required to create a Supabase client!"
This error means old Supabase code is still being referenced. Make sure you have the latest version from v0.

### Firebase authentication not working
- Check that Email/Password authentication is enabled in Firebase
- Verify environment variables are correctly set in Vars
- Check browser console for specific error messages

### No transactions showing
- Verify Firestore Database is created and accessible
- Check that security rules are properly published
- Ensure you're logged in with a valid user account

### AI suggestions not generating
- Verify OpenAI integration is set up (via Vercel AI Gateway)
- Make sure you have at least one expense transaction
- Check browser console for API errors

## Support

For issues, refer to:
- Firebase Docs: [firebase.google.com/docs](https://firebase.google.com/docs)
- Next.js Docs: [nextjs.org/docs](https://nextjs.org/docs)
- Vercel AI SDK: [sdk.vercel.ai](https://sdk.vercel.ai)
