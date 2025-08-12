// firebase/config.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyCViaPZxRYrTN6n9Dj3NrjixLUISoBV3A0",
  authDomain: "e-commerce-213f0.firebaseapp.com",
  projectId: "e-commerce-213f0",
  storageBucket: "e-commerce-213f0.appspot.com",
  messagingSenderId: "785534909602",
  appId: "1:785534909602:web:d1355cf2e6413883f32bfb",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { auth, googleProvider };
