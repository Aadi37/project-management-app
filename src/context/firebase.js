import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAqFEpRjmjyHm3ezuSUcyv9VkEGxH0tcPk",
  authDomain: "company-management-syste-10c2c.firebaseapp.com",
  projectId: "company-management-syste-10c2c",
  storageBucket: "company-management-syste-10c2c.appspot.com",
  messagingSenderId: "490996250240",
  appId: "1:490996250240:web:ce062739ee51b7296e9865",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);

