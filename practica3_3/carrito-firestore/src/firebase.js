// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAyI4cU04ygHwqXWMsNnPIVeae51j4zBXw",
  authDomain: "cecytemreactpracticasmelani.firebaseapp.com",
  projectId: "cecytemreactpracticasmelani",
  storageBucket: "cecytemreactpracticasmelani.firebasestorage.app",
  messagingSenderId: "66166409575",
  appId: "1:66166409575:web:04ddf4eb817df4085247c2",
  measurementId: "G-JV4H37YMCQ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);