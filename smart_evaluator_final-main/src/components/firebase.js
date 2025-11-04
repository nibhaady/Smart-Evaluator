import { initializeApp } from "firebase/app";
import firebase from './firebase';
import {getStorage} from "firebase/storage";
import {getFirestore} from "@firebase/firestore";
import {getAuth} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDEaOMUL3_9OA4NrkmMM4wgLVfjSPlRuMg",
  authDomain: "subjective-answer-evalua-89860.firebaseapp.com",
  projectId: "subjective-answer-evalua-89860",
  databaseURL: "https://subjective-answer-evalua-89860-default-rtdb.asia-southeast1.firebasedatabase.app",
  storageBucket: "subjective-answer-evalua-89860.appspot.com",
  messagingSenderId: "365576141155",
  appId: "1:365576141155:web:a67f6d778661a3669ffb56"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const storage=getStorage(app);
export const firestore=getFirestore(app)
export const auth=getAuth(app);