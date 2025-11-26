// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyDsdcabeWIgEJvCgkYiu26blsdqwGfMeug",
  authDomain: "danish-83ea5.firebaseapp.com",
  databaseURL: "https://danish-83ea5-default-rtdb.firebaseio.com",
  projectId: "danish-83ea5",
  storageBucket: "danish-83ea5.firebasestorage.app",
  messagingSenderId: "743837720162",
  appId: "1:743837720162:web:7d085ea967fd2a99debb3b",
  measurementId: "G-LM1L6H62H0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };