import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, collection, addDoc, onSnapshot, query, orderBy } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// YOUR FIREBASE CONFIG GOES HERE
const firebaseConfig = {
  apiKey: "AIza...",
  authDomain: "your-app.firebaseapp.com",
  projectId: "your-app-id",
  storageBucket: "your-app.appspot.com",
  messagingSenderId: "...",
  appId: "..."
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const guestbookCol = collection(db, 'messages');

// 1. SAVE to the Cloud
document.getElementById('sendBtn').onclick = async () => {
    const user = document.getElementById('username').value;
    const msg = document.getElementById('message').value;

    if (user && msg) {
        await addDoc(guestbookCol, {
            name: user,
            text: msg,
            createdAt: Date.now()
        });
        document.getElementById('message').value = '';
    }
};

// 2. READ from the Cloud (Real-time sync!)
const q = query(guestbookCol, orderBy('createdAt', 'desc'));
onSnapshot(q, (snapshot) => {
    const display = document.getElementById('guestbook-entries');
    display.innerHTML = '';
    snapshot.forEach(doc => {
        const data = doc.data();
        display.innerHTML += `
            <div class="post">
                <strong>${data.name}</strong>: ${data.text}
            </div>`;
    });
});
