import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyCfCR1uqt16gmFwTMU-vYeR96gQ0WoKTRk",
    authDomain: "expense-manager-ai-25219.firebaseapp.com",
    projectId: "expense-manager-ai-25219",
    storageBucket: "expense-manager-ai-25219.firebasestorage.app",
    messagingSenderId: "61571405634",
    appId: "1:61571405634:web:cadfaf35ad01cc2274dadb"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
