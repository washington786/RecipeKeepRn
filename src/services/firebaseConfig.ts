import { initializeApp } from "firebase/app";

import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDozhdYKIJB8O8bVCuz-Pgc9-QeeQW16oc",
    authDomain: "signal-app-2b1ad.firebaseapp.com",
    projectId: "signal-app-2b1ad",
    storageBucket: "signal-app-2b1ad.firebasestorage.app",
    messagingSenderId: "409043878881",
    appId: "1:409043878881:web:09fc93faa97625a5fc48a0"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();