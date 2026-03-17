import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
const firebaseConfig = {
  apiKey: "AIzaSyDiBHMA6b-nRidLNKNuW-dcovFqn-Rn484",
  authDomain: "todo-react-firebase-ee1c6.firebaseapp.com",
  projectId: "todo-react-firebase-ee1c6",
  storageBucket: "todo-react-firebase-ee1c6.firebasestorage.app",
  messagingSenderId: "132532643065",
  appId: "1:132532643065:web:7e89bf60b74fc8a8642e28"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);