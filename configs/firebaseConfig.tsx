// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {

    apiKey: "AIzaSyD5GTkvw_k6KfWZq4diBiZDSEzASD-HiVQ",
    authDomain: "ai-ad-generator-421a6.firebaseapp.com",
    projectId: "ai-ad-generator-421a6",
    storageBucket: "ai-ad-generator-421a6.firebasestorage.app",
    messagingSenderId: "650740925091",
    appId: "1:650740925091:web:37d1feef9a243de7577516",
    measurementId: "G-2CJ7NF5PGL"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
// const analytics = getAnalytics(app);