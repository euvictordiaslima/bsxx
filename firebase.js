import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import { getAnalytics, isSupported } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-analytics.js';
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
import { getFirestore, doc, onSnapshot, runTransaction } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';
const firebaseConfig={apiKey:'AIzaSyCX-yyiJNhLhUhHiI4Zj65lOMTuke6jTT4',authDomain:'bsxx-ac151.firebaseapp.com',projectId:'bsxx-ac151',storageBucket:'bsxx-ac151.firebasestorage.app',messagingSenderId:'823755977058',appId:'1:823755977058:web:75ca57faed24692e7efc3b',measurementId:'G-14X1PEQ78W'};
const app=initializeApp(firebaseConfig), auth=getAuth(app), store=getFirestore(app);
// Analytics is optional and only starts after explicit consent.
if(localStorage.getItem('bsx_analytics_consent')==='yes')isSupported().then(ok=>{if(ok)getAnalytics(app)}).catch(()=>{});
const ref=doc(store,'bsx','public');
const empty=()=>({teams:[],players:[],challenges:[],games:[],audit:[]});
window.bsxCloud={user:()=>auth.currentUser,login:(email,password)=>signInWithEmailAndPassword(auth,email,password),logout:()=>signOut(auth),save:(data,revision)=>runTransaction(store,async tx=>{const snap=await tx.get(ref);if((snap.data()?.revision??0)!==revision)throw Error('Dados atualizados por outro administrador. Tente novamente.');tx.set(ref,{...data,revision:revision+1});})};
const ADMIN_UID = 'Xjj2JnLt0CfUtE34DnkGMm7ZrD12';
onAuthStateChanged(auth,user=>window.bsxAccess(user,user?.uid===ADMIN_UID));
onSnapshot(ref,snap=>{const {revision=0,...data}=snap.data()||{};window.bsxReceive({...empty(),...data},revision);},e=>window.bsxError('Firebase: '+e.code));
