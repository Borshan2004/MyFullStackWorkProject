// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC_Dv_kLfCgpvmvGdy3HBAXbFGrRQhFAXg",
  authDomain: "hotelbooking-464c8.firebaseapp.com",
  projectId: "hotelbooking-464c8",
  storageBucket: "hotelbooking-464c8.firebasestorage.app",
  messagingSenderId: "572463977087",
  appId: "1:572463977087:web:a7d3136419140ac9ab254a",
  measurementId: "G-V6X5N3PEPX"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);