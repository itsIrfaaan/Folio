// Firebase: auth (guest + Google) and Firestore storage for resumes.
// Path: users/{uid}/resumes/{resumeId}  ->  { label, data, updated }
import { FIREBASE_CONFIG } from './config.js';
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import { getAuth, signInAnonymously, onAuthStateChanged, GoogleAuthProvider, linkWithPopup,
         signInWithPopup, signInWithCredential, signOut } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import { getFirestore, collection, doc, getDocs, getDoc, setDoc, deleteDoc, query, orderBy }
  from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';

const app = initializeApp(FIREBASE_CONFIG);
const auth = getAuth(app);
const db = getFirestore(app);

// Resolves with the signed-in user. Visitors become a guest automatically.
export const ready = new Promise((resolve, reject) => {
  const stop = onAuthStateChanged(auth, u => {
    if (u) { stop(); resolve(u); }
    else signInAnonymously(auth).catch(reject);
  });
});

const col = () => collection(db, 'users', auth.currentUser.uid, 'resumes');

export const userInfo = () => auth.currentUser && { anon: auth.currentUser.isAnonymous, email: auth.currentUser.email };
export const newId = () => doc(col()).id;

export async function list() {
  const snap = await getDocs(query(col(), orderBy('updated', 'desc')));
  return snap.docs.map(d => ({ id: d.id, label: d.data().label }));
}
export async function load(id) {
  const s = await getDoc(doc(col(), id));
  return s.exists() ? s.data().data : null;
}
export async function save(id, data) {
  const label = data.label || data.name || 'Untitled resume';
  await setDoc(doc(col(), id), { label, data: JSON.parse(JSON.stringify(data)), updated: Date.now() });
  return label;
}
export const remove = id => deleteDoc(doc(col(), id));

export async function google() {
  const p = new GoogleAuthProvider();
  try {
    if (auth.currentUser?.isAnonymous) await linkWithPopup(auth.currentUser, p); // keeps guest resumes
    else await signInWithPopup(auth, p);
  } catch (e) {
    if (e.code === 'auth/credential-already-in-use') await signInWithCredential(auth, GoogleAuthProvider.credentialFromError(e));
    else throw e;
  }
}
export async function logout() { await signOut(auth); await signInAnonymously(auth); }
