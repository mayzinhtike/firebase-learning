import {initializeApp} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import {getFirestore,collection,addDoc} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAuCxtRRZ86iPWN9wr0C3cWBD9daO4iOpk",
  authDomain: "fir-learning-c9ad3.firebaseapp.com",
  projectId: "fir-learning-c9ad3",
  storageBucket: "fir-learning-c9ad3.firebasestorage.app",
  messagingSenderId: "302255921285",
  appId: "1:302255921285:web:b5bb25f8f51066f0d071ec"
};

const app = initializeApp(firebaseConfig);

const database = getFirestore(app);

const saveBtn = document.getElementById("save-btn");
const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");

saveBtn.addEventListener("click", () => {
    const userData = {
        name: nameInput.value,
        age: parseInt(ageInput.value)
    };

    const usersCollection = collection(database, "users");

    addDoc(usersCollection, userData);

    nameInput.value = "";
    ageInput.value = "";

});