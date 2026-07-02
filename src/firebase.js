// Firebase Configuration - Manikya Drapes
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getDatabase } from 'firebase/database';
import { getStorage } from 'firebase/storage';

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAmHMKzUhdQi4nMkN95kZ7Svx34v7FqGl8",
  authDomain: "vastraa-saree.firebaseapp.com",
  databaseURL: "https://vastraa-saree-default-rtdb.firebaseio.com",
  projectId: "vastraa-saree",
  storageBucket: "vastraa-saree.firebasestorage.app",
  messagingSenderId: "943563643189",
  appId: "1:943563643189:web:4edfb76339b2360113147c",
  measurementId: "G-7D60Y5V4WB"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const database = getDatabase(app);
export const storage = getStorage(app);
export default app;
