// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDaHXKq6owXTt47BWesALA2gWZiluBuM58",
  authDomain: "astro-auth-ts.firebaseapp.com",
  projectId: "astro-auth-ts",
  storageBucket: "astro-auth-ts.firebasestorage.app",
  messagingSenderId: "776192846015",
  appId: "1:776192846015:web:50c244660965e58c7a7e0a",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export const firebase = {
  app,
  auth,
};
