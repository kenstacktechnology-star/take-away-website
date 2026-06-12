import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCsks80XhwjJo23LuMghLa1hZT7bvl5x4Q",
  authDomain: "takeaway-restaurant-6b00d.firebaseapp.com",
  projectId: "takeaway-restaurant-6b00d",
  storageBucket: "takeaway-restaurant-6b00d.firebasestorage.app",
  messagingSenderId: "810422300673",
  appId: "1:810422300673:web:b50b21973e1914b8435000"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);