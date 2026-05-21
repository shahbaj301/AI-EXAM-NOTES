// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth,GoogleAuthProvider} from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "authexamnotes-2fdbe.firebaseapp.com",
  projectId: "authexamnotes-2fdbe",
  storageBucket: "authexamnotes-2fdbe.firebasestorage.app",
  messagingSenderId: "1041078391895",
  appId: "1:1041078391895:web:7ebdd0f3b82ddba694bf12"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth=getAuth(app)

const provider=new GoogleAuthProvider()

export {auth,provider}

