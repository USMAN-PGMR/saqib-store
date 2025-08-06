// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAVRluMR_r-tFBQ3yV32Ru-AHIcCNN756c",
  authDomain: "saqibstoreonline.firebaseapp.com",
  projectId: "saqibstoreonline",
  storageBucket: "saqibstoreonline.appspot.com",
  messagingSenderId: "328246474714",
  appId: "1:328246474714:web:3541c4c52c0faf044ef2e3",
  measurementId: "G-MZP6MG5K8H"
};



// firebase.initializeApp(firebaseConfig);
// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const firestore = getFirestore(app);
const storage = getStorage(app);




// for use in the other files
export {app,analytics,auth,firestore,storage}