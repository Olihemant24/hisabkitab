// Presentation only. Never translate stored remarks, names, IDs, or spreadsheet headers.
const neStrings = {
  'HisabKitab - Offline Cashbook':'हिसाबकिताब',
  'Welcome to HisabKitab':'हिसाबकिताबमा स्वागत छ',
  'Unlock your cashbook to continue.':'अगाडि बढ्न खाता खोल्नुहोस्।',
  'Unlock Cashbook':'खाता खोल्नुहोस्',
  'Unlock with Face ID / Touch ID':'अनुहार वा औँठाछापबाट खोल्नुहोस्',
  'Forgot password?':'पासवर्ड बिर्सनुभयो?',
  'Can’t unlock? Erase this device':'खुल्दैन? यस उपकरणबाट तथ्याङ्क मेटाउनुहोस्',
  'Enter your master password.':'मुख्य पासवर्ड लेख्नुहोस्।',
  'Use Face ID / fingerprint.':'अनुहार वा औँठाछाप प्रयोग गर्नुहोस्।',
  'Enter your master password to unlock your encrypted cashbook.':'खाता खोल्न मुख्य पासवर्ड लेख्नुहोस्।',
  'Use Face ID / fingerprint to unlock your cashbook.':'खाता खोल्न अनुहार वा औँठाछाप प्रयोग गर्नुहोस्।',
  'Master Password':'मुख्य पासवर्ड',
  'Waiting for Face ID / fingerprint…':'पहिचान जाँच हुँदै छ…',
  'Face ID / fingerprint failed or was cancelled.':'पहिचान जाँच असफल भयो वा रद्द गरियो।',
  'HisabKitab':'हिसाबकिताब',
  '＋ New book':'＋ नयाँ खाता',
  'Book totals':'खाताको जम्मा',
  'Cash balance':'नगद मौज्दात',
  'Customer owes':'उठ्न बाँकी',
  'Separate from cash · Record receipts in your cashbook too':'प्राप्त रकम नगद खातामा पनि लेख्नुहोस्।',
  'Cashbook views':'खाताका विकल्प',
  'Money in':'आम्दानी', 'Money out':'खर्च',
  'Credit given':'उधारो दिएको', 'Payment':'भुक्तानी',
  'Today':'आज', 'Current period':'चालु अवधि',
  'View today':'आजको हिसाब हेर्नुहोस्', 'View period':'चालु अवधिको हिसाब हेर्नुहोस्',
  'New entry':'नयाँ कारोबार', 'Transactions':'कारोबार सूची',
  'Transaction type':'कारोबारको प्रकार',
  'Amount':'रकम','Note':'विवरण','Add a note (optional)':'विवरण लेख्नुहोस् (ऐच्छिक)',
  'Quick notes':'छिटो विवरण','Suggested notes':'विवरणका विकल्प',
  'Stock purchase':'सामान खरिद','Transport':'ढुवानी','Wages':'ज्याला','Rent':'भाडा',
  'Cash':'नगद','QR payment':'QR भुक्तानी','Bank transfer':'बैंक ट्रान्सफर','Goods':'सामान',
  'Opening due':'पुरानो बाँकी','Sale':'बिक्री','QR sale':'QR बिक्री','Payment received':'भुक्तानी प्राप्त',
  'Search entries':'कारोबार खोज्नुहोस्','Search notes or amount':'विवरण वा रकम खोज्नुहोस्',
  'Filter transactions':'कारोबार छान्नुहोस्','All entries':'सबै','Unsynced':'सिङ्क नभएका',
  'No matching entries':'मिल्दो कारोबार भेटिएन','Try a different search or filter.':'अर्को शब्द वा विकल्प प्रयोग गर्नुहोस्।',
  'No entries yet':'अहिलेसम्म कारोबार छैन','Your first entry will appear here.':'पहिलो कारोबार यहाँ देखिनेछ।',
  'Show more':'थप हेर्नुहोस्','On device':'यस उपकरणमा','Synced':'सिङ्क भयो',
  'Waiting to sync':'सिङ्क हुन बाँकी','Saved on this device':'यस उपकरणमा सुरक्षित',
  'Offline · Saved on this device':'अफलाइन · यस उपकरणमा सुरक्षित',
  'Sync now':'सिङ्क गर्नुहोस्','Back up to Sheets':'Sheets मा ब्याकअप',
  'Create a Sheet in your Drive. Entries sync when HisabKitab is open, unlocked and online. Google may ask you to sign in again.':'आफ्नो Drive मा सिट बनाउनुहोस्। इन्टरनेट जोडिएको र एप खुला हुँदा कारोबार सिङ्क हुन्छ। गुगलले फेरि साइन इन गर्न लगाउन सक्छ।',
  'Create my cashbook Sheet':'खाताको सिट बनाउनुहोस्','I already have a Sheet':'मसँग सिट छ',
  'Settings':'सेटिङ','Start a new period':'नयाँ अवधि सुरु गर्नुहोस्',
  'Sync first. A backup and archive tabs keep the previous period. This book starts again from zero unless you carry the balance forward.':'पहिले सिङ्क गर्नुहोस्। अघिल्लो हिसाब ब्याकअप र अभिलेखमा रहन्छ। मौज्दात नसारे यो खाता शून्यबाट सुरु हुन्छ।',
  'Name this archive':'अभिलेखको नाम','Leave blank to use the date.':'मिति राख्न खाली छोड्नुहोस्।',
  'Type the archive name here':'अभिलेखको नाम लेख्नुहोस्','Keep my current balance as the starting balance':'हालको मौज्दात नयाँ अवधिमा सार्नुहोस्',
  'Archive & start fresh':'अभिलेख राखेर फेरि सुरु गर्नुहोस्',
  'Move from My Cashbook':'My Cashbook बाट सार्नुहोस्',
  'First sync your old app. Start with an empty book here and check the preview against the original. HisabKitab will use a separate copy in your Drive. Repeat for each book.':'पुरानो एप सिङ्क गरेर यहाँ खाली खाता छान्नुहोस्। विवरण जाँच्नुहोस्। हरेक खाताको छुट्टै प्रतिलिपि Drive मा बन्नेछ।',
  'Preview a Cashbook Sheet':'पुरानो सिट हेर्नुहोस्',
  'Entries are always saved on this device first. When your Google Sheet is connected they are also copied there.':'कारोबार पहिले यस उपकरणमा र सिट जोडिएपछि त्यहाँ पनि सुरक्षित हुन्छ।',
  'Open my Google Sheet ↗':'मेरो सिट खोल्नुहोस् ↗',
  'Currency code':'मुद्रा कोड','One currency for all books on this device. Choose before your first entry.':'पहिलो कारोबारअघि मुद्रा छान्नुहोस्। यो सबै खातामा लागू हुन्छ।',
  'Your Google Sheet':'तपाईंको गुगल सिट','Not connected yet':'जोडिएको छैन',
  'Security & Locking':'सुरक्षा र लक','Checking…':'जाँच हुँदै छ…',
  'Unlock with Face ID / Touch ID / fingerprint':'अनुहार वा औँठाछापबाट खोल्नुहोस्',
  'Master password':'मुख्य पासवर्ड','optional · min 4 characters':'ऐच्छिक · कम्तीमा ४ अक्षर',
  'Set or change your password':'पासवर्ड राख्नुहोस् वा बदल्नुहोस्',
  'Set / change password':'पासवर्ड राख्ने वा बदल्ने','Remove password':'पासवर्ड हटाउनुहोस्','Lock App Now':'अहिले लक गर्नुहोस्',
  'Advanced: Google Cloud project (developers only)':'Google Cloud परियोजना (विकासकर्ताका लागि)',
  'New Sheets use the built-in Google sign-in. To choose an existing file or folder, add a restricted Google Picker API key for this project and save. Never enter a client secret.':'नयाँ सिटका लागि गुगलमा साइन इन गर्नुहोस्। पुरानो फाइल वा फोल्डर छान्न सीमित Google Picker API key राखेर सेभ गर्नुहोस्। client secret कहिल्यै नराख्नुहोस्।',
  'Enter your own value':'आफ्नो विवरण लेख्नुहोस्','Google Cloud project number':'Google Cloud परियोजना नम्बर',
  'Form response tab':'कारोबार ट्याब','Dashboard tab':'सारांश ट्याब','Reset to app defaults':'सुरुको सेटिङमा फर्कनुहोस्',
  'Your records stay in your own Google Drive. The app can only open the Sheet it created or one you picked. You can remove its access any time at':'तपाईंका विवरण आफ्नै Google Drive मा रहन्छन्। एपले बनाएको वा तपाईंले छानेको सिट मात्र खोल्न सक्छ। पहुँच हटाउन जानुहोस्',
  'your Google Account permissions':'गुगल खाताका अनुमतिहरू',
  'Save settings':'सेटिङ सेभ गर्नुहोस्','Link a Sheet directly':'सिट जोड्नुहोस्','Create a new Sheet':'नयाँ सिट बनाउनुहोस्',
  'Sign in & sync':'साइन इन र सिङ्क','Sign out':'साइन आउट','Books':'खाताहरू',
  'Rename or remove a book. Removing a book erases its entries from this device, but its Google Sheet is left untouched.':'खाताको नाम बदल्नुहोस् वा खाता हटाउनुहोस्। हटाउँदा यस उपकरणका कारोबार मेटिन्छन्। Drive बाट मेटाउन छुट्टै पुष्टि चाहिन्छ।',
  'Google account':'गुगल खाता',
  'Want to back up to a different Google account? Your entries stay on this device and are uploaded to the new account’s Sheet. Your current Sheet is left untouched.':'अर्को गुगल खातामा ब्याकअप गर्दा यस उपकरणका कारोबार नयाँ सिटमा पठाइन्छन्। पुरानो सिट जस्ताको तस्तै रहन्छ।',
  'Use a different Google account':'अर्को गुगल खाता प्रयोग गर्नुहोस्',
  'When you first sync, the app checks the existing headers and adds one “Offline Entry ID” header to the next empty column. This ID lets it safely retry without duplicating a transaction. It appends rows to your response tab and reads the starting balance from Dashboard!B13.':'पहिलो सिङ्कमा कारोबार नदोहोरियोस् भनेर “Offline Entry ID” थपिन्छ। कारोबार सिटमा थपिन्छ र सुरुको मौज्दात Dashboard!B13 बाट लिइन्छ।',
  'Privacy policy':'गोपनीयता नीति','Checking local storage…':'भण्डारण जाँच हुँदै छ…',
  'New book':'नयाँ खाता','Cashbook':'नगद खाता','Customer credit (Udhar)':'ग्राहकको उधारो',
  'Track cash for a shop, office or personal use.':'पसल, कार्यालय वा व्यक्तिगत नगदको हिसाब राख्नुहोस्।',
  'One book per customer. Credit increases what they owe. Payments reduce it. Record cash received in your cashbook separately.':'हरेक ग्राहकको छुट्टै खाता राख्नुहोस्। उधारो दिँदा बाँकी बढ्छ र भुक्तानी पाउँदा घट्छ। पाएको रकम नगद खातामा पनि लेख्नुहोस्।',
  'Book name':'खाताको नाम','Customer name':'ग्राहकको नाम','Cancel':'रद्द गर्नुहोस्','Create book':'खाता बनाउनुहोस्',
  'e.g. Sita Sharma':'जस्तै सीता शर्मा','e.g. Main shop':'जस्तै मुख्य पसल',
  'Enter a name.':'नाम लेख्नुहोस्।','Note is too long.':'विवरण धेरै लामो भयो।',
  'Create a book first using “＋ New book” at the top.':'पहिले माथि नयाँ खाता बनाउनुहोस्।',
  'Enter an amount for money in or money out.':'शून्यभन्दा बढी रकम लेख्नुहोस्।',
  'Amount too large. Check the digits.':'रकम धेरै ठूलो भयो। अङ्क जाँच्नुहोस्।',
  'Payment exceeds the amount due. Check the customer and amount.':'भुक्तानी बाँकीभन्दा बढी भयो। ग्राहक र रकम जाँच्नुहोस्।',
  'Not saved. Keep this entry open and check device storage.':'सेभ भएन। यो कारोबार खुलै राखेर उपकरणको खाली ठाउँ जाँच्नुहोस्।',
  'Saved on this device. Reload to update the totals.':'सेभ भयो। जम्मा हेर्न फेरि खोल्नुहोस्।',
  'No books yet':'खाता छैन','Saved offline':'अफलाइन सेभ भयो','You are offline':'इन्टरनेट छैन',
  'Your cashbook is available offline.':'खाता अफलाइन पनि चल्छ।',
  'Google Sheet connected':'गुगल सिट जोडिएको छ','Auto-sync on while open.':'एप खुला हुँदा स्वतः सिङ्क हुन्छ।',
  'Everything is saved. Tap “Sync now” to refresh.':'सबै सेभ भयो। फेरि हेर्न सिङ्क गर्नुहोस्।',
  'Sign-in needed':'साइन इन आवश्यक छ','Tap "Sync now" to sign in.':'साइन इन गर्न सिङ्क थिच्नुहोस्।',
  'Tap “Sync now” to sign in.':'साइन इन गर्न सिङ्क थिच्नुहोस्।',
  'Sync needs attention':'सिङ्कमा समस्या','Syncing':'सिङ्क हुँदै छ','Archive pending':'अभिलेख बनाउन बाँकी',
  'Google Sheets connected':'गुगल सिट जोडिएको छ','Connected books synced.':'जोडिएका खाताहरू सिङ्क भए।',
  'Open in Google Sheets':'Google Sheets मा खोल्नुहोस्','Archives…':'अभिलेखहरू…','Archive this book':'अभिलेख राख्नुहोस्',
  'Create a Sheet for this book':'यस खाताको सिट बनाउनुहोस्','Rename':'नाम फेर्नुहोस्','Delete':'मेटाउनुहोस्',
  'Rename this book:':'नयाँ नाम लेख्नुहोस्','Edit':'सम्पादन','Save':'सेभ गर्नुहोस्','+ Add entry':'＋ कारोबार थप्नुहोस्',
  'Money came in':'आम्दानी','Money went out':'खर्च','Remarks':'विवरण','Edit entry':'कारोबार सच्याउनुहोस्',
  'Add entry to archive':'अभिलेखमा कारोबार थप्नुहोस्','This archive has no entries.':'यो अभिलेखमा कारोबार छैन।',
  'No archives yet. Archive this book from the ⋯ menu to create one.':'अभिलेख छैन। ⋯ बाट अभिलेख बनाउनुहोस्।',
  'Works offline ✓':'अफलाइन चल्छ ✓','Offline files not saved yet':'अफलाइन फाइल सेभ हुन बाँकी',
  'Checking offline files…':'अफलाइन फाइल जाँच हुँदै छ…','Offline mode is not supported':'अफलाइन सुविधा उपलब्ध छैन',
  'Delete locally only':'यस उपकरणबाट मात्र मेटाउनुहोस्','Delete from Sheet too':'सिटबाट पनि मेटाउनुहोस्',
  'Sync in progress':'सिङ्क हुँदै छ','Tap “＋ New book” to create your first cashbook.':'पहिलो खाता बनाउन “＋ नयाँ खाता” थिच्नुहोस्।',
  'Master password saved.':'मुख्य पासवर्ड सेभ भयो।','No master password is set.':'मुख्य पासवर्ड राखिएको छैन।',
  'Face ID / fingerprint enabled.':'बायोमेट्रिक चालू भयो।','Face ID / fingerprint disabled.':'बायोमेट्रिक बन्द भयो।',
  'Google credentials missing.':'गुगल खाताको सेटिङ जाँच्नुहोस्।','Save the currency in Settings first.':'पहिले सेटिङमा मुद्रा सेभ गर्नुहोस्।',
  'Signed out. Tap "Sign in & sync" to continue.':'साइन आउट भयो। जारी राख्न साइन इन र सिङ्क थिच्नुहोस्।',
  'To select an existing file, save a restricted Google Picker API key under Advanced first.':'पुरानो फाइल छान्न पहिले Google Cloud सेटिङमा सीमित Google Picker API key सेभ गर्नुहोस्।',
  'Cancelled. Nothing was changed.':'रद्द भयो। कुनै परिवर्तन भएन।','Archive queued. Sync when online.':'अभिलेख तयार छ। अनलाइन भएपछि सिङ्क गर्नुहोस्।',
  'Completing archive in the Sheet…':'सिटमा अभिलेख राखिँदै छ…',
  'Sheet created.':'सिट बन्यो।','Settings saved.':'सेटिङ सेभ भयो।','Creating a Sheet needs internet.':'सिट बनाउन इन्टरनेट चाहिन्छ।',
  'Choose while online.':'इन्टरनेट जोडेर छान्नुहोस्।','Cancelled.':'रद्द भयो।',
  'Master password set.':'मुख्य पासवर्ड राखियो।','Master password removed.':'मुख्य पासवर्ड हटाइयो।',
  'Signed out of Google.':'गुगलबाट साइन आउट भयो।','Archive complete.':'अभिलेख सेभ भयो।'
};
let uiLanguage = 'en';
const ne = () => uiLanguage === 'ne';
const tr = key => ne() && Object.hasOwn(neStrings,key) ? neStrings[key] : key;
const uiLocale = () => ne() ? 'ne-NP' : 'en-US';
const latinDigits = value => String(value).replace(/[०-९]/g, ch => String(ch.charCodeAt(0)-0x966));

// Capture template text before inserting any private book names or transaction data.
function bindLanguage(onChange) {
  const bindings = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const raw = node.data, key = raw.trim();
    if (Object.hasOwn(neStrings,key)) bindings.push(() => { node.data = raw.replace(key, tr(key)); });
  }
  for (const el of document.querySelectorAll('[placeholder], [aria-label], [title]')) {
    for (const attr of ['placeholder','aria-label','title']) {
      const key = el.getAttribute(attr);
      if (key && Object.hasOwn(neStrings,key)) bindings.push(() => el.setAttribute(attr,tr(key)));
    }
  }
  const choices = document.querySelectorAll('select.language');
  function apply(code, changed) {
    uiLanguage = code === 'ne' ? 'ne' : 'en';
    document.documentElement.lang = uiLanguage;
    document.title = tr('HisabKitab - Offline Cashbook');
    choices.forEach(el => { el.value = uiLanguage; });
    bindings.forEach(render => render());
    if (changed) {
      try { localStorage.setItem('hisabkitab_language',uiLanguage); } catch {}
      onChange();
    }
  }
  let preferred;
  try { preferred = localStorage.getItem('hisabkitab_language'); } catch {}
  apply(preferred, false);
  choices.forEach(el => el.addEventListener('change', () => apply(el.value,true)));
}
