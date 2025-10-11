import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// TODO: Replace with your Firebase config
// Get this from Firebase Console > Project Settings > General > Your apps
const firebaseConfig = {
  apiKey: "AIzaSyANW5bB3s9C4mYxH6mI0n5m9muitsQdKpM",
  authDomain: "skillsconnect-3f4a8.firebaseapp.com",
  projectId: "skillsconnect-3f4a8",
  storageBucket: "skillsconnect-3f4a8.firebasestorage.app",
  messagingSenderId: "514426002029",
  appId: "1:514426002029:web:1456dfcba58a29d6227d64",
  measurementId: "G-JHEL8HKVH4"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
