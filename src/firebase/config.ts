// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
const apiKey = import.meta.env;

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: apiKey.PUBLIC_API_KEY,
  authDomain: apiKey.PUBLIC_AUTH_DOMAIN,
  projectId: apiKey.PUBLIC_PROJECT_ID,
  storageBucket: apiKey.PUBLIC_STORAGE_BUCKET,
  messagingSenderId: apiKey.PUBLIC_MESSAGING_SENDER_ID,
  appId: apiKey.PUBLIC_APP_ID,
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export const firebase = {
  app,
  auth,
};
