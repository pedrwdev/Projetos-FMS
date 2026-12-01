
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyBopxiFPU6mffHK8zKDreSuEbztLqzsNGM",
    authDomain: "fmsproject-be4d9.firebaseapp.com",
    projectId: "fmsproject-be4d9",
    storageBucket: "fmsproject-be4d9.firebasestorage.app",
    messagingSenderId: "718542193198",
    appId: "1:718542193198:web:cc67772292ad989f0cd5bf",
    measurementId: "G-TM21V866KJ"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
