
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDJu1hNB6IhDVNvWA5EuiIjRXlE7ABTv5w",
  authDomain: "final-react-project-c86dc.firebaseapp.com",
  projectId: "final-react-project-c86dc",
  storageBucket: "final-react-project-c86dc.firebasestorage.app",
  messagingSenderId: "371804360841",
  appId: "1:371804360841:web:4868f52ab99ea0f39d3658"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };












