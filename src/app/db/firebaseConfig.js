// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getFirestore} from "firebase/firestore"
import {getAuth} from "firebase/auth"

//getAuth permet l'authentification
//getFirestore permet de lire et d'enregistrer des donnees dans notre firestore
const firebaseConfig = {
  apiKey: "AIzaSyCvGjVNmaGSKQ9fM78_R3lnRD0dA7ejHnE",
  authDomain: "next-auth-app-e540d.firebaseapp.com",
  projectId: "next-auth-app-e540d",
  storageBucket: "next-auth-app-e540d.firebasestorage.app",
  messagingSenderId: "661365392418",
  appId: "1:661365392418:web:8b6ec8e61a0e06f6aef67b"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db=getFirestore(app);// pour acceder aux collections et pourvoir l'ecriture
export const auth = getAuth(app)