import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
    getAuth,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    setPersistence,
    inMemoryPersistence
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
    getDatabase,
    ref,
    set,
    onValue
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";


// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDEEHTzAgQs0_yAVB8fbdsc6USXkxz_420",
  authDomain: "myrelay1-86c1c.firebaseapp.com",
  databaseURL: "https://myrelay1-86c1c-default-rtdb.firebaseio.com",
  projectId: "myrelay1-86c1c",
  storageBucket: "myrelay1-86c1c.firebasestorage.app",
  messagingSenderId: "707800052634",
  appId: "1:707800052634:web:d6c47244ac2757cec0c023"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const database = getDatabase(app);

// Do not persist authentication after page reload
const authReady = setPersistence(auth, inMemoryPersistence);



export {
    app,
    auth,
    database,
    authReady,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    ref,
    set,
    onValue
};
