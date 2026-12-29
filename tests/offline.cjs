// Run from the repository root with node --test tests/offline.cjs. No real account or network.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync('app.js', 'utf8').replace('void initialize();', '');
function run(code) {
  const fields = {};
  const sandbox = {assert, navigator:{onLine:false}, window:{}, console, setTimeout,
    document:{getElementById:id=>fields[id]??={dataset:{},classList:{toggle(){}}}}};
  return vm.runInNewContext(source + `\n(async()=>{
    books=[{id:'a',name:'Home'},{id:'b',name:'Office'}]; currentBookId='a';
    cryptoKey={}; let rows=[], status='';
    putTransaction=async r=>{rows=rows.filter(x=>x.id!==r.id).concat(r)};
    getAllTransactions=async()=>rows;
    getSetting=async(k,f)=>f; saveSetting=async()=>{};
    refreshView=async()=>{}; setSetupStatus=m=>status=m;
    setSyncStatus=m=>status=m;
    ${code}
  })()`,sandbox);
}
test('offline entry survives a view failure and reconnect only syncs linked books',()=>run(`
  elements.transactionForm.querySelector=()=>null;
  elements.transactionForm.reset=()=>{};
  elements.moneyIn.value='300'; elements.moneyOut.value='0'; elements.remarks.value='test';
  newId=()=> 't'; setFeedback=m=>status=m;
  refreshView=async()=>{throw Error('render failed')};
  await createTransaction({preventDefault(){}});
  assert.match(status,/Saved/); assert.equal(rows[0].moneyInMinor,30000);
  assert.equal(rows[0].syncState,'pending');
  refreshView=async()=>{}; books[0].spreadsheetId='s'; let synced=[];
  syncBookToSheet=async b=>synced.push(b.id);
  await autoSync(); assert.equal(synced.length,0);
  navigator.onLine=true; await autoSync(); assert.equal(synced.length,0);
  accessToken='example';tokenExpiresAt=Date.now()+3600000;
  await autoSync(); assert.equal(synced.join(),'a');
`));
test('legacy rows and repeated IDs never overwrite another book',()=>run(`
  const ix={timestampIndex:0,incomeIndex:1,expenseIndex:2,remarksIndex:3,idIndex:4};
  for (const b of books) await mergeSheetRecords([parseSheetRow([45000,100,0,'demo'],0,ix,'NPR','UTC',b.id)],b.id);
  assert.equal(rows.length,2);
  await assert.rejects(mergeSheetRecords([rows[0]],'b'),/another book/);
  assert.equal(rows[0].bookId,'a');
`));
test('lost response keeps entry pending and retry matches ID without another upload',()=>run(`
  rows=[{id:'t',bookId:'a',createdAt:new Date().toISOString(),moneyInMinor:200,syncState:'pending'}];
  let count=0;
  sheetsRequest=async(url,opt)=>{if(!opt) return {}; if(JSON.parse(opt.body).values[0][4]==='t') count++};
  styleTotalsBlock=async()=>{};
  const send=records=>appendPendingForBook({currencyCode:'NPR',responseTab:'Home',spreadsheetId:'s'},
    {timestampIndex:0,incomeIndex:1,expenseIndex:2,remarksIndex:3,idIndex:4},
    {records,lastEntryRow:records.length+1,summaryRows:[]},'UTC','a');
  await assert.rejects(send([]),/not confirmed/);
  assert.equal(rows[0].syncState,'pending');
  await send([{id:'t'}]);assert.equal(count,1);assert.equal(rows[0].syncState,'synced');
`));
test('preview is read only, cancel creates nothing, approval links only a copy',()=>run(`
  navigator.onLine=true;
  bookConfig=async()=>({clientId:'test',appId:'test',apiKey:'test',bookId:'a',currencyCode:'NPR'});
  ensureSignedIn=async()=>{};showGoogleSheetPicker=async()=>({id:'original',name:'Demo'});
  readSheetTabs=async()=>[{title:'Home'},{title:'Dashboard'}];readSpreadsheetTimeZone=async()=>'UTC';
  let writes=0,copies=0,linked='';
  sheetsRequest=async(url,opt)=>{
    if(opt) writes++;
    if(url.includes('A1%3AZ1'))return {values:[['Timestamp','Money Came In','Money Went Out','Remarks']]};
    if(url.includes('B13'))return {values:[[10]]};
    return {values:[[45000,100,0,'demo']]};
  };
  driveRequest=async()=>{copies++;return {id:'copy',name:'Copy'}};
  syncAll=async()=>{linked=activeBook().spreadsheetId};
  let msg='';
  window.confirm=m=>{msg=m;return false};await copyCashbook();
  assert.match(msg,/110/);assert.equal(copies,0);assert.equal(writes,0);
  window.confirm=()=>true;await copyCashbook();
  assert.equal(copies,1);assert.equal(writes,0);assert.equal(linked,'copy');
  await copyCashbook();assert.equal(copies,1);
`));
test('offline launch uses the current app cache, including nested paths',async()=>{
  const handlers={}, files=new Map(), root='https://example.test/hisabkitab/';
  const key=x=>new URL(x.url||x,root).pathname;
  const cache={put:(url,response)=>files.set(key(url),response),match:url=>files.get(key(url))};
  const scope={URL,Response,self:{location:new URL(root),clients:{claim(){}},skipWaiting(){},addEventListener:(k,f)=>handlers[k]=f},
    caches:{open:async()=>cache},fetch:async url=>new Response(fs.readFileSync(url==='./'?'index.html':url))};
  vm.runInNewContext(fs.readFileSync('sw.js','utf8'),scope);
  let pending;handlers.install({waitUntil:p=>pending=p});await pending;
  scope.fetch=async()=>{throw Error('offline')};
  for(const path of ['?source=pwa','app.js','styles.css','manifest.webmanifest','icon.svg','missing']){
    handlers.fetch({request:{method:'GET',url:root+path,mode:'navigate'},respondWith:p=>pending=p});
    const response=await pending;
    assert.equal(await response.clone().text(),fs.readFileSync(path==='missing'||path.startsWith('?')?'index.html':path,'utf8'));
  }
});
test('new Sheet uses Google sign-in without a Picker key or folder prompt',()=>run(`
  navigator.onLine=true;
  let created=0, writes=0, syncs=0;
  ensureSignedIn=async()=>{accessToken='example'};
  askForFolder=()=>assert.fail('Picker not configured');
  fetch=async(url,options)=>{
    assert.equal(url,'https://sheets.googleapis.com/v4/spreadsheets');
    assert.equal(options.headers.Authorization,'Bearer example');
    created++; return {ok:true,json:async()=>({spreadsheetId:'new-test'})};
  };
  sheetsRequest=async()=>{writes++};
  styleNewSheet=async()=>{}; announce=()=>{};syncAll=async()=>{syncs++};
  await createSheetForBook(activeBook());
  assert.equal(created,1,status); assert.equal(writes,2,status);
  assert.equal(activeBook().spreadsheetId,'new-test');
  assert.equal(syncs,1,status);
  assert.equal(DEFAULT_API_KEY,'');
`));
