import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import { getAnalytics, isSupported } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-analytics.js';
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut, createUserWithEmailAndPassword, sendPasswordResetEmail } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
import { getFirestore, doc, onSnapshot, runTransaction, collection, setDoc, deleteDoc } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';
const firebaseConfig={apiKey:'AIzaSyCX-yyiJNhLhUhHiI4Zj65lOMTuke6jTT4',authDomain:'bsxx-ac151.firebaseapp.com',projectId:'bsxx-ac151',storageBucket:'bsxx-ac151.firebasestorage.app',messagingSenderId:'823755977058',appId:'1:823755977058:web:75ca57faed24692e7efc3b',measurementId:'G-14X1PEQ78W'};
const app=initializeApp(firebaseConfig), auth=getAuth(app), store=getFirestore(app);
// Analytics is optional and only starts after explicit consent.
if(localStorage.getItem('bsx_analytics_consent')==='yes')isSupported().then(ok=>{if(ok)getAnalytics(app)}).catch(()=>{});
const ref=doc(store,'bsx','public');
const empty=()=>({teams:[],players:[],challenges:[],games:[],audit:[]});
const ADMIN_UID='Xjj2JnLt0CfUtE34DnkGMm7ZrD12';
let base=empty(), revision=0, teams=[], players=[], loaded=new Set();
function publish(){if(loaded.size===3)window.bsxReceive({...base,teams:[...base.teams,...teams],players:[...base.players,...players]},revision);}
window.bsxCloud={user:()=>auth.currentUser,login:(e,p)=>signInWithEmailAndPassword(auth,e,p),register:(e,p)=>createUserWithEmailAndPassword(auth,e,p),reset:e=>sendPasswordResetEmail(auth,e),logout:()=>signOut(auth),team:(id,data)=>setDoc(doc(store,'teams',id),data),player:(id,data)=>setDoc(doc(store,'players',id),data),removePlayer:id=>deleteDoc(doc(store,'players',id)),save:(data,rev)=>runTransaction(store,async tx=>{const snap=await tx.get(ref);if((snap.data()?.revision??0)!==rev)throw Error('Dados atualizados. Tente novamente.');tx.set(ref,{...data,teams:data.teams.filter(t=>!t.community),players:data.players.filter(p=>!p.community),revision:rev+1});})};
onAuthStateChanged(auth,user=>window.bsxAccess(user,user?.uid===ADMIN_UID));
const fail=e=>window.bsxError('Firebase: '+e.code);
onSnapshot(ref,s=>{const {revision:r=0,...data}=s.data()||{};base={...empty(),...data};revision=r;loaded.add('base');publish()},fail);
for(const kind of ['teams','players'])onSnapshot(collection(store,kind),s=>{const rows=s.docs.map(d=>({...d.data(),id:d.id,community:true}));if(kind==='teams')teams=rows;else players=rows;loaded.add(kind);publish()},fail);
