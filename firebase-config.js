// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyBEu5GoJy7GSnmW2nnnswxGklCmQYEA1g0",
  authDomain: "vip-karan.firebaseapp.com",
  databaseURL: "https://vip-karan-default-rtdb.firebaseio.com",
  projectId: "vip-karan",
  storageBucket: "vip-karan.firebasestorage.app",
  messagingSenderId: "1072374863803",
  appId: "1:1072374863803:web:a73b224af3a3594930169e",
  measurementId: "G-0Y258VJGD2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };