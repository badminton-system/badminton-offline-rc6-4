const CACHE='bdmt-rc64-isolated-39392af24f4bd578';
const FILES=['./','./index.html','./style.css','./app.js','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png','./build.json','./licenses.txt','./fonts/NotoSansJP-Regular.ttf','./fonts/OFL.txt','./fonts/SOURCE.txt','./score-sheets/singles.pdf','./score-sheets/doubles.pdf'];
const MANUAL=["./manual/distribution.html","./manual/full.pdf","./manual/images/rc696-draw-preview.jpg","./manual/images/rc696-draw-save.jpg","./manual/images/rc696-edited-controls.jpg","./manual/images/rc696-results-preview.jpg","./manual/images/rc696-timetable-preview.jpg","./manual/index.html","./manual/league-reflow.html","./manual/manual.css","./manual/quick.html","./manual/quick.pdf","./manual/samples/fixed-timetable.xlsx","./manual/samples/singles-bracket-draw.xlsx","./manual/samples/singles-league-draw.xlsx","./manual/samples/singles-league-results.xlsx","./manual/screens/android-fixed-settings.webp","./manual/screens/android-pdf-compound-preview.webp","./manual/screens/android-priority-code.webp","./manual/screens/android-ruling-protected.webp","./manual/screens/archived.webp","./manual/screens/chromium-all-boards.webp","./manual/screens/chromium-attendance.webp","./manual/screens/chromium-backup.webp","./manual/screens/chromium-bracket-slot-picker.webp","./manual/screens/chromium-bracket.webp","./manual/screens/chromium-calendar.webp","./manual/screens/chromium-community-backup.webp","./manual/screens/chromium-comparison-conflict.webp","./manual/screens/chromium-decision-reason.webp","./manual/screens/chromium-diagnostics.webp","./manual/screens/chromium-draft-compare.webp","./manual/screens/chromium-draw.webp","./manual/screens/chromium-eligibility-excel-preview.webp","./manual/screens/chromium-eligibility-pair-saved.webp","./manual/screens/chromium-eligibility-settings.webp","./manual/screens/chromium-example-league-bracket-promotion.webp","./manual/screens/chromium-example-league-finals-promotion.webp","./manual/screens/chromium-exchange-controls.webp","./manual/screens/chromium-final-slots.webp","./manual/screens/chromium-finals-editor.webp","./manual/screens/chromium-guide-days.webp","./manual/screens/chromium-history.webp","./manual/screens/chromium-home.webp","./manual/screens/chromium-individual-score.webp","./manual/screens/chromium-manual.webp","./manual/screens/chromium-mapping-preview.webp","./manual/screens/chromium-master-advanced.webp","./manual/screens/chromium-master.webp","./manual/screens/chromium-migration.webp","./manual/screens/chromium-pdf-options.webp","./manual/screens/chromium-placement-loser-slots.webp","./manual/screens/chromium-practice.webp","./manual/screens/chromium-ranking.webp","./manual/screens/chromium-referee.webp","./manual/screens/chromium-registration.webp","./manual/screens/chromium-report-exports.webp","./manual/screens/chromium-report-score-sheets.webp","./manual/screens/chromium-rules.webp","./manual/screens/chromium-tab-recovery.webp","./manual/screens/chromium-team-order.webp","./manual/screens/chromium-team-score.webp","./manual/screens/chromium-update.webp","./manual/screens/chromium-xlsx-resubmit-preview.webp","./manual/screens/desktop-schedule-settings.webp","./manual/screens/manual-certificate.webp","./manual/screens/manual-encrypted-backup.webp","./manual/screens/manual-entry-after-draw.webp","./manual/screens/manual-lock-draw.webp","./manual/screens/manual-schedule-import.webp","./manual/screens/manual-team-match-cancel.webp","./manual/screens/manual-team-rubber-cancel.webp","./manual/screens/withdrawal.webp","./manual/search.js","./manual/start.html","./manual/start.pdf","./manual/update.html","./manual/whitespace-fit.html"];
const INTEGRITY={"./app.js":"43162b25e3fee4ff21946d55ea288268f547b60974b8e4814174f3a642e2a251","./style.css":"9be9d1f6da0c265082d04a664bac1eefb1ca9bca63168d46f990bccc68253f5a","./index.html":"62717ff3033450b62fbe5cf7a169c3904e7d2d76e2954cb84d6c027ef61beb2f","./manifest.webmanifest":"03a63074858f43981d5ecdf46259e8675b589607c0e9746d775affddb7204c05","./icon.svg":"ae11699cf2ae39dc23ef4ce0a67b2aacdf8a211ec5bf9999127ec82bfbce9c9a","./icon-192.png":"3923c9ea9717121318f3903daf91ae6546ed3e45d801f763084c315f343455c9","./icon-512.png":"138002aee459a9a67e7b9563e96c91bf38128f668c6962eeeeb62d8c2ae2e04b","./licenses.txt":"d4741befed13c56d42a1d69827e57661b4b59a24fff9601a3808254183bc954f","./fonts/NotoSansJP-Regular.ttf":"45cd530d8064e752de41de61ab4195220b52036a7daf9bd3f0d0c8af888a3bd9","./fonts/OFL.txt":"1c05c68c34f9708415aada51f17e1b0092d2cea709bf4a94cd38114f9e73d7d9","./fonts/SOURCE.txt":"cdd442bcf89747bc07dbbea7dacfec3efb9e1571cbedd8e3b70306080441812e","./score-sheets/singles.pdf":"80774dc6c30646951f2d8fa62f4d15c4b03fbffea13ef6bbe806dcc15559b504","./score-sheets/doubles.pdf":"a0310373911759de2753355f3c045544bda50cbf5b27b3a4876641f538a86353","./manual/full.pdf":"01696180d0bed5b27a8a3de2fbb1f307647d6bd8e624262f2429ae9b50ce2577","./manual/index.html":"576cc2e735b2d725761da71b9b61d8a4ef6af5bd3033a48371ed08ee854cf6cb","./manual/manual.css":"ddf9f0fc2694af5e2ceacc5288cd0e2c62b975cefb6615312d271e0615f55f7f","./manual/quick.html":"413b7703c6ca87903d8be34ba42618aabd7df10478e933ed01adb5335091ca56","./manual/quick.pdf":"062cf9713e4411d59aa9eed013805d96bee7b03cb16b5089825e6645f2641dc7","./manual/screens/android-fixed-settings.webp":"c046941e5a0e118bc0e5d286e10394c5d12676922d24b64f7f38a5799d2a7268","./manual/screens/android-pdf-compound-preview.webp":"c6add27895e46af808157cd731be2ffa81c025d18787a5b254631c7640a8e734","./manual/screens/android-priority-code.webp":"98ae00cb5ea6c201fc537271cb9a9a6322f610a48ac356d8833cd6745f3f67ec","./manual/screens/android-ruling-protected.webp":"288d1169eec06b1ba1fb540c098e90c718e1967e17df335f08e25ba31e4b7a3e","./manual/screens/archived.webp":"80d3fde4de9f675196c874a113771207ba6a8c9c923fee8c7b9ff3b622d79dc2","./manual/screens/chromium-all-boards.webp":"f2f961a5589ebeac7771c5136013b6b9096990aefbbd50502674ce7d3566b5ad","./manual/screens/chromium-attendance.webp":"27ce60cb8984a7cd5b75f9c0b6fe92a17a6d8978315e60f117ddd2b244016c36","./manual/screens/chromium-backup.webp":"48d9f6c9afaae4183d86e8649bbf6f3f50e811cb8b7c91818874eab5f57ecb7d","./manual/screens/chromium-bracket-slot-picker.webp":"586c054e2e8c66b898cb6330e56202d67b34328dea4868b07668f7bc989ec4b4","./manual/screens/chromium-bracket.webp":"369434a85dd1ffcab4c5eeee9e65da64b9458cf48c68f13344ee31b8e835d86c","./manual/screens/chromium-calendar.webp":"19195cbf9cc5eac4a05c0cf2e26d9780970b815fcc662a253e4fa8c58b5a65e4","./manual/screens/chromium-community-backup.webp":"006416e1b5dbbd0ccf7729017720b394dcc9725b4f3d3c7a8999c7863ee66be4","./manual/screens/chromium-comparison-conflict.webp":"a4065dec6964a26eb6d0486af0305401d3a4b66d30c7a50ad3fe8f9bfce1678f","./manual/screens/chromium-decision-reason.webp":"72cbfadc672429e82048b684159afef75fdee9c89d8fdf7b746c0460e98eff40","./manual/screens/chromium-diagnostics.webp":"24b3fcbf9b54f277178cf99931f10988da4db8e4c18829c5cfda3262599d374b","./manual/screens/chromium-draft-compare.webp":"763521575c8e8db7dcff4b1f2c7562d2773b9479f51f6b251ae6ddb8353883f3","./manual/screens/chromium-draw.webp":"1a4e9cbe5659c58b5b24bf489ccb478cbcda44984c26e455599eb0419595f83b","./manual/screens/chromium-eligibility-excel-preview.webp":"18eac338c2068e6cda61cda79bd704856e85fe65b23a067db6c3471bab85c87b","./manual/screens/chromium-eligibility-pair-saved.webp":"eb70d3437330c55ae272a7da89903f6be886ea5ad8f9a23878b982b759aad3cb","./manual/screens/chromium-eligibility-settings.webp":"e505162a6380f6f57f919b5bc45a7bab05162d6ca48f39bf5d03459a16764eb6","./manual/screens/chromium-example-league-bracket-promotion.webp":"3ef79ca5f27c7ab36c06ac1b77f3768f2105bbc952228e7e10499dc3aebde1b5","./manual/screens/chromium-example-league-finals-promotion.webp":"f8c48c71a2c18bb8712e9d03723b4aae69fea4423e439e9217e269d4974f9805","./manual/screens/chromium-exchange-controls.webp":"0723d117a4602ac0a4f8455e48fe6dc976ac2cc284bed606553db3cb9d93129e","./manual/screens/chromium-final-slots.webp":"b990551f8e7756eef49b6d5d40b167a86d45375b8a059591eec41085a4f7debf","./manual/screens/chromium-finals-editor.webp":"df6f1bd55c8adfc19db9aab43e4cf44527b6d71c235013d9705a0e3c9480b421","./manual/screens/chromium-guide-days.webp":"e4cf17aed2dcc70f2cb45ff62f7a9257a7ac282016a6311a16593a77eb1f9bc9","./manual/screens/chromium-history.webp":"eb85340c9223b62e8f7af2fb7855c47a82b53c84a5f1ae882e999ac1a0fcfe78","./manual/screens/chromium-home.webp":"eb6afc50bb5a72dd5e3d18e38b4d6cdea1751a02e141af3107b1ae440745edec","./manual/screens/chromium-individual-score.webp":"3bc432bb5c23c3d35f195f5413d3d5c66a6e72a1e81e2b57825d772b570fe165","./manual/screens/chromium-manual.webp":"fa38ba7a96f6816b468869eac362519a7aaf1225d07894cf19a33635853bbaba","./manual/screens/chromium-mapping-preview.webp":"a518895a30a4212b31ea15aca5a20be32a473ad5fa2faddb9f839f15d63b1538","./manual/screens/chromium-master-advanced.webp":"17b271b7bace4ed6d498b2491498bbc31a6956633b70af35eb468a1ba18068a6","./manual/screens/chromium-master.webp":"ee719570beba1ac22537b5a6a9fe38aaf4ca3491e57d8b455670518c11f253d1","./manual/screens/chromium-migration.webp":"2d760e2aedd393faf06e9a82b932c4ed21b827571dfa4abc02dfb492cf6858f1","./manual/screens/chromium-pdf-options.webp":"571d31cde706234eb4ee280d0c0b9805b5b0871bba9dab3ffd8ea098c10d9ef9","./manual/screens/chromium-placement-loser-slots.webp":"2caf77e6c838d2fee16121d27bc24249641b1982fdf022263a8219e30ff329b4","./manual/screens/chromium-practice.webp":"c9fa291f40f3018b0845b8c5902a2c0dbe3fd2dac3a684eec108d0a9f1303d51","./manual/screens/chromium-ranking.webp":"ec42a72f0783ddd850781e9e2280de0ad5271e3227a95ea0c6160adfd1a134a2","./manual/screens/chromium-referee.webp":"48497139c75cb754cdcf3d00088dd646d586b43cc4ccd9aa19ada678c801b673","./manual/screens/chromium-registration.webp":"ac4e4436a44d30550304f1fb532ee4a651f88f5e9d6a63dce952aaf247d0b1cc","./manual/screens/chromium-report-exports.webp":"2ccdc3e5864350500df77e7e7f7d7a6f5bfebcb5421b063bc5a5e44ade7acdf9","./manual/screens/chromium-report-score-sheets.webp":"ca804b9885671f3ab052d7c7cfc5d1752992af04a9cb83a1b932c2e2789771f8","./manual/screens/chromium-rules.webp":"d27bf1ff2c6a73c8f9978aa3f4df346c08c030e79bf8d6df3326664db8a8949c","./manual/screens/chromium-tab-recovery.webp":"98a1081b2e68c36699141e920dddffb113459bbc62440538dbf9a4e98d3cf148","./manual/screens/chromium-team-order.webp":"19ae5cdd971a63f48c2109fa08c035121f54821453fc995126985e9ab2c27b83","./manual/screens/chromium-team-score.webp":"27fade80b3967e511d5fc53dadc29de56b2860aecabf10d4ec79b3e0d3383f93","./manual/screens/chromium-update.webp":"27f9737ea463f5b7cf6950a8ea05ad58d6d402e9105be178e66a1f03d6589d68","./manual/screens/chromium-xlsx-resubmit-preview.webp":"c7215014a12f540b3fb1ddf35890a0fdcd795325c8233544b1e395323ea266ed","./manual/screens/desktop-schedule-settings.webp":"689437e046f2447d2704ef6136646c24cea821f448afc79e3008e3eabc9b670d","./manual/screens/manual-certificate.webp":"03f7b7c7b584d6f02d2c1e53b42e65fa4243c835da84b2ff18a56f41c6dc43da","./manual/screens/manual-encrypted-backup.webp":"50c605b2c1f325ef5992087c16021743c399dc5d2a933cd913c075caa74535f2","./manual/screens/manual-entry-after-draw.webp":"f0c47b6db24e8b58b68918177c4ec8a2380e13578a26b168e6388658f100f101","./manual/screens/manual-lock-draw.webp":"6a952a063ca657e188bd8e26e2c795501dfd73db9f50f0d1e4d8ee12161b496e","./manual/screens/manual-schedule-import.webp":"2f0418eda9e0df4150bf4daebd8f3075dc679d0486bf495207432b73147ba921","./manual/screens/manual-team-match-cancel.webp":"707349fd036461657dc0142ca00577abe035292bb6c5d86252dcfd7941379e53","./manual/screens/manual-team-rubber-cancel.webp":"e928ee25583b8b8b25e2cdd35a100254a31b54e155facb1f183b5927e1f12a78","./manual/screens/withdrawal.webp":"f4951032bac698f7c9229647379b753790db13a91e8d877c532b77cb72550a75","./manual/search.js":"3bc6e4edaca6344391d7f939383e3b0bc73cd8e907e22cc88b1126bf2353394c","./manual/start.html":"0e5a140b371806d9b64e0aa9c7fd7a7530fcbde451fe0a89f6a4599cae34d56a","./manual/start.pdf":"c9b344a66554a5722538e01e6b2b28919d0c21935e93b4dda03c8638d20923f1","./build.json":"90d95eec0ad21dcb8b6661331b1d8dcb923deaf9a0a6c94e81559885593fa6da","./":"62717ff3033450b62fbe5cf7a169c3904e7d2d76e2954cb84d6c027ef61beb2f","./manual/distribution.html":"f81c9aac1f510f77f85455b86759779d34b6fdb93e0b408968d34b9420e14934","./manual/images/rc696-draw-preview.jpg":"dca0bcef5d80fee54e22b034199eb29636624cd5bb64759d82fdb246410a3418","./manual/images/rc696-draw-save.jpg":"67f695ac5b4f7a729ddf0655142d29d92c91c10f8fc6312538cd365dc4864a99","./manual/images/rc696-edited-controls.jpg":"7ac924872dbdea79715fe171bcf4858e69de19acccbba267d1ec53db7ddab90e","./manual/images/rc696-results-preview.jpg":"c46341c74f07da145ecbe051ad69bc72ac9030a2b7045aa3056334b9cab875e1","./manual/images/rc696-timetable-preview.jpg":"434bb463a8a6c76e8b086f9509ac5dc900146720439dbe30b411ecc8d48393ca","./manual/samples/fixed-timetable.xlsx":"2cb44afa51562687f4e168cfd52dba9f1f156bb0e1f19abb759eba7cd02e2474","./manual/samples/singles-bracket-draw.xlsx":"323c8093cc5ef8955bc9500c737ae0b4c3e6eca3feb0fa4b7d3548c6f54bed31","./manual/samples/singles-league-draw.xlsx":"9a130614464200779a6edd1c04f5797f8b27f18f57435f1fffd72c6e8194d70d","./manual/samples/singles-league-results.xlsx":"7918b180276063abbe5933606a2bab59456dca80c63446f901129c000b0aaa7f","./manual/update.html":"07708cacb3407975b50e6932e3918f6fe2e426b6fbdd85f22797480dd556dc67","./manual/league-reflow.html":"77105a4e6e746e4f105be008d71eff71414ec48e2b038a0d2e504e9862c2eed2","./manual/whitespace-fit.html":"9e7c60d88f8986bf7cc648841a71b96e03447eaedb3a93f4ae92fdbae8b196de"};
const ASSETS=[...FILES,...MANUAL];
async function verified(response,expected){if(!response||!response.ok)throw Error('配布資産の取得に失敗');const bytes=await response.clone().arrayBuffer();const actual=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');if(actual!==expected)throw Error('配布資産のSHA-256不一致');return response;}
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);if(!Object.keys(INTEGRITY).length){await c.addAll(ASSETS);return;}const fetched=await Promise.all(ASSETS.map(async f=>[f,await verified(await fetch(f,{cache:'reload'}),INTEGRITY[f])]));for(const [f,response]of fetched)await c.put(f,response);
 // A verified update remains waiting until explicitly requested, or every old client closes.
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{const keys=await caches.keys();const old=keys.filter(k=>k.startsWith('bdmt-rc64-isolated-'));await Promise.all(old.filter(k=>k!==CACHE).slice(0,-1).map(k=>caches.delete(k)));await self.clients.claim();})()));
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url);
 if(e.request.method!=='GET'||url.origin!==self.location.origin)return;
 // Only the explicit metadata probe bypasses the release cache. It never supplies executable assets.
 if(url.href===new URL('./build.json?bdmt-update=1',self.registration.scope).href){
  e.respondWith(fetch(e.request,{cache:'no-store'}).catch(()=>new Response('公開情報を取得できません',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store'}})));return;
 }
 if(!Object.keys(INTEGRITY).length){
  e.respondWith(caches.open(CACHE).then(async cache=>await cache.match(e.request)||fetch(e.request)));
  return;
 }
 const key=ASSETS.find(file=>new URL(file,self.registration.scope).href===url.origin+url.pathname);
 if(!key)return;
 e.respondWith(serveAsset(e.request,key));
});

async function serveAsset(request,key){
 let cache;
 try{
  cache=await caches.open(CACHE);
  const candidate=await cache.match(key);
  if(candidate)return await verified(candidate,INTEGRITY[key]);
 }catch(error){
  console.warn('BDMT cache read failed',key,String(error));
 }
 try{
  // Do not reuse a failed or stale browser HTTP-cache entry after reconnecting.
  const response=await verified(await fetch(request,{cache:'no-store'}),INTEGRITY[key]);
  try{
   cache??=await caches.open(CACHE);
   await cache.put(key,response.clone());
  }catch(error){
   // A temporary cache-storage failure must not discard verified online bytes.
   console.warn('BDMT cache write failed',key,String(error));
  }
  return response;
 }catch(error){
  console.warn('BDMT asset recovery failed',key,String(error));
  return new Response('オフライン資産が不足または破損しています。大会データを消去せず、通信を戻して同じURLを再読込してください。',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store'}});
 }
}
// Report only verified installed metadata. Do not activate an update merely on receipt of ACTIVATE.
async function installedInfo(){
 const cache=await caches.open(CACHE);
 const response=await verified(await cache.match('./build.json'),INTEGRITY['./build.json']);
 const build=await response.json();
 if(!/^1\.0\.0-rc\.\d+(?:\.\d+)*$/.test(build.version)||!(/^[a-f0-9]{16}$/).test(build.assets)||!CACHE.endsWith(build.assets))throw Error('更新情報が不正です');
 return build;
}
self.addEventListener('message',e=>{
 const port=e.ports[0];
 if(!port)return;
 if(e.data==='UPDATE_INFO'){
  e.waitUntil((async()=>{try{port.postMessage({ok:true,build:await installedInfo()});}catch(error){port.postMessage({ok:false,error:String(error)});}})());return;
 }
 if(e.data?.type==='ACTIVATE_VERIFIED'){
  e.waitUntil((async()=>{
   try{
    const build=await installedInfo();
    if(build.assets!==e.data.assets)throw Error('更新対象が変更されました。再確認してください');
    const cache=await caches.open(CACHE);
    await Promise.all(ASSETS.map(async key=>verified(await cache.match(key),INTEGRITY[key])));
    const clients=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    const related=clients.filter(c=>c.url.startsWith(self.registration.scope));
    if(related.length!==1||related[0].id!==e.source?.id)throw Error('同じアプリの別画面を閉じてから更新してください');
    // All bytes have been verified. The requesting page explicitly reloads after controllerchange.
    await self.skipWaiting();
    port.postMessage({ok:true,build});
   }catch(error){port.postMessage({ok:false,error:String(error)});}
  })());return;
 }
 if(e.data!=='OFFLINE_STATUS')return;
 e.waitUntil((async()=>{
    let complete=false;
    try{
      const cache=await caches.open(CACHE);
      await Promise.all(ASSETS.map(async key=>verified(await cache.match(key),INTEGRITY[key])));
      complete=true;
    }catch{}
    port.postMessage({complete});
  })());
});
