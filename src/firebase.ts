import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAlTwDEKuH9oH2aBu8MQTV4DBDNhgc3fvs",
  authDomain: "pricekartai2.firebaseapp.com",
  projectId: "pricekartai2",
  storageBucket: "pricekartai2.firebasestorage.app",
  messagingSenderId: "931545182899",
  appId: "1:931545182899:web:4dad39edb2d78ade1f36c6"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
