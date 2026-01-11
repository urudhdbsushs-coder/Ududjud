
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCcp1xAc90G8DWQdMf8n6Rj0Fl3ctRMqVo",
  authDomain: "tournamentff-23f33.firebaseapp.com",
  projectId: "tournamentff-23f33",
  storageBucket: "tournamentff-23f33.firebasestorage.app",
  messagingSenderId: "169997974000",
  appId: "1:169997974000:web:7ceb44da83689e3f3e0535"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
