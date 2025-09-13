// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDoZ4GX9LyTp-uFlSJjelXeGfLTVhz231A",
  authDomain: "my-banking-app-customer.firebaseapp.com",
  projectId: "my-banking-app-customer",
  storageBucket: "my-banking-app-customer.firebasestorage.app",
  messagingSenderId: "786072163411",
  appId: "1:786072163411:web:dbef0ca880b517b0e162a6",
  measurementId: "G-R1MF52QFHJ",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
export {auth}
