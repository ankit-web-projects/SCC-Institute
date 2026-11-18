import { initializeApp } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-app.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyDc-OTHuggJmW51-iFfWjeHxLNAMPbEpu0",
    authDomain: "scc-institute-quiz.firebaseapp.com",
    projectId: "scc-institute-quiz",
    storageBucket: "scc-institute-quiz.firebasestorage.app",
    messagingSenderId: "657205140139",
    appId: "1:657205140139:web:4f0f9982df6ba0f9eb35ee"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);

export const auth = getAuth(app);