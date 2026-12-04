
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDICPdAO4UR38nrH4GKcDQsBLpsF4eIiM8",
  authDomain: "alibaba-8f11d.firebaseapp.com",
  projectId: "alibaba-8f11d",
  storageBucket: "alibaba-8f11d.firebasestorage.app",
  messagingSenderId: "281453968632",
  appId: "1:281453968632:web:e953f069d2ec6c128f0f0d",
  measurementId: "G-FP2ZBBC72J"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const db = getFirestore(app);

export { app, auth, db };
