
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAPMnYyi_Sri5hGeUF7jVK7rWrOydUP9Lc",
  authDomain: "fir-configu-8fb5c.firebaseapp.com",
  projectId: "fir-configu-8fb5c",
  storageBucket: "fir-configu-8fb5c.firebasestorage.app",
  messagingSenderId: "996215962566",
  appId: "1:996215962566:web:59a5e1f69ac21a8d72d0c7",
  measurementId: "G-LJLSPX2DQ3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);