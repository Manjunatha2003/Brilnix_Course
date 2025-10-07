// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC_5zoX_ana-OvSe4TjCLrnx0xwPLmNW5w",
  authDomain: "brilnix-474ab.firebaseapp.com",
  databaseURL: "https://brilnix-474ab-default-rtdb.firebaseio.com",
  projectId: "brilnix-474ab",
  storageBucket: "brilnix-474ab.firebasestorage.app",
  messagingSenderId: "182743081753",
  appId: "1:182743081753:web:0e2e984b748a4fd59a5b88",
  measurementId: "G-1YGWLKQV6L"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export { auth };
// Export Firestore database
export { db };