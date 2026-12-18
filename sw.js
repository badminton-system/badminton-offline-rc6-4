const CACHE='bdmt-rc64-isolated-5858ba884b3570a3';
const FILES=['./bridge.js','./online.html','./online.js','./online.css','./watch.html','./watch.js','./watch.css','./','./index.html','./style.css','./app.js','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png','./build.json','./licenses.txt','./fonts/NotoSansJP-Regular.ttf','./fonts/OFL.txt','./fonts/SOURCE.txt','./score-sheets/singles.pdf','./score-sheets/doubles.pdf'];
const MANUAL=["./manual/competition.html","./manual/distribution.html","./manual/full.pdf","./manual/images/rc696-draw-preview.jpg","./manual/images/rc696-draw-save.jpg","./manual/images/rc696-edited-controls.jpg","./manual/images/rc696-results-preview.jpg","./manual/images/rc696-timetable-preview.jpg","./manual/index.html","./manual/league-reflow.html","./manual/manual.css","./manual/online.html","./manual/persistence-recovery.html","./manual/quick.html","./manual/quick.pdf","./manual/report-quality.html","./manual/samples/fixed-timetable.xlsx","./manual/samples/singles-bracket-draw.xlsx","./manual/samples/singles-league-draw.xlsx","./manual/samples/singles-league-results.xlsx","./manual/screens/android-fixed-settings.webp","./manual/screens/android-pdf-compound-preview.webp","./manual/screens/android-priority-code.webp","./manual/screens/android-ruling-protected.webp","./manual/screens/archived.webp","./manual/screens/chromium-all-boards.webp","./manual/screens/chromium-attendance.webp","./manual/screens/chromium-backup.webp","./manual/screens/chromium-bracket-slot-picker.webp","./manual/screens/chromium-bracket.webp","./manual/screens/chromium-calendar.webp","./manual/screens/chromium-community-backup.webp","./manual/screens/chromium-comparison-conflict.webp","./manual/screens/chromium-decision-reason.webp","./manual/screens/chromium-diagnostics.webp","./manual/screens/chromium-draft-compare.webp","./manual/screens/chromium-draw.webp","./manual/screens/chromium-eligibility-excel-preview.webp","./manual/screens/chromium-eligibility-pair-saved.webp","./manual/screens/chromium-eligibility-settings.webp","./manual/screens/chromium-example-league-bracket-promotion.webp","./manual/screens/chromium-example-league-finals-promotion.webp","./manual/screens/chromium-exchange-controls.webp","./manual/screens/chromium-final-slots.webp","./manual/screens/chromium-finals-editor.webp","./manual/screens/chromium-guide-days.webp","./manual/screens/chromium-history.webp","./manual/screens/chromium-home.webp","./manual/screens/chromium-individual-score.webp","./manual/screens/chromium-manual.webp","./manual/screens/chromium-mapping-preview.webp","./manual/screens/chromium-master-advanced.webp","./manual/screens/chromium-master.webp","./manual/screens/chromium-migration.webp","./manual/screens/chromium-pdf-options.webp","./manual/screens/chromium-placement-loser-slots.webp","./manual/screens/chromium-practice.webp","./manual/screens/chromium-ranking.webp","./manual/screens/chromium-referee.webp","./manual/screens/chromium-registration.webp","./manual/screens/chromium-report-exports.webp","./manual/screens/chromium-report-score-sheets.webp","./manual/screens/chromium-rules.webp","./manual/screens/chromium-tab-recovery.webp","./manual/screens/chromium-team-order.webp","./manual/screens/chromium-team-score.webp","./manual/screens/chromium-update.webp","./manual/screens/chromium-xlsx-resubmit-preview.webp","./manual/screens/desktop-schedule-settings.webp","./manual/screens/manual-certificate.webp","./manual/screens/manual-encrypted-backup.webp","./manual/screens/manual-entry-after-draw.webp","./manual/screens/manual-lock-draw.webp","./manual/screens/manual-schedule-import.webp","./manual/screens/manual-team-match-cancel.webp","./manual/screens/manual-team-rubber-cancel.webp","./manual/screens/rc80-analysis.webp","./manual/screens/rc80-forms.webp","./manual/screens/rc80-navigation.webp","./manual/screens/rc80-practice.webp","./manual/screens/rc80-registration.webp","./manual/screens/rc80-relay.webp","./manual/screens/rc80-rotation.webp","./manual/screens/rc80-safety.webp","./manual/screens/rc81-forms.webp","./manual/screens/rc81-home.webp","./manual/screens/rc81-numbered.webp","./manual/screens/rc81-practice-distribution.webp","./manual/screens/rc81-practice-score.webp","./manual/screens/rc81-relay-setup.webp","./manual/screens/withdrawal.webp","./manual/search.js","./manual/start.html","./manual/start.pdf","./manual/timetable.html","./manual/update.html","./manual/whitespace-fit.html"];
const INTEGRITY={"./bridge.js":"1245580c2b8866a48c4f2cbea534f2ff7f3b98fb6fee80e829bfaa1c1d80ac99","./online.html":"77d2dfc09098fb2667db0210a2d61d011d62b990d5e13a9f8abd1d3a63eec9b5","./online.js":"97968f53d2e7d2155419ffde974256d7ba4c31912b1298f874e450ed8deef653","./online.css":"8921f9e65ce1536040c3f4dcf0e15bec214a07ae4cc765780700181014cc927f","./watch.html":"8657d6ef9eb4db195ae5348fd87d0c7b6ce7bd10a124eba26264e2f807440bb2","./watch.js":"b3b33e2b49b0c06cbab98c3934dc114941be11c4fc8fa77249c70473f10a56fc","./watch.css":"3b8c4bfaa77f45a0d968d52fc024671381368f20377a0d0c71ddcfe8f77aadf2","./app.js":"7639c329fd3aeae8682440a44a099c8cb2856d457e2c7578607745e997749423","./style.css":"92524d35eab57b82718498b044609169154614762bac2bd1653f0dc1b534d4a4","./index.html":"e3902da8a192249b77aea724ee13db25b841856257f02f1eb951458cd8af4804","./manifest.webmanifest":"ce98e6d119ab57e223f224bf5fdd8a38bbe3043e0714b52ac7d088d140e50c8a","./icon.svg":"ae11699cf2ae39dc23ef4ce0a67b2aacdf8a211ec5bf9999127ec82bfbce9c9a","./icon-192.png":"3923c9ea9717121318f3903daf91ae6546ed3e45d801f763084c315f343455c9","./icon-512.png":"138002aee459a9a67e7b9563e96c91bf38128f668c6962eeeeb62d8c2ae2e04b","./licenses.txt":"9523a7b8cb3551f3836c874862b6caafe2ad3ada12481fcd9e0974ab6b6ac77a","./fonts/NotoSansJP-Regular.ttf":"45cd530d8064e752de41de61ab4195220b52036a7daf9bd3f0d0c8af888a3bd9","./fonts/OFL.txt":"1c05c68c34f9708415aada51f17e1b0092d2cea709bf4a94cd38114f9e73d7d9","./fonts/SOURCE.txt":"cdd442bcf89747bc07dbbea7dacfec3efb9e1571cbedd8e3b70306080441812e","./score-sheets/singles.pdf":"80774dc6c30646951f2d8fa62f4d15c4b03fbffea13ef6bbe806dcc15559b504","./score-sheets/doubles.pdf":"a0310373911759de2753355f3c045544bda50cbf5b27b3a4876641f538a86353","./manual/competition.html":"55be659c0d7ae68d85e0c994a692e5850836367888836d1657c222f1d7dc5028","./manual/distribution.html":"f81c9aac1f510f77f85455b86759779d34b6fdb93e0b408968d34b9420e14934","./manual/full.pdf":"b1e36a12ee2dc845792252edcf29e21ab3b216533f4608e5d8e5be437b3c6e33","./manual/images/rc696-draw-preview.jpg":"dca0bcef5d80fee54e22b034199eb29636624cd5bb64759d82fdb246410a3418","./manual/images/rc696-draw-save.jpg":"67f695ac5b4f7a729ddf0655142d29d92c91c10f8fc6312538cd365dc4864a99","./manual/images/rc696-edited-controls.jpg":"7ac924872dbdea79715fe171bcf4858e69de19acccbba267d1ec53db7ddab90e","./manual/images/rc696-results-preview.jpg":"c46341c74f07da145ecbe051ad69bc72ac9030a2b7045aa3056334b9cab875e1","./manual/images/rc696-timetable-preview.jpg":"434bb463a8a6c76e8b086f9509ac5dc900146720439dbe30b411ecc8d48393ca","./manual/index.html":"7101eb453e6e7567bc4a2210b2a138b67f883bf3d954b3a4d0b1945bf2b80d61","./manual/league-reflow.html":"77105a4e6e746e4f105be008d71eff71414ec48e2b038a0d2e504e9862c2eed2","./manual/manual.css":"2c62a4783ab53898d78732aed66797fd804587049993cdad0e5581267c7b4a76","./manual/online.html":"9f46a56fbc4741ed770b5a446cb3254d07eb32c51ea5b51da04e6544ad4fc003","./manual/persistence-recovery.html":"879db225fb4038ef5585621b3162807a872d0acbf054b155fa96845173578a42","./manual/quick.html":"fa087f04e0a68b1329faffaa74d3ef827d980f9dca7afed678a7b6d138d0a005","./manual/quick.pdf":"34b21202ecf4d80d042bdbc886ff2dfdaffa141169c10d13b0c9575f526e56d1","./manual/report-quality.html":"dc43f9ff5adeef6082844d0fcd493434e74e099dcd82ef124e78cd4b975a0dc2","./manual/samples/fixed-timetable.xlsx":"2cb44afa51562687f4e168cfd52dba9f1f156bb0e1f19abb759eba7cd02e2474","./manual/samples/singles-bracket-draw.xlsx":"323c8093cc5ef8955bc9500c737ae0b4c3e6eca3feb0fa4b7d3548c6f54bed31","./manual/samples/singles-league-draw.xlsx":"9a130614464200779a6edd1c04f5797f8b27f18f57435f1fffd72c6e8194d70d","./manual/samples/singles-league-results.xlsx":"7918b180276063abbe5933606a2bab59456dca80c63446f901129c000b0aaa7f","./manual/screens/android-fixed-settings.webp":"c046941e5a0e118bc0e5d286e10394c5d12676922d24b64f7f38a5799d2a7268","./manual/screens/android-pdf-compound-preview.webp":"959cfba968db309b3a4b1b8abe03fd28a34991b29c544f6b05576cc2b1ab7dfd","./manual/screens/android-priority-code.webp":"98ae00cb5ea6c201fc537271cb9a9a6322f610a48ac356d8833cd6745f3f67ec","./manual/screens/android-ruling-protected.webp":"88e4da81c01ccb691213151710d5024896a7e6f339916fd1634b83c3f9b71192","./manual/screens/archived.webp":"b15623fba78346f273d97aa38d5945fd83447c0a854b77a43b19286017ef5552","./manual/screens/chromium-all-boards.webp":"607921d4046bcca9647f430d54174dd12d77f78508bddd0fb09b7da3198dddfc","./manual/screens/chromium-attendance.webp":"27ce60cb8984a7cd5b75f9c0b6fe92a17a6d8978315e60f117ddd2b244016c36","./manual/screens/chromium-backup.webp":"9c23db7bc1665a809b6836c21a08ed20b69dff4b1d613407de8d58b90c3f8edf","./manual/screens/chromium-bracket-slot-picker.webp":"e1b756132a2498ceb34e17d6a3470ca477416cf8b85e96a9ba410f0b2ba6fcb9","./manual/screens/chromium-bracket.webp":"eafb42690651e341fd9376238e93cbb096c6bba4b0e9063577fd0fae592b3784","./manual/screens/chromium-calendar.webp":"290caf22cb73f9065523728205a6eb30919e6c0379a91edb6c457f41452ac810","./manual/screens/chromium-community-backup.webp":"006416e1b5dbbd0ccf7729017720b394dcc9725b4f3d3c7a8999c7863ee66be4","./manual/screens/chromium-comparison-conflict.webp":"65bd99ed97ce7586a894e5e549c04ff9f535315ce7b974dec231f7d0ba6a3361","./manual/screens/chromium-decision-reason.webp":"c34560ccb11bec47754d0470c4e7820745ff0464bb7459923b27c904685b6963","./manual/screens/chromium-diagnostics.webp":"4e3d63a66de6820c6c8c7c7e4435ade61a07027a75746abc45991f885f3c6646","./manual/screens/chromium-draft-compare.webp":"763521575c8e8db7dcff4b1f2c7562d2773b9479f51f6b251ae6ddb8353883f3","./manual/screens/chromium-draw.webp":"704d2aa134ab1961afea987b4840cb13b202b7975c1f97c34e53bdf3816589fb","./manual/screens/chromium-eligibility-excel-preview.webp":"ef2dcf7375868b690288f9639f73cc9a493483c3b7be64ff355d05696395582e","./manual/screens/chromium-eligibility-pair-saved.webp":"d25ceb41ffb63e794495178878eb6263c09364bda4385a0e5b4cc5d17dc0ee34","./manual/screens/chromium-eligibility-settings.webp":"290488d6202c0102d41ef0188d90aa53082100409b82ded5a165cb2e625eac93","./manual/screens/chromium-example-league-bracket-promotion.webp":"9a680fc6a0702aa4f555fd2d3b221fd3e2379d539f0f0b6baa2e57e918048cde","./manual/screens/chromium-example-league-finals-promotion.webp":"dfc8eee165c94ce3974a6fb7266c6d9440f8ef68465a41f34add012277ec49c8","./manual/screens/chromium-exchange-controls.webp":"cc92a5c4b642ef3ad666f4e279b7c7c85da409887099518f29858044235d1bda","./manual/screens/chromium-final-slots.webp":"73252163efe76e0673542d6846406b8feef4de7d797c4ebfbeda30a0d0c1a2d8","./manual/screens/chromium-finals-editor.webp":"df6f1bd55c8adfc19db9aab43e4cf44527b6d71c235013d9705a0e3c9480b421","./manual/screens/chromium-guide-days.webp":"77264ec82fdb65dc8f9bb131f133443da4fb614e3f496d107421bda438387791","./manual/screens/chromium-history.webp":"048e0862a0119970782b6fa8359ab8c3040c9bda16894fc3fd0e88e462c3f236","./manual/screens/chromium-home.webp":"b042a3dbc39d1c182d673a433e35b6338b6bed8469e1f0a7b5a96a68f61b84e1","./manual/screens/chromium-individual-score.webp":"da4b1fbe0923b4420e39176675d4fd6dfee59ae4dde6a14ae228c7f2da1fdebb","./manual/screens/chromium-manual.webp":"a1776a61354b068520277c021b74d3f73830709c463678f3e480e755795927a3","./manual/screens/chromium-mapping-preview.webp":"bd681a43104557ffd76af050c80e9a07d7e82a9f0c204cb8949598db1f471c6b","./manual/screens/chromium-master-advanced.webp":"28d3e78c8fdb376fe3e13b8eef9dca2e9c4ad1954776eb545611924d56c5e077","./manual/screens/chromium-master.webp":"0ea40d6c9e678c9eb1c831aeabf4008959edd0e8c30995340c4831424c97bada","./manual/screens/chromium-migration.webp":"6b804ca554341440ef27af04b5b601ad2cfbb68f5b4c1c17d3b6f5350ca9dedf","./manual/screens/chromium-pdf-options.webp":"54afa558fc4415a6f05c23d0882668bc458fcbd25b34041310f70bc474e490a4","./manual/screens/chromium-placement-loser-slots.webp":"2caf77e6c838d2fee16121d27bc24249641b1982fdf022263a8219e30ff329b4","./manual/screens/chromium-practice.webp":"60533c349343f1d2318c12998275179980519d32954b22cd5633ca7359647e74","./manual/screens/chromium-ranking.webp":"a56e93749cfccc81d2aad6d66ed9f167e1d1077c15eda92265879ec8e61cb1ea","./manual/screens/chromium-referee.webp":"817aeff5455c6a8df132a5f6379eb32eeab35ede2fd99361f8ef468872793d81","./manual/screens/chromium-registration.webp":"7c7bd76eca503dc26bfcb94b9612e4c5b18fbb97cb06b3eb567edb6c7b2e2432","./manual/screens/chromium-report-exports.webp":"2ccdc3e5864350500df77e7e7f7d7a6f5bfebcb5421b063bc5a5e44ade7acdf9","./manual/screens/chromium-report-score-sheets.webp":"ca804b9885671f3ab052d7c7cfc5d1752992af04a9cb83a1b932c2e2789771f8","./manual/screens/chromium-rules.webp":"f793f66c00123fc3bd86b8474d936097d937336ae8e9e2e5dd3135a6bc8371a6","./manual/screens/chromium-tab-recovery.webp":"786c5543d0dc9d36de73197ed73e0d1db7fdd73884b2fc9e7f2009f77605ff7d","./manual/screens/chromium-team-order.webp":"312d8098ca0fc5e30d19877c19d88264dbc6f5bafcad3ed94794d42947138eee","./manual/screens/chromium-team-score.webp":"b60a5f17f04739710a2948ad4da87caed05d0cdbf0c679f67513e23177adf56d","./manual/screens/chromium-update.webp":"27f9737ea463f5b7cf6950a8ea05ad58d6d402e9105be178e66a1f03d6589d68","./manual/screens/chromium-xlsx-resubmit-preview.webp":"ffd2bda4ad0822779ae3883a91fde85f9c79aa85854fae7d942611bec1de0e7e","./manual/screens/desktop-schedule-settings.webp":"689437e046f2447d2704ef6136646c24cea821f448afc79e3008e3eabc9b670d","./manual/screens/manual-certificate.webp":"311e2935ba5c8cb3cf477d71755068eec38e30ae3d3df7b1449d453a28756faf","./manual/screens/manual-encrypted-backup.webp":"3b3a1bc204700187f833483b0825519461b8ef3ad7c1ab051e69877cc3d77ed6","./manual/screens/manual-entry-after-draw.webp":"6b381c0f07657099e2e342201cb2cb7a66bb7dad09c8fb91983f099147cf6102","./manual/screens/manual-lock-draw.webp":"1bca06245156bf512ab07fac7fc6c6afa54051b8e8d9fd2b76b32cd13eca2648","./manual/screens/manual-schedule-import.webp":"f904e8c8aab69abdaa46ec764817bc8e882afcd0c5e9aa02831ca6ddd135037d","./manual/screens/manual-team-match-cancel.webp":"c7811920387957f9d7e2529a45398477f362479c2fb83ccfb967a2aea2e0fd09","./manual/screens/manual-team-rubber-cancel.webp":"da68c023773bbe30bfc0659dbf5d4372957376d7c4e016f7f462757cf9a72c49","./manual/screens/rc80-analysis.webp":"543952b6464fb79a6c7438652ec6928dbd6740897794810195767565e28cb5a2","./manual/screens/rc80-forms.webp":"db218b5d52f888d99913aa8b239ae2a57ea4a322e0c2c784ce840ba3c010d000","./manual/screens/rc80-navigation.webp":"95555df0f238e41d4f1879b3d49f22e1a6b9232c5a46ff3c033c5be6758bfeeb","./manual/screens/rc80-practice.webp":"e0c84ac2310d43677d7c5cef89bbc3e9db22b665369db4f28cb607a015beba87","./manual/screens/rc80-registration.webp":"0e1c56038fd21628d166aea63c3f719eaf3f8de83f2f48c5c328bbe9ddffb60f","./manual/screens/rc80-relay.webp":"e6b9f5362350cda0ceda80963be77a0c867f7be92745100f427554177e16383f","./manual/screens/rc80-rotation.webp":"678a3a686ae37432582bdda49765d80d59216930512d7425bbdef0a0d56b2c8b","./manual/screens/rc80-safety.webp":"acff47b4f85f2197c9fabdfdf15d2147ce0d135c3ea4f4af5f155c70e437934e","./manual/screens/rc81-forms.webp":"f89ae858b94ee2280943e0666edb4e31bc2e81a2b166e6cadb8f34c7674f119a","./manual/screens/rc81-home.webp":"545f35b24d12d970a4db688dca484882cbbe4dd29e23323a783ee32c6daad31f","./manual/screens/rc81-numbered.webp":"09ff5cdcafe066bbca4ef52ef3957c583e4a385f284566ec13b65db18b69ceee","./manual/screens/rc81-practice-distribution.webp":"04cf1a4f3a85a47322953d9838f8793235a83921b6cbd375ae50c9fbe47c15c0","./manual/screens/rc81-practice-score.webp":"55fc2ec8b3090fb6028c8150d4a37fe491e991b4fcb3307175f3c60dde30b414","./manual/screens/rc81-relay-setup.webp":"b85314e001f48af2b7f644df34b7271682cf2d1e9f0505b96b24d2eadc1464bb","./manual/screens/withdrawal.webp":"141429874730f9ab7f04343a1992809298b775348cdd31e1fc3a18a526a8fc8e","./manual/search.js":"3bc6e4edaca6344391d7f939383e3b0bc73cd8e907e22cc88b1126bf2353394c","./manual/start.html":"ef6873a02c168337367e819e55cb8a2f8b8ced7024107a8f910d2630237c36e6","./manual/start.pdf":"4f4243c4a2f86ed2528ed2113d75b1903862e0bf436785fafd2c3af85b6d2492","./manual/timetable.html":"2be4f7d4994585956d1a7becd4e08bce9173fa58f4dc3a8e443532ecadab6275","./manual/update.html":"07708cacb3407975b50e6932e3918f6fe2e426b6fbdd85f22797480dd556dc67","./manual/whitespace-fit.html":"9e7c60d88f8986bf7cc648841a71b96e03447eaedb3a93f4ae92fdbae8b196de","./build.json":"67768cb1a58eaf5b21622ec9d62421b3df1834140e31def6660eb3c198d1afcd","./":"e3902da8a192249b77aea724ee13db25b841856257f02f1eb951458cd8af4804"};
const ASSETS=[...FILES,...MANUAL];
async function verified(response,expected,materialize=false){if(!response||!response.ok)throw Error('配布資産の取得に失敗');const bytes=await (materialize?response:response.clone()).arrayBuffer();const actual=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');if(actual!==expected)throw Error('配布資産のSHA-256不一致');return materialize?new Response([204,205].includes(response.status)?null:bytes,{status:response.status,statusText:response.statusText,headers:response.headers}):response;}
const CACHE_BATCH_SIZE=4;
async function processAssets(task){
 for(let start=0;start<ASSETS.length;start+=CACHE_BATCH_SIZE){
  const results=await Promise.allSettled(ASSETS.slice(start,start+CACHE_BATCH_SIZE).map(async key=>{
   try{await task(key);}catch(error){throw Error(key+': '+String(error));}
  }));
  const failure=results.find(result=>result.status==='rejected');
  if(failure)throw failure.reason;
 }
}
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);if(!Object.keys(INTEGRITY).length){await c.addAll(ASSETS);return;}const fetched=new Map();
 await processAssets(async key=>{fetched.set(key,await verified(await fetch(key,{cache:'reload'}),INTEGRITY[key],true));});
 // Do not populate an installation cache until all download hashes are valid.
 for(const key of ASSETS)await c.put(key,fetched.get(key));
 // A verified update remains waiting until explicitly requested, or every old client closes.
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{const keys=await caches.keys();const old=keys.filter(k=>k.startsWith('bdmt-rc64-isolated-'));await Promise.all(old.filter(k=>k!==CACHE).slice(0,-1).map(k=>caches.delete(k)));await self.clients.claim();})()));
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url);
 if(e.request.method!=='GET'||url.origin!==self.location.origin)return;
 if(url.pathname.startsWith(new URL("./api/",self.registration.scope).pathname))return;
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
// A waiting release must pass a strictly read-only check before activation.
async function verifyReleaseCache(repair=false){
 const cache=await caches.open(CACHE);
 await processAssets(async key=>{
  try{await verified(await cache.match(key),INTEGRITY[key]);}
  catch(error){
   if(!repair)throw error;
   const response=await verified(await fetch(new URL(key,self.registration.scope).href,{cache:'no-store'}),INTEGRITY[key]);
   await cache.put(key,response);
   await verified(await cache.match(key),INTEGRITY[key]);
  }
 });
}
let offlineVerification;
function offlineStatus(repair=false){
 if(offlineVerification){
  const active=offlineVerification;
  return repair&&!active.repair?active.promise.then(result=>result.complete?result:offlineStatus(true)):active.promise;
 }
 const promise=verifyReleaseCache(repair).then(()=>({complete:true}),error=>({complete:false,error:String(error)}))
  .finally(()=>{offlineVerification=undefined;});
 offlineVerification={repair,promise};
 return promise;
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
    await verifyReleaseCache();
    const clients=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    const related=clients.filter(c=>c.url.startsWith(self.registration.scope));
    if(related.length!==1||related[0].id!==e.source?.id)throw Error('同じアプリの別画面を閉じてから更新してください');
    // All bytes have been verified. The requesting page explicitly reloads after controllerchange.
    await self.skipWaiting();
    port.postMessage({ok:true,build});
   }catch(error){port.postMessage({ok:false,error:String(error)});}
  })());return;
 }
 if(e.data!=='OFFLINE_STATUS'&&e.data!=='OFFLINE_REPAIR')return;
 e.waitUntil((async()=>{port.postMessage(await offlineStatus(e.data==='OFFLINE_REPAIR'));})());
});
