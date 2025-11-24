import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyA2NWXueegE2xE1NtzD9PNuIx1VYgLZtV4",
  authDomain: "autenticacion-b88d4.firebaseapp.com",
  projectId: "autenticacion-b88d4",
  storageBucket: "autenticacion-b88d4.firebasestorage.app",
  messagingSenderId: "399039830950",
  appId: "1:399039830950:web:063fa0f31046e5ef450d67",
  measurementId: "G-LP740HC1BZ"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();

export default app;