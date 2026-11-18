import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyC-6vJ9yKf6ZcYhRzLmNqWsXfVtBnT4pO8",
  authDomain: "locigo-a1b2c3d4.firebaseapp.com",
  projectId: "locigo-a1b2c3d4",
  storageBucket: "locigo-a1b2c3d4.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abc123def456",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
