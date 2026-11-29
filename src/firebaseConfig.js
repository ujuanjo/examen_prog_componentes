import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";


const firebaseConfig = {
  apiKey: "AIzaSyBM__nBOK5_57ioGjx5GEAKOmKUOGYXn2M",
  authDomain: "examen-react-ef0be.firebaseapp.com",
  projectId: "examen-react-ef0be",
  storageBucket: "examen-react-ef0be.firebasestorage.app",
  messagingSenderId: "175342829312",
  appId: "1:175342829312:web:93dfd51d7307c1f867fde5"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);

export default firebaseConfig;

