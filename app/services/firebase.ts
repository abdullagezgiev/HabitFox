// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithRedirect,
  getRedirectResult,
  signInAnonymously,
  onAuthStateChanged
 } from "firebase/auth";
import { getFirestore,
  collection, 
  addDoc, 
  query, 
  where, 
  onSnapshot, 
  updateDoc, 
  deleteDoc, 
  doc, 
  QuerySnapshot
 } from "firebase/firestore";
import { Habit } from "../types";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAqnbjtssYf8O5kR2uF0OS0ebn0pt6ULa8",
  authDomain: "foxy-234b2.firebaseapp.com",
  projectId: "foxy-234b2",
  storageBucket: "foxy-234b2.firebasestorage.app",
  messagingSenderId: "689244588337",
  appId: "1:689244588337:web:ae6f2937c981fa94528810",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();
// Добавьте эти функции для работы с привычками
export const habitsAPI = {
  // Добавить привычку
  addHabit: (habit: Omit<Habit, 'id'>) => addDoc(collection(db, 'habits'), habit),

  // Получить привычки пользователя
  getUserHabits: (userId: string, callback: (habits: Habit[]) => void) => {
    const q = query(
      collection(db, 'habits'),
      where('userId', '==', userId)
    );

    return onSnapshot(q, (snapshot) => {
      const habits: Habit[] = [];
     snapshot.forEach((doc) => {
        habits.push({ id: doc.id, ...doc.data() } as Habit);
      });
      callback(habits);
    });
  },

  // Обновить привычку
  updateHabit: (habitId: string, updates: Partial<Habit>) => 
    updateDoc(doc(db, 'habits', habitId), updates),

  // Удалить привычку
  deleteHabit: (habitId: string) => 
    deleteDoc(doc(db, 'habits', habitId))
};