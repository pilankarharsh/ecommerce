import { initializeApp } from "firebase/app";
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyCRChkLLwnv5KEZZUZsbM5eidALJwg11rY",
  authDomain: "ecommerce-harsh.firebaseapp.com",
  projectId: "ecommerce-harsh",
  storageBucket: "ecommerce-harsh.appspot.com",
  messagingSenderId: "314321565419",
  appId: "1:314321565419:web:d1fad29afda76b655930ae"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
