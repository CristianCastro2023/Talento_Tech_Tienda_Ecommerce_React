// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCQVDdpm94MpdWw-Th8m31kfHrl-g8sAeI",
  authDomain: "e-commerce-react-e671f.firebaseapp.com",
  projectId: "e-commerce-react-e671f",
  storageBucket: "e-commerce-react-e671f.firebasestorage.app",
  messagingSenderId: "625315361342",
  appId: "1:625315361342:web:0bd40142d2d14e0f18176f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

//para el login
const auth = getAuth(app);

export { db , auth };