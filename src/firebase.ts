// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCsoV8YaCxocu9xhbLU9rOHKKpMqrKN_Do",
  authDomain: "housesrctypescript.firebaseapp.com",
  projectId: "housesrctypescript",
  storageBucket: "housesrctypescript.firebasestorage.app",
  messagingSenderId: "1053859719205",
  appId: "1:1053859719205:web:d89cafbcde2dfcd1d8b7cc",
  measurementId: "G-Y53PD31JBL"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

export { db };