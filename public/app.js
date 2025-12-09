// --------------------------
// Firebase Initialization
// --------------------------
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";

import {
  getFirestore,
  doc,
  setDoc,
  getDoc,
  updateDoc,
  arrayUnion
} from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_BUCKET",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// --------------------------
// Auth Elements
// --------------------------
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

document.getElementById("signup-btn").onclick = () => {
  createUserWithEmailAndPassword(auth, emailInput.value, passwordInput.value)
    .then(() => alert("Account created! Logged in."))
    .catch(err => alert(err.message));
};

document.getElementById("signin-btn").onclick = () => {
  signInWithEmailAndPassword(auth, emailInput.value, passwordInput.value)
    .then(() => alert("Logged in!"))
    .catch(err => alert(err.message));
};

document.getElementById("google-btn").onclick = () => {
  const provider = new GoogleAuthProvider();
  signInWithPopup(auth, provider)
    .then(() => alert("Logged in with Google!"))
    .catch(err => alert(err.message));
};

// --------------------------
// Auth State Listener
// --------------------------
onAuthStateChanged(auth, (user) => {
  if (user) {
    console.log("Logged in:", user.email);
    document.getElementById("auth-section").style.display = "none";
    document.getElementById("activity-section").style.display = "block";
  } else {
    console.log("Logged out");
    document.getElementById("auth-section").style.display = "block";
    document.getElementById("activity-section").style.display = "none";
  }
});

// --------------------------
// Add Activity
// --------------------------
document.getElementById("add-activity").onclick = async () => {
  const user = auth.currentUser;
  if (!user) return alert("You must be logged in!");

  const date = document.getElementById("date-picker").value;
  const title = document.getElementById("activity-title").value;
  const mins = Number(document.getElementById("activity-min").value);
  const category = document.getElementById("activity-category").value;

  if (!date || !title || !mins) {
    alert("Fill all fields!");
    return;
  }

  const ref = doc(db, "users", user.uid, "days", date);

  await setDoc(ref, {
    activities: arrayUnion({
      title,
      minutes: mins,
      category,
      timestamp: Date.now()
    })
  }, { merge: true });

  alert("Activity saved!");
};

// --------------------------
// Analyse Button
// --------------------------
document.getElementById("analyse-btn").onclick = () => {
  window.location.href = "dashboard/index.html";
};
