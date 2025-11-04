// Firebase (Firestore) integration for Contact form
// Fill in your Firebase config below (project-specific). Get this from Firebase console → Project settings.

import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.3/firebase-app.js';
import { getFirestore, collection, addDoc, serverTimestamp } from 'https://www.gstatic.com/firebasejs/10.12.3/firebase-firestore.js';

const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
};

let db = null;
try {
    const app = initializeApp(firebaseConfig);
    db = getFirestore(app);
} catch (e) {
    console.warn('Firebase init skipped or failed. Fill in config in js/firebase.js');
}

function setError(input, message) {
    const row = input.closest('.form-row');
    const err = row ? row.querySelector('.error') : null;
    if (err) err.textContent = message || '';
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
}

function validateEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contact-form');
    if (!form) return;
    const nameEl = document.getElementById('contactName');
    const emailEl = document.getElementById('contactEmail');
    const msgEl = document.getElementById('contactMessage');
    const submitBtn = document.getElementById('contactSubmit');
    const statusEl = document.getElementById('contactStatus');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        // simple client-side validation
        let ok = true;
        if (!nameEl.value.trim()) { ok = false; setError(nameEl, 'Please enter your name'); } else setError(nameEl, '');
        if (!validateEmail(emailEl.value)) { ok = false; setError(emailEl, 'Enter a valid email'); } else setError(emailEl, '');
        if (!msgEl.value.trim()) { ok = false; setError(msgEl, 'Please enter your message'); } else setError(msgEl, '');
        if (!ok) return;

        if (!db) {
            statusEl.textContent = 'Config needed: open js/firebase.js and add your Firebase keys.';
            return;
        }

        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
        statusEl.textContent = '';

        try {
            await addDoc(collection(db, 'messages'), {
                name: nameEl.value.trim(),
                email: emailEl.value.trim(),
                message: msgEl.value.trim(),
                createdAt: serverTimestamp(),
                source: 'kv-creations-site'
            });
            form.reset();
            submitBtn.textContent = 'Sent ✓';
            setTimeout(() => { submitBtn.textContent = 'Send Message'; submitBtn.disabled = false; }, 1200);
            statusEl.textContent = 'Thanks! Your message has been received.';
        } catch (err) {
            console.error(err);
            submitBtn.disabled = false;
            submitBtn.textContent = 'Send Message';
            statusEl.textContent = 'Something went wrong. Please try again later.';
        }
    });
});


