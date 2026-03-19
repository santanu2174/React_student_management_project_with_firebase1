import firebase from 'firebase/compat/app';
import 'firebase/compat/database';


const firebaseConfig = {
  apiKey: "AIzaSyCziVsnTP4VYy0vzU5-ulZSvC1Z2PRUogg",
  authDomain: "react-student-5f1d2.firebaseapp.com",
  projectId: "react-student-5f1d2",
  storageBucket: "react-student-5f1d2.firebasestorage.app",
  messagingSenderId: "823869947572",
  appId: "1:823869947572:web:180e0044d58d050e91e1e1",
  measurementId: "G-VV755E6P9Q"
};

const firebaseDB = firebase.initializeApp(firebaseConfig);

export default firebaseDB.database().ref();