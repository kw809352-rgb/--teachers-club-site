/* =========================================================
   قاعات نادي المعلمين بالجزيرة — app.js
   ---------------------------------------------------------
   ⚙️ الإعدادات: عدّل الأرقام واللينكات من هنا بس
   ========================================================= */
const CONFIG = {
  // لينك صفحة الفيسبوك
  facebookUrl: 'https://www.facebook.com/share/1CGDzbwafH/',
  // اسم صفحة الفيسبوك (اللي بعد facebook.com/) عشان زرار ماسنجر يفتح محادثة مباشرة مع الصفحة.
  // لو سبته فاضي، زرار ماسنجر هيفتح صفحة الفيسبوك وتفاصيل الحجز بتتنسخ تلقائياً.
  messengerUsername: '',
  // لينك الانستجرام
  instagramUrl: 'https://www.instagram.com/teacherclub110',
  // لينك المكان على جوجل ماب (زرار "افتح الموقع على الخريطة")
  mapsUrl: 'https://maps.app.goo.gl/ZsRWKBtn649XNpX86',
  // (اختياري) لينك الخريطة المدمجة: من جوجل ماب > مشاركة > تضمين خريطة > انسخ الرابط اللي جوه src="..."
  mapEmbedUrl: '',
  // اسم المكان اللي الخريطة المدمجة بتدوّر عليه لو mapEmbedUrl فاضي
  mapQuery: 'نادي المعلمين بالجزيرة، القاهرة',
  // أرقام الحجز والاستعلام: أول رقم هو اللي عليه زرار واتساب والاتصال والحجز
  contacts: [
    { id: 'wael', name: { ar: 'أ/ وائل أبو العلا', en: 'Mr. Wael Abu El-Ela' }, phone: '01220002413' },
    { id: 'anwar', name: { ar: 'أ/ أحمد أنور', en: 'Mr. Ahmed Anwar' }, phone: '01222882725' },
  ],
  // قواعد الأسعار
  servicePct: 0.10,   // 10% خدمة على سعر العرض
  baseGuests: 100,    // العرض شامل 100 فرد
  extraPerson: 70,    // سعر الفرد الزيادة
};

/* =========================================================
   📋 البيانات (الأسعار من بوستر العروض)
   ========================================================= */
const INCLUDES = {
  kosha:   { ar: 'كوشة ستان بالورد', en: 'Satin & roses kosha (bridal stage)' },
  buffet:  { ar: 'البوفيه (جاتوه + بانيه + باتون ساليه + كانز)', en: 'Buffet (gâteau, chicken pané, bâtons salés, soft-drink cans)' },
  dj:      { ar: 'دي جي + فيديو', en: 'DJ + video' },
  cake3:   { ar: 'تورتة عروسة 3 دور', en: '3-tier wedding cake' },
  laser:   { ar: 'دانس فلور ليزر', en: 'Laser dance floor' },
  screens: { ar: 'شاشات عرض', en: 'Display screens' },
};

const VENUES = [
  {
    id: 'hall', type: 'indoor', price: 13000, img: 'hall-1', flyer: 'flyer-hall',
    name: { ar: 'قاعة المؤتمرات', en: 'Conference Hall' },
    tag: { ar: 'قاعة مغلقة', en: 'Indoor hall' },
    desc: {
      ar: 'قاعة أنيقة مغلقة بدانس فلور ليزر وشاشات عرض، وعرضها الأشمل فيه التورتة الـ 3 دور.',
      en: 'An elegant indoor hall with a laser dance floor and display screens. Its offer is the most complete, including a 3-tier cake.',
    },
    includes: ['kosha', 'cake3', 'buffet', 'laser', 'dj', 'screens'],
  },
  {
    id: 'garden', type: 'outdoor', price: 9000, img: 'garden-night-tables', flyer: 'flyer-garden',
    name: { ar: 'حديقة الأفراح', en: 'Wedding Garden' },
    tag: { ar: 'مكان مفتوح', en: 'Open-air garden' },
    desc: {
      ar: 'حديقة مفتوحة وسط الخضرة والنخيل، بإضاءة ليلية ونافورة وكوشة في الهوا الطلق.',
      en: 'An open-air garden among greenery and palm trees, with night lighting, a fountain and an outdoor kosha.',
    },
    includes: ['kosha', 'buffet', 'dj'],
  },
];

const ADDONS = [
  { id: 'pane',   cat: 'food',   icon: '🥪', price: 40,   unit: 'each',   pick: 'qty',
    name: { ar: 'ساندوتش بانيه', en: 'Chicken pané sandwich' } },
  { id: 'kofta',  cat: 'food',   icon: '🌯', price: 35,   unit: 'each',   pick: 'qty',
    name: { ar: 'ساندوتش كفتة', en: 'Kofta sandwich' } },
  { id: 'dinner', cat: 'food',   icon: '🍽️', price: 240,  unit: 'person', pick: 'qty',
    name: { ar: 'وجبة عشاء', en: 'Dinner meal' },
    note: { ar: 'ربع فرخة + كفتة + أرز بالخلطة + 3 سلطة + كايزر + مياه', en: 'Quarter chicken, kofta, rice, 3 salads, kaiser roll, water' } },
  { id: 'extra',  cat: 'extra', icon: '👥', price: 70,   unit: 'person', pick: 'none',
    name: { ar: 'الفرد الزيادة (فوق الـ 100)', en: 'Extra guest (above 100)' } },
  { id: 'cake26', cat: 'cake',   icon: '🎂', price: 350,  unit: 'each',   pick: 'qty',
    name: { ar: 'تورتة مقاس 26', en: 'Cake, size 26' } },
  { id: 'tier',   cat: 'cake',   icon: '🍰', price: null, unit: 'each',   pick: 'toggle',
    name: { ar: 'دور زيادة في التورتة', en: 'Extra cake tier' } },
  { id: 'zaffa',  cat: 'extra',   icon: '🥁', price: 2000, unit: 'once',   pick: 'toggle',
    name: { ar: 'زفة دمياطي', en: 'Dimyati zaffa (wedding procession)' } },
];

const GALLERY = [
  { src: 'hall-1',              cats: ['hall'],                   cap: { ar: 'قاعة المؤتمرات والدانس فلور', en: 'Conference hall & dance floor' } },
  { src: 'garden-night-arch',   cats: ['garden', 'night'],         cap: { ar: 'مدخل الحديقة بالإضاءة', en: 'The lit garden entrance arch' } },
  { src: 'kosha-night-3',       cats: ['garden', 'night', 'kosha'], cap: { ar: 'كوشة الحديقة بالليل', en: 'Garden kosha at night' } },
  { src: 'garden-day-wide',     cats: ['garden', 'day'],           cap: { ar: 'الحديقة بالنهار', en: 'The garden by day' } },
  { src: 'fountain-night',      cats: ['garden', 'night'],         cap: { ar: 'النافورة', en: 'The fountain' } },
  { src: 'kosha-night-led',     cats: ['garden', 'night', 'kosha'], cap: { ar: 'الكوشة على أرضية مضيئة', en: 'Kosha on an LED floor' } },
  { src: 'garden-night-tables', cats: ['garden', 'night'],         cap: { ar: 'ترابيزات الحديقة ليلاً', en: 'Garden tables at night' } },
  { src: 'kosha-day',           cats: ['garden', 'day', 'kosha'],  cap: { ar: 'الكوشة وسط الخضرة', en: 'Kosha among the greenery' } },
  { src: 'garden-night-ball',   cats: ['garden', 'night'],         cap: { ar: 'ديكور الحديقة ليلاً', en: 'Garden décor at night' } },
  { src: 'kosha-night-2',       cats: ['garden', 'night', 'kosha'], cap: { ar: 'تفاصيل الكوشة', en: 'Kosha details' } },
  { src: 'garden-day-aisle',    cats: ['garden', 'day'],           cap: { ar: 'ممر العروسة', en: 'The bridal aisle' } },
  { src: 'kosha-night-1',       cats: ['garden', 'night', 'kosha'], cap: { ar: 'الكوشة بالإضاءة', en: 'The lit kosha' } },
  { src: 'garden-day-tables',   cats: ['garden', 'day'],           cap: { ar: 'ترابيزات الحديقة', en: 'Garden tables' } },
  { src: 'kosha-day-2',         cats: ['garden', 'day', 'kosha'],  cap: { ar: 'الكوشة بالنهار', en: 'The kosha by day' } },
  { src: 'flyer-hall',          cats: ['flyer', 'hall'],           cap: { ar: 'بوستر عرض قاعة المؤتمرات', en: 'Conference hall offer poster' } },
  { src: 'flyer-garden',        cats: ['flyer', 'garden'],         cap: { ar: 'بوستر عرض حديقة الأفراح', en: 'Wedding garden offer poster' } },
];

// مقاسات الصور الصغيرة (عشان الصفحة متتهزش وهي بتحمّل)
const SIZES = {
  'flyer-garden': [458, 640], 'flyer-hall': [422, 640], 'fountain-night': [640, 360], 'garden-day-aisle': [640, 480],
  'garden-day-tables': [640, 480], 'garden-day-wide': [640, 480], 'garden-night-arch': [640, 360], 'garden-night-ball': [640, 360],
  'garden-night-tables': [640, 360], 'hall-1': [640, 480], 'kosha-day-2': [640, 480], 'kosha-day': [640, 480],
  'kosha-night-1': [640, 480], 'kosha-night-2': [480, 640], 'kosha-night-3': [640, 480], 'kosha-night-led': [640, 360],
};

// البوفيه اللي جوه العرض في المكانين
const BUFFET = [
  { icon: '🍰', name: { ar: 'جاتوه', en: 'Gâteau' } },
  { icon: '🍗', name: { ar: 'بانيه', en: 'Chicken pané' } },
  { icon: '🥨', name: { ar: 'باتون ساليه', en: 'Bâtons salés' } },
  { icon: '🥤', name: { ar: 'كانز', en: 'Soft-drink cans' } },
];

const RULES = [
  { icon: '🕖', t: { ar: 'مواعيد الحفلة', en: 'Event hours' }, d: { ar: 'الحفلة من 7 مساءً لحد 11 مساءً.', en: 'Events run from 7 PM to 11 PM.' } },
  { icon: '🚫', t: { ar: 'ممنوع الأسلحة', en: 'No weapons' }, d: { ar: 'ممنوع أي أسلحة (بارية أو صوت).', en: 'No weapons of any kind, including blank or sound guns.' } },
  { icon: '🥤', t: { ar: 'ممنوع الأكل من بره', en: 'No outside food' }, d: { ar: 'ممنوع إدخال أكل أو مشروبات من بره.', en: 'Outside food and drinks are not allowed.' } },
  { icon: '💰', t: { ar: 'العربون', en: 'Deposit' }, d: { ar: 'عند إلغاء الحجز لا يُرد العربون.', en: 'The deposit is not refunded if the booking is cancelled.' } },
  { icon: '📅', t: { ar: 'دفع الحساب', en: 'Full payment' }, d: { ar: 'الحساب بيتدفع بالكامل قبل ميعاد الحفلة بعشرة أيام.', en: 'The full amount is due 10 days before the event.' } },
  { icon: '🧾', t: { ar: 'الخدمة', en: 'Service charge' }, d: { ar: 'يضاف 10% خدمة على سعر العرض.', en: 'A 10% service charge is added to the offer price.' } },
];

const FAQ = [
  { q: { ar: 'إيه الفرق بين قاعة المؤتمرات وحديقة الأفراح؟', en: 'What is the difference between the Conference Hall and the Wedding Garden?' },
    a: { ar: 'قاعة المؤتمرات قاعة مغلقة وعرضها بـ 13,000 جنيه لـ 100 فرد، وشامل كوشة ستان بالورد وتورتة عروسة 3 دور وبوفيه ودانس فلور ليزر ودي جي وفيديو وشاشات عرض. حديقة الأفراح مكان مفتوح وعرضها بـ 9,000 جنيه لـ 100 فرد، وشامل البوفيه والكوشة والدي جي والفيديو.',
         en: 'The Conference Hall is indoor: its offer is 13,000 EGP for 100 guests and includes a satin & roses kosha, a 3-tier wedding cake, buffet, laser dance floor, DJ + video and display screens. The Wedding Garden is open-air: its offer is 9,000 EGP for 100 guests and includes the buffet, kosha, DJ and video.' } },
  { q: { ar: 'العرض لكام فرد؟ ولو المعازيم أكتر؟', en: 'How many guests does the offer cover? What if I have more?' },
    a: { ar: 'العرض شامل 100 فرد، وكل فرد زيادة بـ 70 جنيه. حاسبة الحجز في الموقع بتحسبها لك أوتوماتيك.', en: 'The offer covers 100 guests. Each extra guest is 70 EGP, and the booking calculator adds it automatically.' } },
  { q: { ar: 'هل السعر شامل الخدمة؟', en: 'Does the price include service?' },
    a: { ar: 'لأ، بيضاف 10% خدمة على سعر العرض.', en: 'No. A 10% service charge is added to the offer price.' } },
  { q: { ar: 'مواعيد الحفلة إيه؟', en: 'What are the event hours?' },
    a: { ar: 'الحفلة من 7 مساءً لحد 11 مساءً.', en: 'Events run from 7 PM to 11 PM.' } },
  { q: { ar: 'إزاي أحجز؟', en: 'How do I book?' },
    a: { ar: 'املا فورم الحجز في الموقع واختار المكان والتاريخ والإضافات، وبعدها ابعت الطلب على واتساب أو ماسنجر. أو كلّم أ/ وائل أبو العلا 01220002413 أو أ/ أحمد أنور 01222882725. الحجز بيتأكد مع إدارة النادي.',
         en: 'Fill in the booking form on this site with the venue, date and add-ons, then send it on WhatsApp or Messenger. Or call Mr. Wael Abu El-Ela on 01220002413 or Mr. Ahmed Anwar on 01222882725. The booking is confirmed by the club management.' } },
  { q: { ar: 'امتى أدفع باقي الحساب؟', en: 'When do I pay the rest?' },
    a: { ar: 'الحساب بيتدفع بالكامل قبل ميعاد الحفلة بعشرة أيام.', en: 'The full amount is due 10 days before the event.' } },
  { q: { ar: 'لو لغيت الحجز، العربون بيرجع؟', en: 'If I cancel, is the deposit refunded?' },
    a: { ar: 'لأ، عند الإلغاء العربون مش بيرجع.', en: 'No, the deposit is not refunded on cancellation.' } },
  { q: { ar: 'أقدر أدخل أكل أو مشروبات من بره؟', en: 'Can I bring outside food or drinks?' },
    a: { ar: 'لأ، ممنوع إدخال أكل أو مشروبات من بره. تقدر تضيف وجبات عشا وساندوتشات من الإضافات.', en: 'No, outside food and drinks are not allowed. You can add dinner meals and sandwiches from the add-ons.' } },
  { q: { ar: 'في وجبات عشا؟', en: 'Are dinner meals available?' },
    a: { ar: 'أيوه، وجبة العشا بـ 240 جنيه للفرد: ربع فرخة + كفتة + أرز بالخلطة + 3 سلطة + كايزر + زجاجة مياه.', en: 'Yes. The dinner meal is 240 EGP per person: quarter chicken, kofta, rice with khalta, 3 salads, a kaiser roll and a bottle of water.' } },
  { q: { ar: 'إيه الإضافات المتاحة؟', en: 'Which add-ons are available?' },
    a: { ar: 'ساندوتش بانيه 40 جنيه، ساندوتش كفتة 35 جنيه، الفرد الزيادة 70 جنيه، تورتة مقاس 26 بـ 350 جنيه، زفة دمياطي 2,000 جنيه، والدور الزيادة في التورتة سعره بالاتفاق مع الإدارة.',
         en: 'Chicken pané sandwich 40 EGP, kofta sandwich 35 EGP, extra guest 70 EGP, size-26 cake 350 EGP, Dimyati zaffa 2,000 EGP. The price of an extra cake tier is agreed with the management.' } },
];

const EVENT_TYPES = [
  { id: 'wedding',    ar: 'فرح', en: 'Wedding' },
  { id: 'katb',       ar: 'كتب كتاب', en: 'Katb kitab (marriage contract)' },
  { id: 'engagement', ar: 'خطوبة', en: 'Engagement' },
  { id: 'birthday',   ar: 'عيد ميلاد', en: 'Birthday' },
  { id: 'other',      ar: 'مناسبة أخرى', en: 'Other occasion' },
];

/* =========================================================
   🌐 الترجمة (العربي مأخوذ من الصفحة نفسها)
   ========================================================= */
const EN = {
  skip: 'Skip to content', brandName: 'Teachers Club', brandSub: 'Gezira Halls',
  navVenues: 'Venues', navGallery: 'Gallery', navPrices: 'Prices & menu', navBooking: 'Booking', navFaq: 'FAQ', navContact: 'Contact',
  bookNow: 'Book now', search: 'Search', theme: 'Dark mode', menu: 'Menu', waUs: 'Chat on WhatsApp',
  heroKicker: 'Teachers Club · Gezira', heroTitle: 'The night of a lifetime,<br>in a place worthy of it',
  heroText: 'The Conference Hall and the Wedding Garden, with complete offers for 100 guests: kosha, buffet, DJ and video.',
  heroBook: 'Book your date', heroPrices: 'See the venues & prices',
  venuesKicker: 'The venues', venuesTitle: 'Two venues, pick your favourite', venuesSub: 'The special 100-guest offer at both venues, plus a 10% service charge.',
  galleryKicker: 'Gallery', galleryTitle: 'By day and by night',
  fAll: 'All', gHall: 'Conference Hall', gGarden: 'Wedding Garden', gKosha: 'Kosha', gNight: 'Night', gDay: 'Day',
  pricesKicker: 'Prices & menu', pricesTitle: 'All the prices in one place', pricesSub: 'These add-ons apply at both venues. Pick them while booking and see the total right away.',
  addonSearchPh: 'Search the menu…', fFood: 'Food', fCake: 'Cake', fExtra: 'Extras', noResults: 'No results… try another word.',
  mealKicker: 'Dinner meal', egpPer: 'EGP per person', mealItems: 'Quarter chicken + kofta + rice with khalta + 3 salads + kaiser roll + bottle of water',
  buffetTitle: 'Buffet included in the offer', buffetNote: 'At both venues, within the 100-guest offer.', postersTitle: 'Offer posters',
  bookingKicker: 'Booking', bookingTitle: 'Estimate your party and send the request',
  bookingSub: 'Fill in the details to see an estimated price instantly, then send the request on WhatsApp or Messenger and the management confirms with you.',
  chooseVenue: 'Choose the venue', detailsLegend: 'Event details', addonsLegend: 'Add-ons (optional)', youLegend: 'Your details',
  fDate: 'Event date', errDate: 'Choose an upcoming date', fType: 'Occasion', fGuests: 'Number of guests',
  guestsHint: 'The offer covers 100 guests; each extra guest is 70 EGP.',
  fName: 'Name', phName: 'Your full name', errName: 'Please enter your name',
  fPhone: 'Mobile number', errPhone: 'Enter a valid Egyptian mobile number (11 digits)',
  fContact: 'Send the request to', fNotes: 'Notes', phNotes: 'Anything else…',
  summaryTitle: 'Booking summary', total: 'Estimated total', summaryNote: 'This is an estimate. The final price and date are confirmed with the club management.',
  sendWa: 'Send booking on WhatsApp', sendMs: 'Send on Messenger', copyDetails: 'Copy details',
  rulesKicker: 'Before you book', rulesTitle: 'Important instructions',
  faqKicker: 'FAQ', faqTitle: 'Got a question?', faqSearchPh: 'Search the questions…',
  contactKicker: 'Bookings & enquiries', contactTitle: 'Call us and we will arrange everything',
  addrTitle: 'Teachers Club, Gezira', addrText: 'Gezira, Cairo', directions: 'Open location on the map',
  footerName: 'Teachers Club Halls, Gezira', footerText: 'Conference Hall • Wedding Garden', rights: 'All rights reserved.',
  searchPh: 'Search for a venue, price, add-on, question…', searchHint: 'Try: kosha, cake, 13000, deposit, DJ',
};

// نصوص بتتولد من الجافاسكربت
const UI = {
  ar: {
    egp: 'جنيه', egpShort: 'ج', perPerson: 'للفرد', each: 'للواحد', once: 'مرة واحدة', onRequest: 'بالاتفاق',
    offer100: 'عرض الـ 100 فرد', plusService: '+10% خدمة', includes: 'العرض يشمل',
    bookThis: 'احجز المكان ده', photos: 'الصور', poster: 'بوستر العرض',
    feature: 'المميزات', price: 'سعر العرض', service: 'الخدمة', extraGuest: 'الفرد الزيادة', hours: 'المواعيد', hoursVal: '7 م – 11 م',
    sVenue: 'المكان', sDate: 'التاريخ', sGuests: 'المعازيم', sBase: 'سعر العرض (100 فرد)', sService: 'خدمة 10%', sExtra: 'أفراد زيادة',
    sAddons: 'الإضافات', none: 'مفيش', notSet: '—',
    call: 'اتصال', whatsapp: 'واتساب', bookingContact: 'للحجز والاستعلام',
    fb: 'فيسبوك', ig: 'انستجرام', ms: 'ماسنجر', share: 'شارك الموقع',
    copied: 'اتنسخت تفاصيل الحجز ✓', copiedMs: 'اتنسخت تفاصيل الحجز، الصقها في رسالة ماسنجر ✓', linkCopied: 'اتنسخ لينك الموقع ✓',
    fixErrors: 'من فضلك كمّل البيانات المطلوبة', opening: 'بنفتح واتساب…',
    greet: 'السلام عليكم، عايز أستفسر عن حجز قاعات نادي المعلمين بالجزيرة',
    msgHead: 'السلام عليكم، عايز أحجز في قاعات نادي المعلمين بالجزيرة 🌸',
    mVenue: 'المكان', mType: 'المناسبة', mDate: 'التاريخ', mGuests: 'عدد المعازيم', mAddons: 'الإضافات', mNotes: 'ملاحظات',
    mName: 'الاسم', mPhone: 'الموبايل', mTotal: 'الإجمالي التقريبي من الموقع', mFoot: '(الطلب مبعوت من موقع القاعات)',
    rHall: 'قاعة', rAddon: 'إضافة', rFaq: 'سؤال', rRule: 'تعليمات', rContact: 'تواصل', rSection: 'قسم',
    pageTitle: 'قاعات نادي المعلمين بالجزيرة | قاعة المؤتمرات وحديقة الأفراح',
    seeAll: 'شوف كل الصور ({n})', showLess: 'اعرض صور أقل', viewPhotos: 'الصور', forGuests: 'لـ 100 فرد + 10% خدمة',
    askDate: 'اسأل لو الميعاد فاضي', soonWarn: 'الميعاد ده قريب: الحساب بيتدفع كامل قبل الحفلة بـ 10 أيام، فاتأكد مع الإدارة الأول.',
    askMsg: 'السلام عليكم، عايز أعرف لو {venue} فاضية يوم {date}؟', pickDate: 'اختار التاريخ الأول',
    langBtn: 'EN', themeDark: 'الوضع الليلي', themeLight: 'الوضع النهاري',
  },
  en: {
    egp: 'EGP', egpShort: 'EGP', perPerson: 'per person', each: 'each', once: 'one time', onRequest: 'on request',
    offer100: '100-guest offer', plusService: '+10% service', includes: 'The offer includes',
    bookThis: 'Book this venue', photos: 'Photos', poster: 'Offer poster',
    feature: 'Feature', price: 'Offer price', service: 'Service', extraGuest: 'Extra guest', hours: 'Hours', hoursVal: '7 PM – 11 PM',
    sVenue: 'Venue', sDate: 'Date', sGuests: 'Guests', sBase: 'Offer price (100 guests)', sService: '10% service', sExtra: 'Extra guests',
    sAddons: 'Add-ons', none: 'None', notSet: '—',
    call: 'Call', whatsapp: 'WhatsApp', bookingContact: 'Bookings & enquiries',
    fb: 'Facebook', ig: 'Instagram', ms: 'Messenger', share: 'Share site',
    copied: 'Booking details copied ✓', copiedMs: 'Booking details copied, paste them in Messenger ✓', linkCopied: 'Site link copied ✓',
    fixErrors: 'Please complete the required fields', opening: 'Opening WhatsApp…',
    greet: 'Hello, I would like to ask about booking the Teachers Club halls in Gezira',
    msgHead: 'Hello, I would like to book at the Teachers Club halls, Gezira 🌸',
    mVenue: 'Venue', mType: 'Occasion', mDate: 'Date', mGuests: 'Guests', mAddons: 'Add-ons', mNotes: 'Notes',
    mName: 'Name', mPhone: 'Mobile', mTotal: 'Estimated total from the website', mFoot: '(Sent from the halls website)',
    rHall: 'Venue', rAddon: 'Add-on', rFaq: 'Question', rRule: 'Rule', rContact: 'Contact', rSection: 'Section',
    pageTitle: 'Teachers Club Halls, Gezira | Conference Hall & Wedding Garden',
    seeAll: 'See all photos ({n})', showLess: 'Show fewer photos', viewPhotos: 'Photos', forGuests: 'for 100 guests + 10% service',
    askDate: 'Ask if the date is free', soonWarn: 'This date is close: full payment is due 10 days before the event, so check with the management first.',
    askMsg: 'Hello, is the {venue} available on {date}?', pickDate: 'Choose the date first',
    langBtn: 'ع', themeDark: 'Dark mode', themeLight: 'Light mode',
  },
};

/* =========================================================
   🧰 أدوات مساعدة
   ========================================================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } },
};
let lang = 'ar';
const AR = {};
const u = (k) => UI[lang][k];
const L = (o) => (o ? o[lang] ?? o.ar : '');
const fmt = (n) => Number(n).toLocaleString('en-US');
const money = (n) => (n == null ? u('onRequest') : `${fmt(n)} ${u('egp')}`);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const img = (name, small) => `assets/img/${name}${small ? '-sm' : ''}.jpg`;
const waNumber = (p) => '2' + String(p).replace(/\D/g, '').replace(/^2?0?/, '0');
const waLink = (p, text) => `https://wa.me/${waNumber(p)}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

// تطبيع النص للبحث (عربي + إنجليزي + أرقام)
function norm(s) {
  return String(s || '')
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
    .replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
    .replace(/(\d),(?=\d{3})/g, '$1')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
function matches(text, q) {
  const t = norm(text);
  return norm(q).split(' ').filter(Boolean).every((w) => t.includes(w));
}
// يلوّن الكلمة اللي بيتدور عليها (للنص العادي)
function highlight(text, q) {
  const safe = esc(text);
  const words = String(q || '').trim().split(/\s+/).filter((w) => w.length > 1);
  if (!words.length) return safe;
  const re = new RegExp(`(${words.map((w) => esc(w).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi');
  return safe.replace(re, '<mark>$1</mark>');
}

let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('is-show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('is-show'), 3200);
}

async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); return true; }
  } catch (e) { /* fallback */ }
  const ta = document.createElement('textarea');
  ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
  document.body.appendChild(ta); ta.select();
  let ok = false;
  try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
  ta.remove();
  return ok;
}

function openExternal(url) {
  const w = window.open(url, '_blank', 'noopener');
  if (!w) location.href = url;
}

/* =========================================================
   🌗 الوضع الليلي
   ========================================================= */
function applyTheme(t) {
  document.documentElement.setAttribute('data-theme', t);
  const meta = $('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', t === 'dark' ? '#0c1311' : '#0f5a45');
  const btn = $('#themeBtn');
  if (btn) btn.setAttribute('aria-label', t === 'dark' ? u('themeLight') : u('themeDark'));
}

/* =========================================================
   🌐 اللغة
   ========================================================= */
function captureArabic() {
  $$('[data-i18n]').forEach((el) => { const k = el.dataset.i18n; if (!(k in AR)) AR[k] = el.innerHTML; });
  $$('[data-i18n-ph]').forEach((el) => { const k = el.dataset.i18nPh; if (!(k in AR)) AR[k] = el.getAttribute('placeholder'); });
  $$('[data-i18n-aria]').forEach((el) => { const k = el.dataset.i18nAria; if (!(k in AR)) AR[k] = el.getAttribute('aria-label'); });
}
const T = (k) => (lang === 'en' ? EN[k] ?? AR[k] : AR[k]);

function applyLang(l) {
  lang = l === 'en' ? 'en' : 'ar';
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === 'ar' ? 'rtl' : 'ltr';
  $$('[data-i18n]').forEach((el) => { el.innerHTML = T(el.dataset.i18n); });
  $$('[data-i18n-ph]').forEach((el) => el.setAttribute('placeholder', T(el.dataset.i18nPh)));
  $$('[data-i18n-aria]').forEach((el) => el.setAttribute('aria-label', T(el.dataset.i18nAria)));
  document.title = u('pageTitle');
  $('#langBtn').textContent = u('langBtn');
  $('#langBtn').setAttribute('aria-label', lang === 'ar' ? 'English' : 'العربية');
  store.set('tc-lang', lang);
  applyTheme(html.getAttribute('data-theme'));
  renderAll();
}

/* =========================================================
   🏛️ القاعات + المقارنة
   ========================================================= */
function renderVenues() {
  $('#venuesGrid').innerHTML = VENUES.map((v) => {
    const count = GALLERY.filter((g) => g.cats.includes(v.id) && !g.cats.includes('flyer')).length;
    return `
    <article class="venue reveal is-in" id="venue-${v.id}">
      <div class="venue__media" data-venue-photos="${v.id}" role="button" tabindex="0" aria-label="${esc(L(v.name))} – ${esc(u('viewPhotos'))}">
        <img src="${img(v.img)}" srcset="${img(v.img, true)} 640w, ${img(v.img)} 1400w" sizes="(max-width: 860px) 100vw, 600px" alt="${esc(L(v.name))}" loading="lazy" decoding="async">
        <div class="venue__overlay">
          <div><span class="venue__type">${esc(L(v.tag))}</span><h3 class="venue__name">${esc(L(v.name))}</h3></div>
          ${count > 1 ? `<span class="venue__photos">📷 ${count}</span>` : ''}
        </div>
      </div>
      <div class="venue__body">
        <div class="venue__price"><strong>${fmt(v.price)}</strong><span>${u('egp')} · ${u('forGuests')}</span></div>
        <p class="venue__desc">${esc(L(v.desc))}</p>
        <ul class="venue__includes">${v.includes.map((k) => `<li>${esc(L(INCLUDES[k]))}</li>`).join('')}</ul>
        <div class="venue__actions">
          <button class="btn btn--gold" type="button" data-book-venue="${v.id}">${u('bookThis')}</button>
          <button class="btn btn--outline" type="button" data-venue-photos="${v.id}">${u('viewPhotos')}</button>
        </div>
      </div>
    </article>`;
  }).join('');
}

/* =========================================================
   ➕ الإضافات
   ========================================================= */
const addonView = { filter: 'all', q: '' };
const unitLabel = (a) => (a.unit === 'person' ? u('perPerson') : a.unit === 'once' ? u('once') : a.unit === 'each' && a.price != null ? u('each') : '');

function renderAddons() {
  const q = addonView.q;
  const list = ADDONS.filter((a) => (addonView.filter === 'all' || a.cat === addonView.filter)
    && (!q || matches(`${a.name.ar} ${a.name.en} ${a.note ? a.note.ar + ' ' + a.note.en : ''} ${a.price ?? ''}`, q)));
  $('#addonsList').innerHTML = list.map((a) => `
    <li id="addon-${a.id}">
      <span class="menu-list__icon" aria-hidden="true">${a.icon}</span>
      <span class="menu-list__name">${highlight(L(a.name), q)}${a.note ? `<small>${highlight(L(a.note), q)}</small>` : ''}</span>
      <span class="menu-list__dots" aria-hidden="true"></span>
      <span class="menu-list__price">${a.price == null ? u('onRequest') : `${fmt(a.price)}<small>${u('egp')} ${unitLabel(a)}</small>`}</span>
    </li>`).join('');
  $('#addonsEmpty').hidden = list.length > 0;
}

function renderBuffet() {
  $('#buffetList').innerHTML = BUFFET.map((b) => `<li><span aria-hidden="true">${b.icon}</span>${esc(L(b.name))}</li>`).join('');
  $('#posters').innerHTML = VENUES.map((v) => `
    <button class="poster" type="button" data-poster="${v.flyer}">
      <img src="${img(v.flyer, true)}" alt="${esc(u('poster'))} – ${esc(L(v.name))}" loading="lazy">
      <span>${esc(L(v.name))}</span>
    </button>`).join('');
}

/* =========================================================
   🖼️ الصور + عارض الصور
   ========================================================= */
const galleryView = { filter: 'all', expanded: false };
const GALLERY_LIMIT = 9;
let lbList = [];
let lbIndex = 0;

function galleryItems(filter) {
  const photos = GALLERY.filter((g) => !g.cats.includes('flyer'));
  return filter === 'all' ? photos : photos.filter((g) => g.cats.includes(filter));
}

function renderGallery() {
  const all = galleryItems(galleryView.filter);
  const list = galleryView.expanded ? all : all.slice(0, GALLERY_LIMIT);
  const more = $('#galleryMore');
  more.hidden = all.length <= GALLERY_LIMIT;
  more.textContent = galleryView.expanded ? u('showLess') : u('seeAll').replace('{n}', all.length);
  $('#galleryGrid').innerHTML = list.map((g, i) => `
    <figure class="g-item" data-g-index="${i}" tabindex="0" role="button" aria-label="${esc(L(g.cap))}">
      <img src="${img(g.src, true)}" alt="${esc(L(g.cap))}" width="${(SIZES[g.src] || [640, 480])[0]}" height="${(SIZES[g.src] || [640, 480])[1]}" loading="lazy" decoding="async">
      <figcaption>${esc(L(g.cap))}</figcaption>
    </figure>`).join('');
}

function openLightbox(list, index) {
  lbList = list;
  lbIndex = index;
  $('#lightbox').hidden = false;
  document.body.classList.add('no-scroll');
  showLb();
  $('#lbClose').focus();
}
function showLb() {
  const g = lbList[lbIndex];
  if (!g) return;
  const im = $('#lbImg');
  im.src = img(g.src);
  im.alt = L(g.cap);
  $('#lbCaption').textContent = L(g.cap);
  $('#lbCount').textContent = `${lbIndex + 1} ${lang === 'ar' ? 'من' : 'of'} ${lbList.length}`;
  const multi = lbList.length > 1;
  $('#lbPrev').hidden = !multi;
  $('#lbNext').hidden = !multi;
  // تحميل الصورة اللي بعدها مسبقاً
  const nxt = lbList[(lbIndex + 1) % lbList.length];
  if (nxt) { const pre = new Image(); pre.src = img(nxt.src); }
}
function stepLb(d) { lbIndex = (lbIndex + d + lbList.length) % lbList.length; showLb(); }
function closeLightbox() { $('#lightbox').hidden = true; document.body.classList.remove('no-scroll'); }

/* =========================================================
   📝 الحجز + الحاسبة
   ========================================================= */
const booking = {
  venue: 'hall',
  qty: { pane: 0, kofta: 0, dinner: 0, cake26: 0 },
  on: { tier: false, zaffa: false },
};

function renderBookingPickers() {
  $('#venuePick').innerHTML = VENUES.map((v) => `
    <label class="venue-opt">
      <input type="radio" name="venue" value="${v.id}" ${booking.venue === v.id ? 'checked' : ''}>
      <span class="venue-opt__card">
        <img src="${img(v.img, true)}" alt="" loading="lazy">
        <span><strong>${esc(L(v.name))}</strong><small>${fmt(v.price)} ${u('egp')}</small></span>
      </span>
    </label>`).join('');

  const typeSel = $('#fType');
  const typeVal = typeSel.value || store.get('tc-type', 'wedding');
  typeSel.innerHTML = EVENT_TYPES.map((t) => `<option value="${t.id}">${esc(t[lang])}</option>`).join('');
  typeSel.value = typeVal;

  const cSel = $('#fContact');
  const cVal = cSel.value || CONFIG.contacts[0].id;
  cSel.innerHTML = CONFIG.contacts.map((c, i) => `<option value="${c.id}">${esc(L(c.name))} (${c.phone})</option>`).join('');
  cSel.value = cVal;

  $('#addonPick').innerHTML = ADDONS.filter((a) => a.pick !== 'none').map((a) => `
    <div class="addon-row">
      <div class="addon-row__info">
        <span aria-hidden="true">${a.icon}</span>
        <span><strong>${esc(L(a.name))}</strong><small>${a.price == null ? u('onRequest') : `${fmt(a.price)} ${u('egp')} ${unitLabel(a)}`}</small></span>
      </div>
      ${a.pick === 'qty' ? `
        <div class="stepper stepper--sm">
          <button type="button" data-addon-step="${a.id}" data-d="-1" aria-label="−">−</button>
          <input type="number" min="0" max="2000" inputmode="numeric" data-addon-qty="${a.id}" value="${booking.qty[a.id]}" aria-label="${esc(L(a.name))}">
          <button type="button" data-addon-step="${a.id}" data-d="1" aria-label="+">+</button>
        </div>` : `
        <label class="switch"><input type="checkbox" data-addon-toggle="${a.id}" ${booking.on[a.id] ? 'checked' : ''} aria-label="${esc(L(a.name))}"><span></span></label>`}
    </div>`).join('');
}

function guests() {
  const n = parseInt($('#fGuestsInput').value, 10);
  return Number.isFinite(n) && n > 0 ? Math.min(n, 2000) : CONFIG.baseGuests;
}

function calc() {
  const v = VENUES.find((x) => x.id === booking.venue) || VENUES[0];
  const g = guests();
  const base = v.price;
  const service = Math.round(base * CONFIG.servicePct);
  const extraN = Math.max(0, g - CONFIG.baseGuests);
  const extra = extraN * CONFIG.extraPerson;
  const lines = [];
  let addonsTotal = 0;
  ADDONS.forEach((a) => {
    if (a.pick === 'qty' && booking.qty[a.id] > 0) {
      const cost = a.price * booking.qty[a.id];
      addonsTotal += cost;
      lines.push({ a, label: `${L(a.name)} × ${booking.qty[a.id]}`, cost });
    }
    if (a.pick === 'toggle' && booking.on[a.id]) {
      if (a.price != null) addonsTotal += a.price;
      lines.push({ a, label: L(a.name), cost: a.price });
    }
  });
  return { v, g, base, service, extraN, extra, lines, total: base + service + extra + addonsTotal };
}

function formatDate(val) {
  if (!val) return u('notSet');
  const d = new Date(`${val}T12:00:00`);
  if (Number.isNaN(d.getTime())) return val;
  try {
    return d.toLocaleDateString(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  } catch (e) { return val; }
}

function renderSummary() {
  const c = calc();
  const row = (dt, dd) => `<div><dt>${dt}</dt><dd>${dd}</dd></div>`;
  let html = row(u('sVenue'), esc(L(c.v.name)))
    + row(u('sDate'), esc(formatDate($('#fDate').value)))
    + row(u('sGuests'), fmt(c.g))
    + '<div class="sep"></div>'
    + row(u('sBase'), `${fmt(c.base)} ${u('egp')}`)
    + row(u('sService'), `${fmt(c.service)} ${u('egp')}`);
  if (c.extraN) html += row(`${u('sExtra')} (${fmt(c.extraN)} × ${CONFIG.extraPerson})`, `${fmt(c.extra)} ${u('egp')}`);
  c.lines.forEach((l) => { html += row(esc(l.label), l.cost == null ? u('onRequest') : `${fmt(l.cost)} ${u('egp')}`); });
  $('#summaryList').innerHTML = html;
  $('#summaryTotal').textContent = `${fmt(c.total)} ${u('egp')}`;
  const dv = $('#fDate').value;
  const warn = $('#dateWarn');
  warn.hidden = !(dv && dv >= todayISO(1) && dv < todayISO(10));
  warn.textContent = u('soonWarn');
  $('#askDate').querySelector('span').textContent = u('askDate');
  saveDraft();
}

function normalizePhone(p) {
  let d = String(p || '').replace(/[٠-٩]/g, (x) => '٠١٢٣٤٥٦٧٨٩'.indexOf(x)).replace(/\D/g, '');
  if (d.startsWith('0020')) d = d.slice(4);
  else if (d.startsWith('20') && d.length === 12) d = d.slice(2);
  if (d.length === 10 && d.startsWith('1')) d = '0' + d;
  return d;
}

function validate() {
  let ok = true;
  const set = (id, bad) => { $(id).closest('.field').classList.toggle('is-invalid', bad); if (bad) ok = false; };
  set('#fName', $('#fName').value.trim().length < 2);
  set('#fPhone', !/^01[0125]\d{8}$/.test(normalizePhone($('#fPhone').value)));
  const dv = $('#fDate').value;
  set('#fDate', !dv || dv < todayISO(1));
  if (!ok) {
    toast(u('fixErrors'));
    const first = $('.field.is-invalid input');
    if (first) first.focus();
  }
  return ok;
}

function buildMessage() {
  const c = calc();
  const type = EVENT_TYPES.find((t) => t.id === $('#fType').value) || EVENT_TYPES[0];
  const addons = c.lines.length
    ? c.lines.map((l) => `   - ${l.label}${l.cost == null ? ` (${u('onRequest')})` : ''}`).join('\n')
    : `   ${u('none')}`;
  const notes = $('#fNotes').value.trim();
  return [
    u('msgHead'),
    '',
    `• ${u('mVenue')}: ${L(c.v.name)} (${u('offer100')})`,
    `• ${u('mType')}: ${type[lang]}`,
    `• ${u('mDate')}: ${formatDate($('#fDate').value)}`,
    `• ${u('mGuests')}: ${c.g}`,
    `• ${u('mAddons')}:`,
    addons,
    notes ? `• ${u('mNotes')}: ${notes}` : null,
    '',
    `• ${u('mName')}: ${$('#fName').value.trim()}`,
    `• ${u('mPhone')}: ${normalizePhone($('#fPhone').value)}`,
    '',
    `💰 ${u('mTotal')}: ${fmt(c.total)} ${u('egp')}`,
    u('mFoot'),
  ].filter((x) => x !== null).join('\n');
}

function selectedContact() {
  return CONFIG.contacts.find((c) => c.id === $('#fContact').value) || CONFIG.contacts[0];
}

function todayISO(addDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + addDays);
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function saveDraft() {
  store.set('tc-draft', JSON.stringify({
    venue: booking.venue, qty: booking.qty, on: booking.on,
    name: $('#fName').value, phone: $('#fPhone').value, date: $('#fDate').value,
    guests: $('#fGuestsInput').value, notes: $('#fNotes').value, type: $('#fType').value, contact: $('#fContact').value,
  }));
}
function loadDraft() {
  try {
    const d = JSON.parse(store.get('tc-draft', 'null'));
    if (!d) return;
    if (VENUES.some((v) => v.id === d.venue)) booking.venue = d.venue;
    Object.keys(booking.qty).forEach((k) => { booking.qty[k] = Math.max(0, parseInt(d.qty?.[k], 10) || 0); });
    Object.keys(booking.on).forEach((k) => { booking.on[k] = !!d.on?.[k]; });
    $('#fName').value = d.name || '';
    $('#fPhone').value = d.phone || '';
    if (d.date && d.date >= todayISO(1)) $('#fDate').value = d.date;
    if (d.guests) $('#fGuestsInput').value = d.guests;
    $('#fNotes').value = d.notes || '';
    if (d.type) store.set('tc-type', d.type);
    if (d.contact) $('#fContact').dataset.pending = d.contact;
  } catch (e) { /* ignore */ }
}

function bindBooking() {
  const form = $('#bookingForm');
  $('#fDate').min = todayISO(1);

  form.addEventListener('change', (e) => {
    const t = e.target;
    if (t.name === 'venue') booking.venue = t.value;
    if (t.dataset.addonToggle) booking.on[t.dataset.addonToggle] = t.checked;
    if (t.dataset.addonQty) booking.qty[t.dataset.addonQty] = Math.max(0, Math.min(2000, parseInt(t.value, 10) || 0));
    if (t.closest('.field')) t.closest('.field').classList.remove('is-invalid');
    renderSummary();
  });
  form.addEventListener('input', (e) => {
    const t = e.target;
    if (t.dataset.addonQty) booking.qty[t.dataset.addonQty] = Math.max(0, Math.min(2000, parseInt(t.value, 10) || 0));
    if (t.closest('.field')) t.closest('.field').classList.remove('is-invalid');
    renderSummary();
  });
  form.addEventListener('click', (e) => {
    const s = e.target.closest('[data-addon-step]');
    if (s) {
      const id = s.dataset.addonStep;
      booking.qty[id] = Math.max(0, Math.min(2000, booking.qty[id] + Number(s.dataset.d)));
      const inp = $(`[data-addon-qty="${id}"]`);
      if (inp) inp.value = booking.qty[id];
      renderSummary();
    }
    const g = e.target.closest('.stepper[data-for] [data-step]');
    if (g) {
      const inp = $('#fGuestsInput');
      inp.value = Math.max(1, Math.min(2000, guests() + Number(g.dataset.step)));
      renderSummary();
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate()) return;
    toast(u('opening'));
    openExternal(waLink(selectedContact().phone, buildMessage()));
  });

  $('#sendMessenger').addEventListener('click', () => {
    if (!validate()) return;
    const msg = buildMessage();
    const url = CONFIG.messengerUsername
      ? `https://m.me/${encodeURIComponent(CONFIG.messengerUsername)}?text=${encodeURIComponent(msg)}`
      : CONFIG.facebookUrl;
    copyText(msg).then((ok) => { if (ok) toast(u('copiedMs')); });
    openExternal(url);
  });

  $('#askDate').addEventListener('click', () => {
    const dv = $('#fDate').value;
    const bad = !dv || dv < todayISO(1);
    $('#fDate').closest('.field').classList.toggle('is-invalid', bad);
    if (bad) { toast(u('pickDate')); $('#fDate').focus(); return; }
    const v = VENUES.find((x) => x.id === booking.venue) || VENUES[0];
    const msg = u('askMsg').replace('{venue}', L(v.name)).replace('{date}', formatDate(dv));
    openExternal(waLink(selectedContact().phone, msg));
  });

  $('#copyBooking').addEventListener('click', async () => {
    if (!validate()) return;
    if (await copyText(buildMessage())) toast(u('copied'));
  });
}

function selectVenueForBooking(id) {
  booking.venue = id;
  const r = $(`#venuePick input[value="${id}"]`);
  if (r) r.checked = true;
  renderSummary();
  $('#booking').scrollIntoView({ behavior: 'smooth' });
}

/* =========================================================
   📜 التعليمات + الأسئلة
   ========================================================= */
function renderRules() {
  $('#rulesGrid').innerHTML = RULES.map((r, i) => `
    <li id="rule-${i}">
      <span class="rules__icon" aria-hidden="true">${r.icon}</span>
      <div><strong>${esc(L(r.t))}</strong><p>${esc(L(r.d))}</p></div>
    </li>`).join('');
}

const faqView = { q: '' };
function renderFaq() {
  const q = faqView.q;
  const open = new Set($$('#faqList details[open]').map((d) => d.id));
  const items = FAQ.map((f, i) => ({ f, i })).filter(({ f }) => !q || matches(`${f.q.ar} ${f.a.ar} ${f.q.en} ${f.a.en}`, q));
  $('#faqList').innerHTML = items.map(({ f, i }) => `
    <details id="faq-${i}" ${q || open.has(`faq-${i}`) ? 'open' : ''}>
      <summary>${highlight(L(f.q), q)}</summary>
      <div class="faq__a">${highlight(L(f.a), q)}</div>
    </details>`).join('');
  $('#faqEmpty').hidden = items.length > 0;
}

/* =========================================================
   📞 التواصل + السوشيال + الخريطة
   ========================================================= */
const ICONS = {
  fb: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v9h4v-9h3l.5-4h-3.5V8.9c0-.6.3-.9.9-.9z"/></svg>',
  ig: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 7.3A4.7 4.7 0 1 0 16.7 12 4.7 4.7 0 0 0 12 7.3zm0 7.7a3 3 0 1 1 3-3 3 3 0 0 1-3 3zm6-7.9a1.1 1.1 0 1 1-1.1-1.1A1.1 1.1 0 0 1 18 7.1zM21.9 8.2a6.4 6.4 0 0 0-1.7-4.5 6.4 6.4 0 0 0-4.5-1.7C14 2 10 2 8.3 2a6.4 6.4 0 0 0-4.6 1.7A6.4 6.4 0 0 0 2 8.2C2 10 2 14 2 15.8a6.4 6.4 0 0 0 1.7 4.5 6.4 6.4 0 0 0 4.6 1.7c1.7.1 5.7.1 7.4 0a6.4 6.4 0 0 0 4.5-1.7 6.4 6.4 0 0 0 1.7-4.5c.1-1.8.1-5.8 0-7.6zm-2.2 9.4a3 3 0 0 1-1.7 1.7c-1.2.5-4 .4-5.3.4s-4.1.1-5.3-.4a3 3 0 0 1-1.7-1.7c-.5-1.2-.4-4-.4-5.3s-.1-4.1.4-5.3A3 3 0 0 1 6.7 5c1.2-.5 4-.4 5.3-.4s4.1-.1 5.3.4a3 3 0 0 1 1.7 1.7c.5 1.2.4 4 .4 5.3s.1 4.1-.4 5.3z"/></svg>',
  ms: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.4 2 2 6.1 2 11.7c0 2.9 1.2 5.5 3.3 7.3V22l3-1.7c1.1.3 2.4.5 3.7.5 5.6 0 10-4.1 10-9.7S17.6 2 12 2zm1 13-2.6-2.7-5 2.7 5.5-5.8 2.6 2.7 4.9-2.7L13 15z"/></svg>',
  share: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>',
  phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
  wa: '<svg viewBox="0 0 24 24" aria-hidden="true" style="fill:currentColor;stroke:none"><path d="M20.5 3.5A11 11 0 0 0 3.2 17.3L2 22l4.8-1.2A11 11 0 0 0 20.5 3.5zM12 20.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-2.9.8.8-2.8-.2-.3A8.2 8.2 0 1 1 12 20.2z"/></svg>',
};

function renderContact() {
  $('#contactCards').innerHTML = CONFIG.contacts.map((c, i) => `
    <div class="person${i ? ' person--second' : ' person--main'}" id="contact-${c.id}">
      <div class="person__head">
        <div class="person__avatar" aria-hidden="true">${esc(L(c.name).replace(/^(أ\/|Mr\.)\s*/, '').charAt(0))}</div>
        <div><strong>${esc(L(c.name))}</strong><a href="tel:${c.phone}">${c.phone}</a></div>
      </div>
      <div class="person__btns">
        <a class="btn btn--outline" href="tel:${c.phone}">${ICONS.phone}<span>${u('call')}</span></a>
        <a class="btn btn--wa" href="${waLink(c.phone, u('greet'))}" target="_blank" rel="noopener">${ICONS.wa}<span>${u('whatsapp')}</span></a>
      </div>
    </div>`).join('');

  const ms = CONFIG.messengerUsername ? `https://m.me/${encodeURIComponent(CONFIG.messengerUsername)}` : '';
  $('#socials').innerHTML = [
    CONFIG.facebookUrl && `<a class="social social--fb" href="${esc(CONFIG.facebookUrl)}" target="_blank" rel="noopener">${ICONS.fb}${u('fb')}</a>`,
    CONFIG.instagramUrl && `<a class="social social--ig" href="${esc(CONFIG.instagramUrl)}" target="_blank" rel="noopener">${ICONS.ig}${u('ig')}</a>`,
    ms && `<a class="social social--ms" href="${esc(ms)}" target="_blank" rel="noopener">${ICONS.ms}${u('ms')}</a>`,
    `<button class="social social--share" type="button" id="shareBtn">${ICONS.share}${u('share')}</button>`,
  ].filter(Boolean).join('');

  $('#fabMenu').innerHTML = `<p>${u('bookingContact')}</p>` + CONFIG.contacts.map((c, i) => `
    <a href="${waLink(c.phone, u('greet'))}" target="_blank" rel="noopener">
      <span aria-hidden="true">${esc(L(c.name).replace(/^(أ\/|Mr\.)\s*/, '').charAt(0))}</span>
      <span><strong>${esc(L(c.name))}</strong><small>${c.phone}</small></span>
    </a>`).join('');

  const c0 = CONFIG.contacts[0];
  $('#mobileBar').innerHTML = `
    <a href="tel:${c0.phone}">${ICONS.phone}<span>${u('call')}</span></a>
    <a href="${waLink(c0.phone, u('greet'))}" target="_blank" rel="noopener" class="is-wa">${ICONS.wa}<span>${u('whatsapp')}</span></a>
    <a href="#booking" class="is-book"><span>${T('bookNow')}</span></a>`;

  const frame = $('#mapFrame');
  const src = CONFIG.mapEmbedUrl || `https://maps.google.com/maps?q=${encodeURIComponent(CONFIG.mapQuery)}&z=16&hl=${lang}&output=embed`;
  if (frame.getAttribute('src') !== src) frame.setAttribute('src', src);
  $('#directionsBtn').href = CONFIG.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONFIG.mapQuery)}`;
}

/* =========================================================
   🔎 البحث في الموقع كله
   ========================================================= */
function searchIndex() {
  const idx = [];
  VENUES.forEach((v) => idx.push({
    icon: v.type === 'indoor' ? '🏛️' : '🌳', title: L(v.name), sub: `${u('rHall')} · ${fmt(v.price)} ${u('egp')}`,
    target: `#venue-${v.id}`,
    text: `${v.name.ar} ${v.name.en} ${v.desc.ar} ${v.desc.en} ${v.price} ${v.includes.map((k) => INCLUDES[k].ar + ' ' + INCLUDES[k].en).join(' ')}`,
  }));
  ADDONS.forEach((a) => idx.push({
    icon: a.icon, title: L(a.name), sub: `${u('rAddon')} · ${money(a.price)}`, target: `#addon-${a.id}`, before: () => { addonView.filter = 'all'; addonView.q = ''; $('#addonSearch').value = ''; setChip('#addonFilter', 'all'); renderAddons(); },
    text: `${a.name.ar} ${a.name.en} ${a.note ? a.note.ar + ' ' + a.note.en : ''} ${a.price ?? ''}`,
  }));
  FAQ.forEach((f, i) => idx.push({
    icon: '❓', title: L(f.q), sub: u('rFaq'), target: `#faq-${i}`, before: () => { faqView.q = ''; $('#faqSearch').value = ''; renderFaq(); },
    after: (el) => { el.open = true; }, text: `${f.q.ar} ${f.a.ar} ${f.q.en} ${f.a.en}`,
  }));
  RULES.forEach((r, i) => idx.push({ icon: r.icon, title: L(r.t), sub: `${u('rRule')} · ${L(r.d)}`, target: `#rule-${i}`, text: `${r.t.ar} ${r.d.ar} ${r.t.en} ${r.d.en}` }));
  CONFIG.contacts.forEach((c) => idx.push({ icon: '📞', title: L(c.name), sub: `${u('rContact')} · ${c.phone}`, target: `#contact-${c.id}`, text: `${c.name.ar} ${c.name.en} ${c.phone}` }));
  [['#prices', 'navPrices', '🧾', 'اسعار منيو قائمه prices menu'], ['#gallery', 'navGallery', '📷', 'صور جاليري معرض gallery photos'], ['#booking', 'navBooking', '📝', 'حجز حاسبه سعر booking calculator price'],
    ['#contact', 'navContact', '📍', 'موقع خريطه عنوان تواصل location map address contact'], ['#meal', 'mealKicker', '🍽️', 'عشا عشاء وجبه dinner meal 240']]
    .forEach(([target, key, icon, kw]) => idx.push({ icon, title: T(key), sub: u('rSection'), target, text: `${AR[key]} ${EN[key]} ${kw}` }));
  return idx;
}

let searchResults = [];
let searchFocus = -1;
function runSearch(q) {
  const box = $('#searchResults');
  if (!q.trim()) { box.innerHTML = ''; searchResults = []; return; }
  searchResults = searchIndex().filter((r) => matches(r.text + ' ' + r.title, q)).slice(0, 12);
  searchFocus = searchResults.length ? 0 : -1;
  box.innerHTML = searchResults.length
    ? searchResults.map((r, i) => `<li class="${i === 0 ? 'is-focus' : ''}"><a href="${r.target}" data-r="${i}"><span class="r-ico" aria-hidden="true">${r.icon}</span><span>${highlight(r.title, q)}<small>${esc(r.sub)}</small></span></a></li>`).join('')
    : `<li><p class="empty">${T('noResults')}</p></li>`;
}
function goToResult(i) {
  const r = searchResults[i];
  if (!r) return;
  closeSearch();
  if (r.before) r.before();
  const el = $(r.target);
  if (!el) return;
  if (r.after) r.after(el);
  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');
}
function openSearch() {
  $('#searchModal').hidden = false;
  document.body.classList.add('no-scroll');
  const inp = $('#searchInput');
  inp.value = '';
  runSearch('');
  setTimeout(() => inp.focus(), 30);
}
function closeSearch() { $('#searchModal').hidden = true; document.body.classList.remove('no-scroll'); }

/* =========================================================
   🧭 القائمة + الهيدر + الحركة
   ========================================================= */
function setChip(groupSel, value) {
  $$(`${groupSel} .chip`).forEach((c) => { const on = c.dataset.filter === value; c.classList.toggle('is-active', on); c.setAttribute('aria-pressed', on); });
}

function bindUI() {
  // القائمة
  const nav = $('#nav');
  const menuBtn = $('#menuBtn');
  const closeMenu = () => { nav.classList.remove('is-open'); menuBtn.setAttribute('aria-expanded', 'false'); onScroll(); };
  menuBtn.addEventListener('click', () => {
    const open = !nav.classList.contains('is-open');
    nav.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    $('#header').classList.add('is-solid');
  });
  $$('.nav__link').forEach((a) => a.addEventListener('click', closeMenu));
  document.addEventListener('click', (e) => { if (nav.classList.contains('is-open') && !e.target.closest('#nav, #menuBtn')) closeMenu(); });

  // الوضع واللغة
  $('#themeBtn').addEventListener('click', () => {
    const t = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(t);
    store.set('tc-theme', t);
  });
  $('#langBtn').addEventListener('click', () => applyLang(lang === 'ar' ? 'en' : 'ar'));

  // الفلاتر
  $('#addonFilter').addEventListener('click', (e) => { const c = e.target.closest('.chip'); if (!c) return; addonView.filter = c.dataset.filter; setChip('#addonFilter', addonView.filter); renderAddons(); });
  $('#addonSearch').addEventListener('input', (e) => { addonView.q = e.target.value; renderAddons(); });
  $('#galleryFilter').addEventListener('click', (e) => { const c = e.target.closest('.chip'); if (!c) return; galleryView.filter = c.dataset.filter; galleryView.expanded = false; setChip('#galleryFilter', galleryView.filter); renderGallery(); });
  $('#galleryMore').addEventListener('click', () => {
    galleryView.expanded = !galleryView.expanded;
    renderGallery();
    if (!galleryView.expanded) $('#gallery').scrollIntoView({ behavior: 'smooth' });
  });
  // بوسترات الأسعار
  $('#posters').addEventListener('click', (e) => {
    const p = e.target.closest('[data-poster]');
    if (!p) return;
    const flyers = GALLERY.filter((g) => g.cats.includes('flyer'));
    openLightbox(flyers, Math.max(0, flyers.findIndex((g) => g.src === p.dataset.poster)));
  });
  $('#faqSearch').addEventListener('input', (e) => { faqView.q = e.target.value; renderFaq(); });

  // كروت القاعات
  $('#venuesGrid').addEventListener('click', (e) => {
    const b = e.target.closest('[data-book-venue]');
    if (b) return selectVenueForBooking(b.dataset.bookVenue);
    const m = e.target.closest('[data-venue-photos]');
    if (m) { const id = m.dataset.venuePhotos; return openLightbox(GALLERY.filter((g) => g.cats.includes(id) && !g.cats.includes('flyer')), 0); }
  });
  $('#venuesGrid').addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-venue-photos]')) { e.preventDefault(); e.target.click(); } });

  // الصور
  const openFromGrid = (el) => openLightbox(galleryItems(galleryView.filter), Number(el.dataset.gIndex));
  $('#galleryGrid').addEventListener('click', (e) => { const f = e.target.closest('[data-g-index]'); if (f) openFromGrid(f); });
  $('#galleryGrid').addEventListener('keydown', (e) => { const f = e.target.closest('[data-g-index]'); if (f && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openFromGrid(f); } });
  $('#lbClose').addEventListener('click', closeLightbox);
  $('#lbPrev').addEventListener('click', () => stepLb(-1));
  $('#lbNext').addEventListener('click', () => stepLb(1));
  $('#lightbox').addEventListener('click', (e) => { if (e.target.id === 'lightbox') closeLightbox(); });
  let tx = null;
  $('#lightbox').addEventListener('touchstart', (e) => { tx = e.touches[0].clientX; }, { passive: true });
  $('#lightbox').addEventListener('touchend', (e) => {
    if (tx === null) return;
    const dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 50) stepLb(dx < 0 ? 1 : -1);
    tx = null;
  });

  // البحث
  $('#searchBtn').addEventListener('click', openSearch);
  $('#searchClose').addEventListener('click', closeSearch);
  $('#searchModal').addEventListener('click', (e) => { if (e.target.id === 'searchModal') closeSearch(); });
  $('#searchInput').addEventListener('input', (e) => runSearch(e.target.value));
  $('#searchInput').addEventListener('keydown', (e) => {
    const items = $$('#searchResults li');
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!searchResults.length) return;
      searchFocus = (searchFocus + (e.key === 'ArrowDown' ? 1 : -1) + searchResults.length) % searchResults.length;
      items.forEach((li, i) => li.classList.toggle('is-focus', i === searchFocus));
      items[searchFocus]?.scrollIntoView({ block: 'nearest' });
    }
    if (e.key === 'Enter') { e.preventDefault(); goToResult(Math.max(0, searchFocus)); }
  });
  $('#searchResults').addEventListener('click', (e) => { const a = e.target.closest('[data-r]'); if (a) { e.preventDefault(); goToResult(Number(a.dataset.r)); } });

  // واتساب العائم
  const fabBtn = $('#fabBtn');
  const fabMenu = $('#fabMenu');
  fabBtn.addEventListener('click', (e) => { e.stopPropagation(); const open = fabMenu.hidden; fabMenu.hidden = !open; fabBtn.setAttribute('aria-expanded', String(open)); });
  document.addEventListener('click', (e) => { if (!fabMenu.hidden && !e.target.closest('#fab')) { fabMenu.hidden = true; fabBtn.setAttribute('aria-expanded', 'false'); } });

  // مشاركة
  document.addEventListener('click', async (e) => {
    if (!e.target.closest('#shareBtn')) return;
    const data = { title: document.title, url: location.href.split('#')[0] };
    if (navigator.share) { try { await navigator.share(data); } catch (err) { /* cancelled */ } } else if (await copyText(data.url)) toast(u('linkCopied'));
  });

  // للأعلى
  $('#toTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // الكيبورد
  document.addEventListener('keydown', (e) => {
    if (!$('#lightbox').hidden) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') stepLb(lang === 'ar' ? -1 : 1);
      if (e.key === 'ArrowLeft') stepLb(lang === 'ar' ? 1 : -1);
      return;
    }
    if (!$('#searchModal').hidden && e.key === 'Escape') return closeSearch();
    const typing = /input|textarea|select/i.test(document.activeElement?.tagName || '');
    if (!typing && (e.key === '/' || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k'))) { e.preventDefault(); openSearch(); }
    if (e.key === 'Escape') { closeMenu(); fabMenu.hidden = true; }
  });

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function onScroll() {
  const y = window.scrollY;
  const menuOpen = $('#nav').classList.contains('is-open');
  $('#header').classList.toggle('is-solid', y > 40 || menuOpen);
  $('#toTop').classList.toggle('is-visible', y > 700);
  $('#mobileBar').classList.toggle('is-visible', y > window.innerHeight * 0.6);
}

function observe() {
  if (!('IntersectionObserver' in window)) { $$('.reveal').forEach((el) => el.classList.add('is-in')); return; }
  const io = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach((el) => io.observe(el));

  const links = $$('.nav__link');
  const spy = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) links.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === `#${en.target.id}`));
  }), { rootMargin: '-45% 0px -50% 0px' });
  ['home', 'venues', 'gallery', 'prices', 'booking', 'info', 'contact'].forEach((id) => { const s = document.getElementById(id); if (s) spy.observe(s); });
}

/* =========================================================
   🚀 التشغيل
   ========================================================= */
function renderAll() {
  renderVenues();
  renderAddons();
  renderBuffet();
  renderGallery();
  renderBookingPickers();
  const c = $('#fContact');
  if (c.dataset.pending) { c.value = c.dataset.pending; delete c.dataset.pending; }
  renderSummary();
  renderRules();
  renderFaq();
  renderContact();
  if (!$('#searchModal').hidden) runSearch($('#searchInput').value);
}

function init() {
  captureArabic();
  loadDraft();
  const params = new URLSearchParams(location.search);
  const pv = params.get('venue');
  if (VENUES.some((v) => v.id === pv)) booking.venue = pv;
  const startLang = params.get('lang') || store.get('tc-lang', 'ar');
  $('#year').textContent = new Date().getFullYear();
  bindUI();
  bindBooking();
  applyLang(startLang);
  observe();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
