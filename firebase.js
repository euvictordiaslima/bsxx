import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import { getAnalytics, isSupported } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-analytics.js';
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut, createUserWithEmailAndPassword, sendPasswordResetEmail } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
import { getFirestore, doc, onSnapshot, runTransaction, collection, setDoc, deleteDoc } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';
const firebaseConfig={apiKey:'AIzaSyCX-yyiJNhLhUhHiI4Zj65lOMTuke6jTT4',authDomain:'bsxx-ac151.firebaseapp.com',projectId:'bsxx-ac151',storageBucket:'bsxx-ac151.firebasestorage.app',messagingSenderId:'823755977058',appId:'1:823755977058:web:75ca57faed24692e7efc3b',measurementId:'G-14X1PEQ78W'};
const app=initializeApp(firebaseConfig), auth=getAuth(app), store=getFirestore(app);
auth.languageCode = "pt-BR";
// Analytics is optional and only starts after explicit consent.
if(localStorage.getItem('bsx_analytics_consent')==='yes')isSupported().then(ok=>{if(ok)getAnalytics(app)}).catch(()=>{});
const ref=doc(store,'bsx','public');
const empty=()=>({teams:[],players:[],challenges:[],games:[],audit:[]});
const ADMIN_UID='Xjj2JnLt0CfUtE34DnkGMm7ZrD12';
let base=empty(), revision=0, teams=[], players=[], loaded=new Set();
function publish(){if(loaded.size===3)window.bsxReceive({...base,teams:[...base.teams,...teams],players:[...base.players,...players]},revision);}
window.bsxCloud={user:()=>auth.currentUser,login:(e,p)=>signInWithEmailAndPassword(auth,e,p),register:(e,p)=>createUserWithEmailAndPassword(auth,e,p),reset:e=>sendPasswordResetEmail(auth,e),logout:()=>signOut(auth),team:(id,data)=>runTransaction(store,async tx=>{const r=doc(store,'teams',id),old=await tx.get(r);if(old.exists()||auth.currentUser.uid===ADMIN_UID)tx.set(r,data);else tx.set(doc(store,'teamRequests',id),{team:data,status:'pending'});}),player:(id,data)=>setDoc(doc(store,'players',id),data),removePlayer:id=>deleteDoc(doc(store,'players',id)),save:(data,rev)=>runTransaction(store,async tx=>{const snap=await tx.get(ref);if((snap.data()?.revision??0)!==rev)throw Error('Dados atualizados. Tente novamente.');tx.set(ref,{...data,teams:data.teams.filter(t=>!t.community),players:data.players.filter(p=>!p.community),revision:rev+1});})};
onAuthStateChanged(auth,user=>window.bsxAccess(user,user?.uid===ADMIN_UID));
const fail=e=>window.bsxError('Firebase: '+e.code);
onSnapshot(ref,s=>{const {revision:r=0,...data}=s.data()||{};base={...empty(),...data};revision=r;loaded.add('base');publish()},fail);
for(const kind of ['teams','players'])onSnapshot(collection(store,kind),s=>{const rows=s.docs.map(d=>({...d.data(),id:d.id,community:true}));if(kind==='teams')teams=rows;else players=rows;loaded.add(kind);publish()},fail);
import { query, where, limit, orderBy, updateDoc, serverTimestamp, getDoc } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';
window.cloud5={put:(k,id,d)=>setDoc(doc(store,k,id),d),patch:(k,id,d)=>updateDoc(doc(store,k,id),d),del:(k,id)=>deleteDoc(doc(store,k,id)),join:id=>runTransaction(store,async tx=>{const r=doc(store,'rachao',id),s=await tx.get(r),d=s.data(),u=auth.currentUser.uid;let members=d.members.includes(u)?d.members.filter(x=>x!==u):[...d.members,u];if(members.length>d.capacity)throw Error('Sem vagas');tx.update(r,{members})}),messages:(room,cb)=>onSnapshot(query(collection(store,'chats',room,'messages'),orderBy('at','desc'),limit(40)),s=>cb(s.docs.map(d=>({...d.data(),id:d.id}))),fail),send:(room,text,mediaType="",mediaUrl="")=>runTransaction(store,async tx=>{if(!text&&!mediaUrl)throw Error('Mensagem vazia');const u=auth.currentUser.uid,r=doc(store,'chatLimits',u),s=await tx.get(r);if(s.exists()&&Date.now()-s.data().at.toMillis()<3000)throw Error('Aguarde três segundos');const message=doc(collection(store,'chats',room,'messages'));tx.set(r,{at:serverTimestamp(),messageId:message.id,room});tx.set(message,{sender:u,text,mediaType,mediaUrl,at:serverTimestamp()})}),delMessage:(room,id)=>deleteDoc(doc(store,'chats',room,'messages',id))};
for(const k of ['profiles','videos','radio'])onSnapshot(query(collection(store,k),limit(200)),s=>window.bsxExtra?.(k,s.docs.map(d=>({...d.data(),id:d.id}))),fail);
let stops=[];onAuthStateChanged(auth,u=>{stops.forEach(f=>f());stops=[];let rows={};const listen=(key,q)=>stops.push(onSnapshot(q,s=>{rows[key]=s.docs.map(d=>({...d.data(),id:d.id}));window.bsxExtra?.('rachao',[...new Map(Object.values(rows).flat().map(r=>[r.id,r])).values()])},fail));window.bsxExtra?.('rachao',[]);listen('public',query(collection(store,'rachao'),where('visibility','==','public'),limit(100)));if(u?.uid===ADMIN_UID)listen('admin',query(collection(store,'rachao'),limit(100)));if(u)listen('mine',query(collection(store,'rachao'),where('owner','==',u.uid),limit(100)));});

let reportStop;onAuthStateChanged(auth,u=>{reportStop?.();window.bsxExtra?.("reports",[]);if(u?.uid===ADMIN_UID)reportStop=onSnapshot(query(collection(store,"reports"),limit(100)),s=>window.bsxExtra?.("reports",s.docs.map(d=>({...d.data(),id:d.id}))),fail);});

onSnapshot(doc(store,'settings','appearance'),s=>window.bsxExtra?.('settings',s.exists()?[{...s.data(),id:s.id}]:[]),fail);

window.social66={listen:(kind,cb)=>onSnapshot(query(collection(store,kind),limit(200)),s=>cb(s.docs.map(d=>({...d.data(),id:d.id}))),fail), requests:(cb)=>onSnapshot(auth.currentUser.uid===ADMIN_UID?query(collection(store,'teamRequests'),limit(100)):doc(store,'teamRequests',auth.currentUser.uid),s=>cb(s.docs?s.docs.map(d=>({...d.data(),id:d.id})):s.exists()?[{...s.data(),id:s.id}]:[]),fail),approve:id=>runTransaction(store,async tx=>{const r=doc(store,'teamRequests',id),t=doc(store,'teams',id),s=await tx.get(r),old=await tx.get(t);if(!s.exists()||s.data().status!=='pending'||old.exists())throw Error('Solicitação indisponível');tx.set(t,s.data().team);tx.update(r,{status:'approved'});}),beat:()=>setDoc(doc(store,'presence',auth.currentUser.uid),{at:serverTimestamp()}),leave:id=>deleteDoc(doc(store,'presence',id))};

window.social66.dm=async id=>{const members=[auth.currentUser.uid,id].sort(),room='dm_'+members.join('_'),r=doc(store,'socialRooms',room);await runTransaction(store,async tx=>{const s=await tx.get(r);if(!s.exists())tx.set(r,{members});});return room;};
window.social66.grant=(team,id)=>setDoc(doc(store,'teamChatAccess','team_'+team,'members',id),{enabled:true});
window.social66.revoke=(team,id)=>deleteDoc(doc(store,'teamChatAccess','team_'+team,'members',id));

window.social66.teamAllowed=async room=>(room==='team_'+auth.currentUser.uid&&(await getDoc(doc(store,'teams',auth.currentUser.uid))).exists())||(await getDoc(doc(store,'teamChatAccess',room,'members',auth.currentUser.uid))).exists();
