// Small hand-offs stay in this tab. Use a random, tab-held pointer for
// payloads that exceed Web Storage capacity. Expired rows are swept on use.
async function transaction(fn) {
 const db=await new Promise((resolve,reject)=>{
  const r=indexedDB.open('bdmt-transfer-91',1);
  r.onupgradeneeded=()=>r.result.createObjectStore('items').createIndex('expires','expires');
  r.onsuccess=()=>resolve(r.result);
  r.onerror=()=>reject(r.error);
 });
 try {
  return await new Promise((resolve,reject)=>{
   const tx=db.transaction('items','readwrite');
   tx.onabort=()=>reject(tx.error);
   const store=tx.objectStore('items');
   const expired=store.index('expires').openCursor(IDBKeyRange.upperBound(Date.now()));
   expired.onsuccess=()=>{const cursor=expired.result;if(cursor){cursor.delete();cursor.continue();}};
   const result=fn(store);
   tx.oncomplete=()=>resolve(result.result);
  });
 } finally {db.close();}
}
export async function readBridge(key) {
 const item=sessionStorage.getItem(key);
 if(!item?.startsWith('@'))return item;
 const row=await transaction(store=>store.get(item));
 if(!row||row.expires<=Date.now())throw Error('一時データの期限が切れました。元の画面から再度操作してください');
 return row.json;
}
export async function clearBridge(key) {
 const item=sessionStorage.getItem(key);
 sessionStorage.removeItem(key);
 if(item?.startsWith('@'))await transaction(store=>store.delete(item));
}
export async function writeBridge(key,json) {
 const old=sessionStorage.getItem(key);
 try {
  if(json.length>1000000)throw Error('large');
  sessionStorage.setItem(key,json);
 } catch {
  const pointer='@'+crypto.randomUUID();
  await transaction(store=>store.put({json,expires:Date.now()+86400000},pointer));
  try{sessionStorage.setItem(key,pointer);}
  catch(error){await transaction(store=>store.delete(pointer));throw error;}
 }
 if(old?.startsWith('@'))await transaction(store=>store.delete(old));
}
