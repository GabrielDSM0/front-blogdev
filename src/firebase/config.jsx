import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDsgrzQH_-a9Fpha7j7gofqZJ03y110Y_I",
  authDomain: "blogdev-abd1e.firebaseapp.com",
  projectId: "blogdev-abd1e",
  storageBucket: "blogdev-abd1e.firebasestorage.app",
  messagingSenderId: "753622445133",
  appId: "1:753622445133:web:d3611795edd5bb79358004",
  measurementId: "G-J8SZ5068QV"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);
const auth = getAuth(app);

export { db, auth };