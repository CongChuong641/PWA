export const DB_NAME='flashcards-db'; export const STORE='cards'; let db;
export function openDB(){return new Promise((resolve,reject)=>{const req=indexedDB.open(DB_NAME,1);
req.onupgradeneeded=e=>{db=e.target.result; if(!db.objectStoreNames.contains(STORE)){db.createObjectStore(STORE,{keyPath:'id',autoIncrement:true})}};
req.onsuccess=e=>{db=e.target.result; resolve()}; req.onerror=e=>reject(e)});}
export function addCard(front,back){return new Promise((resolve,reject)=>{const tx=db.transaction(STORE,'readwrite');tx.objectStore(STORE).add({front,back,createdAt:Date.now()});tx.oncomplete=()=>resolve();tx.onerror=e=>reject(e)});}
export function getAllCards(){return new Promise((resolve,reject)=>{const tx=db.transaction(STORE,'readonly');const req=tx.objectStore(STORE).getAll(); req.onsuccess=()=>resolve(req.result||[]); req.onerror=e=>reject(e)});}
export function deleteCard(id){return new Promise((resolve,reject)=>{const tx=db.transaction(STORE,'readwrite');tx.objectStore(STORE).delete(id); tx.oncomplete=()=>resolve(); tx.onerror=e=>reject(e)});}
