import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCJiDTYT5-swFHPY8CQ07XuN4y2UNV1N_M",
  authDomain: "animation-studio-95741.firebaseapp.com",
  projectId: "animation-studio-95741",
  storageBucket: "animation-studio-95741.appspot.com",
  messagingSenderId: "936314572544",
  appId: "1:936314572544:web:2a4b98133d53b1b6416de5",
};

const firebaseApp = initializeApp(firebaseConfig);
const firebaseAuth = getAuth(firebaseApp);
const db = getFirestore(firebaseApp);

export { firebaseApp, firebaseAuth, db };
