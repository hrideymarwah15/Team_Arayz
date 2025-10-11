# Firebase Setup Instructions

## Firestore Security Rules Configuration

To fix the "permission denied" errors, you need to update your Firestore security rules:

### Option 1: Using Firebase Console (Recommended)

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: **skillsconnect-3f4a8**
3. Click on **Firestore Database** in the left sidebar
4. Click on the **Rules** tab at the top
5. Replace the existing rules with the content from `firestore.rules` file
6. Click **Publish** to save the rules

### Option 2: Using Firebase CLI

```bash
# Install Firebase CLI (if not already installed)
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize Firebase in your project (if not done)
firebase init firestore

# Deploy the rules
firebase deploy --only firestore:rules
```

## Quick Fix for Testing (Development Only)

**⚠️ WARNING: Only use this for development/testing! NOT for production!**

If you want to quickly test without authentication checks, use these rules temporarily:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

This allows any authenticated user to read/write all documents.

## Recommended Production Rules

The `firestore.rules` file in this project contains production-ready rules with:

- ✅ Users can only read/write their own profile
- ✅ Users can read all jobs but only modify their own
- ✅ Users can read all courses
- ✅ Users can only modify their own messages
- ✅ All other access denied by default

## Verification

After updating the rules, test by:

1. Sign in to the app
2. Navigate to `/profile`
3. Fill in your profile information
4. Click "Save Profile"
5. You should see "Profile saved successfully!" message

## Troubleshooting

### Still getting permission denied?

1. **Check if you're logged in**: The user icon should show your email
2. **Wait a minute**: Rules can take 30-60 seconds to propagate
3. **Clear browser cache**: Hard refresh the page (Ctrl+Shift+R)
4. **Check console**: Open browser DevTools and check the Console tab for detailed error messages
5. **Verify Firebase project**: Make sure the Firebase config in `src/lib/firebase.ts` matches your project

### Firestore Rules Not Applying?

- Make sure you clicked **Publish** in the Firebase Console
- Check the Rules tab shows your new rules
- Look for syntax errors in the rules (Firebase Console will show them)

## Environment Variables

Make sure your `.env` file exists with:

```env
VITE_OPENAI_API_KEY=your-openai-key-here
```

The Firebase config is in `src/lib/firebase.ts` (not in .env as it's meant to be public).
