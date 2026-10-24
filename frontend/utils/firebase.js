// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider} from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries


const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "nexsusai-ffd66.firebaseapp.com",
  projectId: "nexsusai-ffd66",
  storageBucket: "nexsusai-ffd66.firebasestorage.app",
  messagingSenderId: "284852491350",
  appId: "1:284852491350:web:c47be5daeb456f25a997f7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig)
export const auth=getAuth(app)
export const googleProvider=new GoogleAuthProvider()