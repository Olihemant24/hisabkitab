// Run from the repository root with node --test tests/offline.cjs. No real account or network.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync('language.js','utf8') + '\n' + fs.readFileSync('app.js', 'utf8').replace('void initialize();', '');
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
  for(const path of ['?source=pwa','language.js','app.js','styles.css','manifest.webmanifest','icon.svg','missing']){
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
test('search includes older entries and respects local midnight, direction and sync state',()=>run(`
  const now=new Date(2026,11,30,9);
  const [start,end]=todayBounds(now);
  const records=Array.from({length:52},(_,i)=>({remarks:'Rice '+i,createdAt:new Date(start-i).toISOString(),moneyInMinor:100}));
  records.push({createdAt:new Date(end-1).toISOString(),moneyOutMinor:125025,syncState:'pending'});
  assert.equal(matchesRows(records,'rice 51','in',now).length,1);
  assert.equal(matchesRows(records,'','today',now).length,2);
  assert.equal(matchesRows(records,'1,250.25','out',now).length,1);
  assert.equal(matchesRows(records,'','pending',now).length,1);
  assert.equal(matchesRows(records,'Rice','out',now).length,0);
`));
test('customer payments reduce due and cannot exceed it or change cash',()=>run(`
  elements.transactionForm.querySelector=()=>null;
  elements.transactionForm.reset=()=>{};
  elements.remarks.value='Rice'; newId=()=>String(rows.length); setFeedback=m=>status=m;
  const submit=()=>createTransaction({preventDefault(){}});
  books[1].kind='credit';currentBookId='b';
  elements.moneyIn.value='500';elements.moneyOut.value='';await submit();
  elements.moneyIn.value='';elements.moneyOut.value='125.50';await submit();
  assert.equal(currentBalance,37450);
  elements.moneyOut.value='375';await submit();
  assert.match(status,/exceeds/);
  assert.equal((await getBookTransactions('a')).length,0);
  assert.equal((await getBookTransactions('b')).length,2);
`));
test('customer Sheet uses separate headers and dashboard and rejects cash headers',()=>run(`
  books[0].kind='credit';
  const config={bookId:'a',currencyCode:'NPR',responseTab:'Entries',spreadsheetId:'s'};
  sheetsRequest=async()=>({values:[['Timestamp','Credit given (NPR)','Payment received (NPR)','Remarks']]});
  assert.equal((await ensureResponseHeader(config,true)).expenseIndex,2);
  await assert.rejects(ensureResponseHeader({...config,bookId:'b'},true),/Money Came In/);
  sheetsRequest=async()=>({values:[['Timestamp','Money Came In','Money Went Out','Remarks']]});
  await assert.rejects(ensureResponseHeader(config,true),/customer credit/);
  assert.equal(buildDashboardValues({...config,credit:true})[4][1],'=B3-B4+B13');
`));
test('draft amount and direction stay with the correct book',()=>run(`
  document.createElement=()=>({});
  for(const id of ['moneyIn','moneyOut']) $(id).closest=()=>({});
  for(const id of ['selectIn','selectOut']) $(id).setAttribute=()=>{};
  $('quickNotes').replaceChildren=()=>{}; $('transactionList').replaceChildren=()=>{};
  $('historyFilter').options=[{},{},{},{}];
  elements.transactionForm.reset=()=>{elements.moneyOut.value=elements.moneyIn.value=elements.remarks.value=''};
  prepareBook(); elements.moneyIn.value='200'; setDirection(true);
  elements.remarks.value='Milk';
  currentBookId='b';prepareBook();
  assert.equal(elements.moneyIn.value,'');assert.equal(elements.remarks.value,'');
  currentBookId='a';prepareBook();
  assert.equal(elements.moneyOut.value,'200');assert.equal(elements.moneyIn.value,'');
  assert.equal(elements.remarks.value,'Milk'); assert.equal(outgoing,true);
`));
test('Nepali and Western input preserve minor units and reject malformed amounts',()=>run(`
  for (const amount of ['२५०.५०','250.50','२५0.5']) assert.equal(entryAmount(amount,'NPR'),25050);
  for (const bad of ['-५','२.००१','१e५','2.5.0','5,0','.']) assert.equal(entryAmount(bad,'NPR'),null);
  assert.equal(entryAmount('२.१२३','KWD'),2123);
  assert.equal(entryAmount('२.१','JPY'),null);
  assert.equal(matchesRows([{moneyInMinor:25050}],'२५०.५','all').length,1);
`));
test('language selection persists on device and translates labels in both directions',()=>run(`
  const store={hisabkitab_language:'ne'};
  localStorage={getItem:key=>store[key],setItem:(key,value)=>store[key]=value};
  NodeFilter={SHOW_TEXT:4};
  const label={data:' New entry '};
  const select={addEventListener:(type,fn)=>select.change=fn};
  document.documentElement={};
  document.createTreeWalker=()=>{let n=0;return {nextNode:()=>n++ ? null : label}};
  document.querySelectorAll=q=>q==='select.language'?[select]:[];
  let count=0; bindLanguage(()=>count++);
  assert.equal(label.data,' नयाँ कारोबार ');
  assert.equal(select.value,'ne');assert.equal(entryLabels()[0],'आम्दानी');
  select.value='en';select.change();
  assert.equal(store.hisabkitab_language,'en');assert.equal(label.data,' New entry ');
  assert.equal(count,1);assert.equal(document.documentElement.lang,'en');
`));
test('language and panel switches preserve the draft, direction, book name and sheet columns',()=>run(`
  document.createElement=()=>({});
  for(const id of ['moneyIn','moneyOut']) $(id).closest=()=>({});
  for(const id of ['selectIn','selectOut','entryHeading','historyHeading']) $(id).setAttribute=()=>{};
  $('quickNotes').replaceChildren=()=>{};
  elements.moneyIn.value='१२३';elements.remarks.value='Sale';
  books[0].name='Today';books[0].kind='credit';
  setDirection(true);showLedger(true);
  assert.equal($('entryPanel').hidden,true);
  uiLanguage='ne'; setDirection(outgoing);showLedger(false);
  assert.equal($('selectOut').textContent,'↗ भुक्तानी');
  assert.equal(elements.moneyOut.value,'१२३');assert.equal(elements.remarks.value,'Sale');
  assert.equal($('historyPanel').hidden,true);
  assert.equal(bookTitle(books[0]),'उधारो · Today');
  assert.equal(buildDashboardValues({responseTab:'Entries',credit:true})[2][0],'Credit given');
`));
