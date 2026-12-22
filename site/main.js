'use strict';

/* ══════════════════════════════════════
   CONTACT
══════════════════════════════════════ */
const WA_NUMBER = '93770696076';

/* ══════════════════════════════════════
   TRANSLATIONS
══════════════════════════════════════ */
const T = {
  en: {
    dir: 'ltr', short: 'EN',
    title: 'AftabOS: The software your business runs on',
    navServices: 'Services', navWork: 'Work', navProcess: 'Process', navAbout: 'About', navContact: 'Contact', navCta: 'Start a project',
    heroEyebrow: 'Software studio · Miami & Dubai',
    heroH1a: 'We build the software', heroH1b: 'your business runs on.',
    heroSub: 'ERP systems, marketplaces, business apps, learning apps and websites, engineered to global standards and delivered in Dari, Pashto and English.',
    heroCta1: 'Message us on WhatsApp', heroCta2: 'See our work',
    heroBadgeL: 'Live in production', heroBadgeN: '6 products',
    toastT: 'Bill #191 sent', toastS: 'WhatsApp · just now',
    statProducts: 'Live products', statLangs: 'Languages we ship in', statCities: 'Offices, Miami and Dubai', statFounded: 'Founded',
    p_lw: 'Lwast', p_tj: 'Toujarat', p_yg: 'Yagif', p_bc: 'Baazar Chawk',

    svcEyebrow: 'What we build', svcH2a: 'If your business runs on it,', svcH2b: 'we can build it.',
    svcSub: 'From a professional website to a full ERP, we design, build, launch and support software tailored to how your company works.',
    s1t: 'ERP & operations systems', s1d: 'Procurement, inventory, accounting and reporting in one system built around your operations.',
    s2t: 'Digital marketplaces', s2d: 'Multilingual platforms that connect buyers and sellers wherever they are. Built for scale.',
    s3t: 'Business & mobile apps', s3d: 'Shop management, point of sale, booking and customer apps, in the languages your people use.',
    s4t: 'Professional websites', s4d: 'Fast, multilingual websites designed to win trust and turn visitors into customers.',
    s5t: 'AI-powered tools', s5d: 'WhatsApp assistants and automation that help your business run smarter.',
    s6t: 'Cybersecurity & systems', s6d: 'Security audits and hardening. Secure systems, built in from the ground up.',
    s7t: 'Learning & education apps', s7d: 'Apps like Lwast for schools, institutes and training centers: daily lessons, homework, tests, speaking practice and progress reports for teachers and parents, under your own name and colors.', s7l: 'See Lwast',

    workEyebrow: 'Featured work', workH2a: 'Live products,', workH2b: 'used every day.', live: 'Live',
    lwCat: 'English learning app', lwShot: 'files/lwast-home-en.webp',
    lwDesc: 'Daily English for language institute students: short lessons, homework, tests and speaking practice, while teachers and parents follow every step. In English, Dari and Pashto.',
    lwF1: 'Lessons from A1 to C1', lwF2: 'Speaking with a score', lwF3: 'Homework & tests', lwF4: 'Works offline',
    tjCat: 'Shop management app',
    tjDesc: 'A whole shop on one screen: fast sales with bills on WhatsApp, stock in every warehouse, debts, landed costs and real monthly profit.',
    tjF1: 'Bills on WhatsApp', tjF2: 'Every warehouse', tjF3: 'Debts & suppliers', tjF4: 'Real profit',
    dyCat: 'Group ERP', dyDesc: 'Procurement, currency exchange and freight between China and Central Asia, on one platform.',
    dyK1: 'Procurement', dyK2: 'Exchange', dyK3: 'Freight',
    ygCat: 'Parking platform', ygDesc: 'Owner dashboards, agent tools and a customer app to find and book parking in real time.',
    ygK1: 'Lots', ygK2: 'Spots', ygK3: 'Occupied',
    bcCat: 'Marketplace', bcDesc: 'Buy, sell and rent vehicles, property, electronics and more, in English, Dari and Pashto.',
    bcWholesale: 'Wholesale',
    rzCat: 'Freight & logistics', rzDesc: 'Shipment tracking, warehouses and accounting for a cross-border cargo operator.',
    rzS1: 'In transit', rzS2: 'Delivered',

    procEyebrow: 'How we work', procH2a: 'From idea to launch,', procH2b: 'clearly.',
    n1: '01', n2: '02', n3: '03', n4: '04',
    st1t: 'Discover', st1d: 'A free consultation to understand your business and goals.',
    st2t: 'Design', st2d: 'A clear plan, timeline and price, with screens you approve.',
    st3t: 'Build', st3d: 'Engineered to global standards, with progress you can see weekly.',
    st4t: 'Launch & support', st4d: 'We go live with you and stay for training, updates and support.',

    whyEyebrow: 'The AftabOS difference',
    whyH2a: 'American engineering discipline, with a real understanding of', whyH2b: 'your market.',
    w1t: 'US-trained engineering', w1d: 'Built to the standard of leading American software companies: secure, fast and reliable.',
    w2t: 'Built for your market', w2d: 'Designed around your users, your languages and how business really works here.',
    w3t: 'End-to-end delivery', w3d: 'Architecture, security, launch and long-term support. We own the whole lifecycle.',

    testEyebrow: 'What our clients say',
    q1: '“AftabOS built us a system that tracks every shipment from the China warehouse to final delivery, in Dari and Pashto. It is real, and it works.”',
    q1n: 'Najeeb Zhaman', q1r: 'Managing Director, RAZ',
    q2: '“Before Yagif, everything was on paper. Now I see every booking, every free spot and every payment on one screen.”',
    q2n: 'Hussain', q2r: 'Parking Operations Agent, Yagif',
    q3: '“Customers used to find our stall by asking around. Now they see what we sell online and message us before they come.”',
    q3n: 'Mahmood', q3r: 'Bazaar Merchant, Baazar Chawk',

    ctaEyebrow: 'Free consultation', ctaH2a: 'Ready to build something', ctaH2b: 'exceptional?',
    ctaSub: 'Tell us how your business works. Within 48 hours you get a clear plan, timeline and price, in Dari, Pashto or English.',
    ctaWa: 'WhatsApp', ctaCall: 'Call us',
    footLoc: 'Miami & Dubai', footCopy: '© 2026 AftabOS. All rights reserved.',
    waMsg: 'Hello AftabOS, I found aftabos.com and would like to talk about a project for my business.',

    /* phone mock-ups */
    tjShop: 'Barakat Store', tjDate: 'Wednesday, 2 Dec 2026', tjLang: 'English',
    tjStock: 'Stock value', tjWh: 'Warehouse', tjShops: 'Shops', tjSales: "Today's sales", tj1sale: '1 sale',
    tjMonth: 'This month', tjProfit: 'Profit', tjOwe: 'Customers owe you', tj3c: '3 customers', tjYouOwe: 'You owe',
    tjNew: 'New sale', tjGold: "Today's gold rate", tjUpd: 'Updated today, 08:13', tjChange: 'Change', tjK24: '24 karat', tjK22: '22 karat',
    tjT1: 'Home', tjT2: 'Stock', tjT3: 'Sales', tjT4: 'Money', tjT5: 'Debts',
    tjK21: '21 karat', tjK18: '18 karat', tjK14: '14 karat', tjRates: "Today's rates", tjUsd: '1 Dollar in Afghani',
    bcExplore: 'Explore Mandawi', bcH1: 'Discover the Best Deals', bcH2: 'Across Afghanistan', bcTag: "Afghanistan's local business mediator",
    bcC1: 'Vehicles', bcC2: 'Property', bcC3: 'Electronics', bcC4: 'Jewelry', bcC5: 'Fashion & Cosmetics', bcC6: 'Services',
    bcReq: 'Customer Requests', bcReqSub: 'See what people want to buy, or post your own request.',
    bcT1: 'Home', bcT2: 'Browse', bcT3: 'Sell', bcT4: 'Saved', bcT5: 'Menu',
    bcRegT: 'Register Your Business', bcRegD: 'Get your own store page, manage listings, and reach thousands of customers across Afghanistan.', bcRegB: 'View Plans',
  },

  fa: {
    dir: 'rtl', short: 'دری',
    title: 'AftabOS: نرم‌افزاری که کسب‌وکار شما با آن اداره می‌شود',
    navServices: 'خدمات', navWork: 'کارهای ما', navProcess: 'روند کار', navAbout: 'درباره ما', navContact: 'تماس', navCta: 'آغاز پروژه',
    heroEyebrow: 'استودیوی نرم‌افزار · میامی و دبی',
    heroH1a: 'ما نرم‌افزاری را می‌سازیم که', heroH1b: 'کسب‌وکار شما با آن اداره می‌شود.',
    heroSub: 'سیستم‌های ERP، بازارهای آنلاین، اپلیکیشن‌های تجاری، اپلیکیشن‌های آموزشی و وب‌سایت‌ها؛ با استانداردهای جهانی و به زبان‌های دری، پشتو و انگلیسی.',
    heroCta1: 'در واتساپ به ما پیام دهید', heroCta2: 'کارهای ما را ببینید',
    heroBadgeL: 'فعال و در حال استفاده', heroBadgeN: '۶ محصول',
    toastT: 'بل شماره ۱۹۱ ارسال شد', toastS: 'واتساپ · همین حالا',
    statProducts: 'محصول فعال', statLangs: 'زبان پشتیبانی‌شده', statCities: 'دفتر، میامی و دبی', statFounded: 'سال تأسیس',
    p_lw: 'لوست', p_tj: 'تجارت', p_yg: 'یاجیف', p_bc: 'بازار چوک',

    svcEyebrow: 'آنچه می‌سازیم', svcH2a: 'هر نرم‌افزاری که کسب‌وکار شما نیاز دارد،', svcH2b: 'ما می‌سازیم.',
    svcSub: 'از یک وب‌سایت حرفه‌ای تا یک سیستم ERP کامل؛ نرم‌افزاری مطابق شیوه کار شرکت شما طراحی، ساخته، راه‌اندازی و پشتیبانی می‌کنیم.',
    s1t: 'سیستم‌های ERP و عملیات', s1d: 'خرید، موجودی، حسابداری و گزارش‌ها در یک سیستم که بر اساس عملیات شما ساخته شده است.',
    s2t: 'بازارهای آنلاین', s2d: 'پلتفرم‌های چندزبانه که خریداران و فروشندگان را در هر جا به هم وصل می‌کنند؛ آماده برای رشد.',
    s3t: 'اپلیکیشن‌های تجاری و موبایل', s3d: 'اپلیکیشن مدیریت دوکان، فروش، رزرو و مشتری، به زبان‌هایی که کارمندان و مشتریان شما به کار می‌برند.',
    s4t: 'وب‌سایت‌های حرفه‌ای', s4d: 'وب‌سایت‌های سریع و چندزبانه که اعتماد مشتری را جلب می‌کنند و بازدیدکننده را به مشتری تبدیل می‌کنند.',
    s5t: 'ابزارهای هوش مصنوعی', s5d: 'دستیارهای واتساپ و خودکارسازی کارها که به اداره هوشمندانه‌تر کسب‌وکار شما کمک می‌کنند.',
    s6t: 'امنیت سایبری و سیستم‌ها', s6d: 'بررسی امنیتی و مستحکم‌سازی سیستم‌ها؛ امنیت از پایه در هر سیستم.',
    s7t: 'اپلیکیشن‌های آموزشی', s7d: 'اپلیکیشن‌هایی مانند لوست برای مکاتب، مراکز آموزشی و کورس‌ها: درس روزانه، کارخانگی، امتحان، تمرین گفتن و گزارش پیشرفت برای استادان و والدین، با نام و رنگ خود شما.', s7l: 'لوست را ببینید',

    workEyebrow: 'کارهای برجسته', workH2a: 'محصولات فعال،', workH2b: 'در استفاده روزانه.', live: 'فعال',
    lwCat: 'اپلیکیشن آموزش انگلیسی', lwShot: 'files/lwast-home-fa.webp',
    lwDesc: 'انگلیسی روزانه برای شاگردان مراکز آموزشی: درس‌های کوتاه، کارخانگی، امتحان و تمرین گفتن؛ استادان و والدین نیز پیشرفت شاگرد را می‌بینند. به انگلیسی، دری و پشتو.',
    lwF1: 'درس‌ها از A1 تا C1', lwF2: 'تمرین گفتن با نمره', lwF3: 'کارخانگی و امتحان', lwF4: 'بدون انترنت هم کار می‌کند',
    tjCat: 'اپلیکیشن مدیریت دوکان',
    tjDesc: 'تمام دوکان در یک صفحه: فروش سریع با ارسال بل در واتساپ، موجودی هر گدام، قرض‌ها، قیمت تمام‌شد واردات و مفاد واقعی ماهانه.',
    tjF1: 'ارسال بل در واتساپ', tjF2: 'موجودی هر گدام', tjF3: 'قرض‌ها و تأمین‌کنندگان', tjF4: 'مفاد واقعی',
    dyCat: 'سیستم ERP گروهی', dyDesc: 'تدارکات، تبادله اسعار و انتقال بار میان چین و آسیای میانه، در یک پلتفرم.',
    dyK1: 'تدارکات', dyK2: 'تبادله اسعار', dyK3: 'باربری',
    ygCat: 'پلتفرم پارکینگ', ygDesc: 'داشبورد مالکان، ابزار کارمندان و اپلیکیشن مشتری برای یافتن و رزرو پارکینگ به‌صورت زنده.',
    ygK1: 'پارکینگ', ygK2: 'جای پارک', ygK3: 'اشغال',
    bcCat: 'بازار آنلاین', bcDesc: 'خرید، فروش و کرایه موتر، ملکیت، الکترونیک و موارد دیگر؛ به انگلیسی، دری و پشتو.',
    bcWholesale: 'عمده‌فروشی',
    rzCat: 'باربری و لوژستیک', rzDesc: 'ردیابی محموله‌ها، مدیریت گدام و حسابداری برای یک شرکت کارگوی فرامرزی.',
    rzS1: 'در راه', rzS2: 'تحویل شد',

    procEyebrow: 'روند کار ما', procH2a: 'از ایده تا راه‌اندازی،', procH2b: 'روشن و شفاف.',
    n1: '۰۱', n2: '۰۲', n3: '۰۳', n4: '۰۴',
    st1t: 'شناخت', st1d: 'یک مشوره رایگان برای درک کسب‌وکار و اهداف شما.',
    st2t: 'طراحی', st2d: 'پلان، زمان‌بندی و قیمت روشن، همراه با صفحاتی که شما تأیید می‌کنید.',
    st3t: 'ساخت', st3d: 'با استانداردهای جهانی، با پیشرفتی که هر هفته می‌بینید.',
    st4t: 'راه‌اندازی و پشتیبانی', st4d: 'همراه شما راه‌اندازی می‌کنیم و برای آموزش، به‌روزرسانی و پشتیبانی در کنار شما می‌مانیم.',

    whyEyebrow: 'تفاوت AftabOS',
    whyH2a: 'انضباط مهندسی امریکایی، همراه با شناخت واقعی از', whyH2b: 'بازار شما.',
    w1t: 'مهندسی با آموزش امریکایی', w1d: 'ساخته‌شده با معیار شرکت‌های پیشرو نرم‌افزاری امریکا: ایمن، سریع و قابل اعتماد.',
    w2t: 'ساخته‌شده برای بازار شما', w2d: 'طراحی‌شده بر اساس کاربران شما، زبان‌های شما و شیوه واقعی کسب‌وکار در اینجا.',
    w3t: 'تحویل کامل', w3d: 'معماری، امنیت، راه‌اندازی و پشتیبانی درازمدت؛ مسئولیت تمام مراحل با ماست.',

    testEyebrow: 'سخن مشتریان ما',
    q1: '«AftabOS برای ما سیستمی ساخت که هر محموله را از گدام چین تا تحویل نهایی، به دری و پشتو، ردیابی می‌کند. واقعی است و به‌خوبی کار می‌کند.»',
    q1n: 'نجیب ژمان', q1r: 'رئیس عمومی، راه ابریشم ژمان (RAZ)',
    q2: '«پیش از یاجیف، همه کارها روی کاغذ ثبت می‌شد. اکنون هر رزرو، هر جای خالی و هر پرداخت را در یک صفحه می‌بینم.»',
    q2n: 'حسین', q2r: 'مسئول عملیات پارکینگ، یاجیف',
    q3: '«قبلاً مشتریان با پرس‌وجو غرفه ما را پیدا می‌کردند. اکنون اجناس ما را آنلاین می‌بینند و پیش از آمدن به ما پیام می‌دهند.»',
    q3n: 'محمود', q3r: 'تاجر بازار، بازار چوک',

    ctaEyebrow: 'مشوره رایگان', ctaH2a: 'آماده ساختن چیزی', ctaH2b: 'استثنایی هستید؟',
    ctaSub: 'شیوه کار کسب‌وکار خود را با ما در میان بگذارید. در مدت ۴۸ ساعت یک پلان روشن همراه با زمان‌بندی و قیمت دریافت می‌کنید؛ به دری، پشتو یا انگلیسی.',
    ctaWa: 'واتساپ', ctaCall: 'تماس بگیرید',
    footLoc: 'میامی و دبی', footCopy: '© ۲۰۲۶ AftabOS. تمام حقوق محفوظ است.',
    waMsg: 'سلام AftabOS، وب‌سایت aftabos.com را دیدم و می‌خواهم درباره یک پروژه برای کسب‌وکارم صحبت کنم.',

    tjShop: 'فروشگاه برکت', tjDate: 'چهارشنبه، ۱۱ قوس ۱۴۰۵', tjLang: 'دری',
    tjStock: 'ارزش موجودی', tjWh: 'گدام', tjShops: 'دوکان‌ها', tjSales: 'فروش امروز', tj1sale: '۱ فروش',
    tjMonth: 'این ماه', tjProfit: 'مفاد', tjOwe: 'طلب از مشتریان', tj3c: '۳ مشتری', tjYouOwe: 'قرض شما',
    tjNew: 'فروش جدید', tjGold: 'نرخ طلای امروز', tjUpd: 'امروز ساعت ۰۸:۱۳ به‌روز شد', tjChange: 'تغییر', tjK24: '۲۴ عیار', tjK22: '۲۲ عیار',
    tjT1: 'خانه', tjT2: 'موجودی', tjT3: 'فروش', tjT4: 'پول', tjT5: 'قرض‌ها',
    tjK21: '۲۱ عیار', tjK18: '۱۸ عیار', tjK14: '۱۴ عیار', tjRates: 'نرخ‌های امروز', tjUsd: '۱ دالر به افغانی',
    bcExplore: 'مندوی را ببینید', bcH1: 'بهترین معاملات را', bcH2: 'در سراسر افغانستان بیابید', bcTag: 'میانجی تجارت محلی افغانستان',
    bcC1: 'موتر', bcC2: 'ملکیت', bcC3: 'الکترونیک', bcC4: 'جواهرات', bcC5: 'فیشن و آرایشی', bcC6: 'خدمات',
    bcReq: 'درخواست‌های مشتریان', bcReqSub: 'ببینید مردم چه می‌خواهند بخرند، یا درخواست خود را ثبت کنید.',
    bcT1: 'خانه', bcT2: 'جستجو', bcT3: 'فروش', bcT4: 'ذخیره‌ها', bcT5: 'منو',
    bcRegT: 'کسب‌وکار خود را ثبت کنید', bcRegD: 'صفحه دوکان خود را داشته باشید، اعلان‌هایتان را مدیریت کنید و به هزاران مشتری در سراسر افغانستان برسید.', bcRegB: 'مشاهده پلان‌ها',
  },

  ps: {
    dir: 'rtl', short: 'پښتو',
    title: 'AftabOS: هغه سافټویر چې ستاسو سوداګري پرې چلېږي',
    navServices: 'خدمتونه', navWork: 'زموږ کارونه', navProcess: 'د کار بهیر', navAbout: 'زموږ په اړه', navContact: 'اړیکه', navCta: 'پروژه پیل کړئ',
    heroEyebrow: 'د سافټویر سټوډیو · میامي او دوبۍ',
    heroH1a: 'موږ هغه سافټویر جوړوو', heroH1b: 'چې ستاسو سوداګري پرې چلېږي.',
    heroSub: 'ERP سیستمونه، آنلاین بازارونه، سوداګریز اپلیکیشنونه، د زده‌کړې اپلیکیشنونه او ویب‌سایټونه؛ د نړیوالو معیارونو سره سم او په دري، پښتو او انګلیسي ژبو.',
    heroCta1: 'موږ ته په واټساپ کې پیغام راولېږئ', heroCta2: 'زموږ کارونه وګورئ',
    heroBadgeL: 'فعال او د کارونې په حال کې', heroBadgeN: '۶ محصولات',
    toastT: 'بل ګڼه ۱۹۱ ولېږل شو', toastS: 'واټساپ · همدا اوس',
    statProducts: 'فعال محصولات', statLangs: 'ملاتړ شوې ژبې', statCities: 'دفترونه، میامي او دوبۍ', statFounded: 'د تأسیس کال',
    p_lw: 'لوست', p_tj: 'تجارت', p_yg: 'یاجیف', p_bc: 'بازار چوک',

    svcEyebrow: 'موږ څه جوړوو', svcH2a: 'هر هغه سافټویر چې ستاسو سوداګري ورته اړتیا لري،', svcH2b: 'موږ یې جوړوو.',
    svcSub: 'له یوه مسلکي ویب‌سایټ څخه تر بشپړ ERP پورې؛ ستاسو د شرکت د کار د طریقې سره سم سافټویر ډیزاینوو، جوړوو، پیلوو او ملاتړ یې کوو.',
    s1t: 'ERP او عملیاتي سیستمونه', s1d: 'پېر، موجودي، حسابداري او راپورونه په یوه سیستم کې چې ستاسو د عملیاتو پر بنسټ جوړ شوی.',
    s2t: 'آنلاین بازارونه', s2d: 'څوژبي پلیټفارمونه چې پېرودونکي او پلورونکي هر چېرې سره نښلوي؛ د ودې لپاره چمتو.',
    s3t: 'سوداګریز او موبایل اپلیکیشنونه', s3d: 'د دوکان د مدیریت، پلور، بکینګ او پېرودونکو اپلیکیشنونه، په هغو ژبو چې ستاسو خلک یې کاروي.',
    s4t: 'مسلکي ویب‌سایټونه', s4d: 'چټک او څوژبي ویب‌سایټونه چې د پېرودونکو باور ګټي او لیدونکي په پېرودونکو بدلوي.',
    s5t: 'د مصنوعي ځیرکتیا وسایل', s5d: 'د واټساپ مرستندویان او د کارونو اتومات کول چې ستاسو سوداګري هوښیارانه چلوي.',
    s6t: 'سایبري امنیت او سیستمونه', s6d: 'امنیتي ارزونه او د سیستمونو پیاوړتیا؛ له بنسټه خوندي سیستمونه.',
    s7t: 'د زده‌کړې اپلیکیشنونه', s7d: 'د لوست په څېر اپلیکیشنونه د ښوونځیو، ښوونیزو مرکزونو او کورسونو لپاره: ورځني لوستونه، کورنۍ دندې، ازموینې، د ویلو تمرین او استادانو او مور او پلار ته د پرمختګ راپور، ستاسو په خپل نوم او رنګونو.', s7l: 'لوست وګورئ',

    workEyebrow: 'غوره کارونه', workH2a: 'فعال محصولات،', workH2b: 'په ورځني کارونه کې.', live: 'فعال',
    lwCat: 'د انګلیسي زده‌کړې اپلیکیشن', lwShot: 'files/lwast-home-ps.webp',
    lwDesc: 'د ښوونیزو مرکزونو د زده‌کوونکو لپاره ورځنۍ انګلیسي: لنډ لوستونه، کورنۍ دندې، ازموینې او د ویلو تمرین؛ استادان او مور او پلار هم د زده‌کوونکي پرمختګ ویني. په انګلیسي، دري او پښتو.',
    lwF1: 'لوستونه له A1 تر C1 پورې', lwF2: 'د ویلو تمرین له نمرې سره', lwF3: 'کورنۍ دندې او ازموینې', lwF4: 'پرته له انټرنېټه هم کار کوي',
    tjCat: 'د دوکان د مدیریت اپلیکیشن',
    tjDesc: 'ټول دوکان په یوه پاڼه کې: چټک پلور او په واټساپ بل لېږل، د هر ګدام موجودي، پورونه، د وارداتو بشپړ لګښت او د میاشتې رښتینې ګټه.',
    tjF1: 'په واټساپ بل لېږل', tjF2: 'د هر ګدام موجودي', tjF3: 'پورونه او عرضه کوونکي', tjF4: 'رښتینې ګټه',
    dyCat: 'ګډ ERP سیستم', dyDesc: 'تدارکات، د اسعارو تبادله او د چین او منځنۍ آسیا ترمنځ د بار لېږد، په یوه پلیټفارم کې.',
    dyK1: 'تدارکات', dyK2: 'د اسعارو تبادله', dyK3: 'باربري',
    ygCat: 'د پارکینګ پلیټفارم', ygDesc: 'د مالکانو ډشبورډونه، د کارکوونکو وسایل او د پېرودونکو اپلیکیشن چې پارکینګ په ژوندۍ بڼه ومومي او بک یې کړي.',
    ygK1: 'پارکینګونه', ygK2: 'ځایونه', ygK3: 'نیول شوي',
    bcCat: 'آنلاین بازار', bcDesc: 'د موټرو، ملکیتونو، برېښنايي توکو او نورو پېر، پلور او کرایه؛ په انګلیسي، دري او پښتو.',
    bcWholesale: 'عمده پلور',
    rzCat: 'باربري او لوژستیک', rzDesc: 'د یوه پوله‌ییز کارګو شرکت لپاره د محمولو تعقیب، د ګدام مدیریت او حسابداري.',
    rzS1: 'په لاره کې', rzS2: 'وسپارل شوه',

    procEyebrow: 'زموږ د کار بهیر', procH2a: 'له مفکورې تر پیل پورې،', procH2b: 'روښانه او شفاف.',
    n1: '۰۱', n2: '۰۲', n3: '۰۳', n4: '۰۴',
    st1t: 'پېژندنه', st1d: 'یوه وړیا مشوره، څو ستاسو سوداګري او موخې وپېژنو.',
    st2t: 'ډیزاین', st2d: 'روښانه پلان، مهال‌وېش او بیه، له هغو پاڼو سره چې تاسو یې تأییدوئ.',
    st3t: 'جوړونه', st3d: 'د نړیوالو معیارونو سره سم، له داسې پرمختګ سره چې هره اونۍ یې وینئ.',
    st4t: 'پیل او ملاتړ', st4d: 'له تاسو سره یوځای پیل کوو او د روزنې، تازه کولو او ملاتړ لپاره ستاسو تر څنګ پاتې کېږو.',

    whyEyebrow: 'د AftabOS توپیر',
    whyH2a: 'امریکایي انجینیري ډسپلین، د', whyH2b: 'ستاسو د بازار له رښتینې پېژندنې سره.',
    w1t: 'د امریکا روزل شوې انجینیري', w1d: 'د امریکا د مخکښو سافټویر شرکتونو په معیار جوړ: خوندي، چټک او د باور وړ.',
    w2t: 'ستاسو د بازار لپاره جوړ شوی', w2d: 'ستاسو د کاروونکو، ستاسو د ژبو او دلته د سوداګرۍ د رښتینې طریقې پر بنسټ ډیزاین شوی.',
    w3t: 'بشپړه سپارنه', w3d: 'معماري، امنیت، پیل او اوږدمهاله ملاتړ؛ د ټولو پړاوونو مسؤلیت زموږ دی.',

    testEyebrow: 'زموږ پېرودونکي څه وایي',
    q1: '«AftabOS موږ ته داسې سیستم جوړ کړ چې هره محموله د چین له ګدام څخه تر وروستي سپارلو پورې، په دري او پښتو، تعقیبوي. رښتینی دی او په ښه توګه کار کوي.»',
    q1n: 'نجیب ژمان', q1r: 'عمومي رئیس، راه ابریشم ژمان (RAZ)',
    q2: '«د یاجیف څخه مخکې ټول کارونه پر کاغذ ثبتېدل. اوس هر بکینګ، هر خالي ځای او هره تادیه په یوه پاڼه کې وینم.»',
    q2n: 'حسین', q2r: 'د پارکینګ د عملیاتو مسؤل، یاجیف',
    q3: '«پخوا پېرودونکو زموږ غرفه په پوښتنو پیدا کوله. اوس زموږ توکي آنلاین ویني او تر راتګ مخکې موږ ته پیغام راکوي.»',
    q3n: 'محمود', q3r: 'د بازار سوداګر، بازار چوک',

    ctaEyebrow: 'وړیا مشوره', ctaH2a: 'د یو څه غیر معمولي', ctaH2b: 'جوړولو ته چمتو یاست؟',
    ctaSub: 'د خپلې سوداګرۍ د کار طریقه له موږ سره شریکه کړئ. په ۴۸ ساعتونو کې به روښانه پلان، مهال‌وېش او بیه ترلاسه کړئ؛ په دري، پښتو یا انګلیسي.',
    ctaWa: 'واټساپ', ctaCall: 'زنګ ووهئ',
    footLoc: 'میامي او دوبۍ', footCopy: '© ۲۰۲۶ AftabOS. ټول حقونه خوندي دي.',
    waMsg: 'سلام AftabOS، ما aftabos.com ولید او غواړم د خپلې سوداګرۍ لپاره د یوې پروژې په اړه خبرې وکړم.',

    tjShop: 'د برکت پلورنځی', tjDate: 'چهارشنبه، ۱۱ لیندۍ ۱۴۰۵', tjLang: 'پښتو',
    tjStock: 'د موجودۍ ارزښت', tjWh: 'ګدام', tjShops: 'دوکانونه', tjSales: 'د نن پلور', tj1sale: '۱ پلور',
    tjMonth: 'دا میاشت', tjProfit: 'ګټه', tjOwe: 'پېرودونکي درته پوروړي دي', tj3c: '۳ پېرودونکي', tjYouOwe: 'ستاسو پور',
    tjNew: 'نوی پلور', tjGold: 'د نن د سرو زرو نرخ', tjUpd: 'نن ۰۸:۱۳ بجې تازه شو', tjChange: 'بدلون', tjK24: '۲۴ عیاره', tjK22: '۲۲ عیاره',
    tjT1: 'کور', tjT2: 'موجودي', tjT3: 'پلور', tjT4: 'پیسې', tjT5: 'پورونه',
    tjK21: '۲۱ عیاره', tjK18: '۱۸ عیاره', tjK14: '۱۴ عیاره', tjRates: 'د نن نرخونه', tjUsd: '۱ ډالر په افغانیو',
    bcExplore: 'منډوی وګورئ', bcH1: 'په ټول افغانستان کې', bcH2: 'غوره معاملې ومومئ', bcTag: 'د افغانستان د سیمه‌ییزې سوداګرۍ منځګړی',
    bcC1: 'موټر', bcC2: 'ملکیت', bcC3: 'برېښنايي توکي', bcC4: 'ګاڼې', bcC5: 'فېشن او سينګار', bcC6: 'خدمتونه',
    bcReq: 'د پېرودونکو غوښتنې', bcReqSub: 'وګورئ خلک څه پېرل غواړي، یا خپله غوښتنه ثبت کړئ.',
    bcT1: 'کور', bcT2: 'لټون', bcT3: 'پلور', bcT4: 'خوندي', bcT5: 'مینو',
    bcRegT: 'خپله سوداګري ثبت کړئ', bcRegD: 'خپله د دوکان پاڼه ولرئ، اعلانونه مو اداره کړئ او په ټول افغانستان کې زرګونو پېرودونکو ته ورسېږئ.', bcRegB: 'پلانونه وګورئ',
  },

  zh: {
    dir: 'ltr', short: '中文',
    title: 'AftabOS：支撑您业务运转的软件',
    navServices: '服务', navWork: '案例', navProcess: '流程', navAbout: '关于我们', navContact: '联系', navCta: '开始项目',
    heroEyebrow: '软件工作室 · 迈阿密与迪拜',
    heroH1a: '我们打造', heroH1b: '支撑您业务运转的软件。',
    heroSub: 'ERP 系统、在线市场、商业应用、学习应用与网站，按国际标准设计开发，支持达里语、普什图语和英语。',
    heroCta1: '通过 WhatsApp 联系我们', heroCta2: '查看案例',
    heroBadgeL: '已上线运行', heroBadgeN: '6 款产品',
    toastT: '191 号账单已发送', toastS: 'WhatsApp · 刚刚',
    statProducts: '上线产品', statLangs: '支持语言', statCities: '办公室：迈阿密与迪拜', statFounded: '成立年份',
    p_lw: 'Lwast', p_tj: 'Toujarat', p_yg: 'Yagif', p_bc: 'Baazar Chawk',

    svcEyebrow: '我们的服务', svcH2a: '只要您的业务需要，', svcH2b: '我们就能打造。',
    svcSub: '从专业网站到完整的 ERP，我们根据贵公司的运作方式设计、开发、上线并持续支持软件。',
    s1t: 'ERP 与运营系统', s1d: '采购、库存、会计与报表，整合在一个围绕您业务打造的系统中。',
    s2t: '在线市场平台', s2d: '多语言平台，随时随地连接买家与卖家，可随业务扩展。',
    s3t: '商业与移动应用', s3d: '店铺管理、收银、预约与客户应用，使用您团队熟悉的语言。',
    s4t: '专业网站', s4d: '快速的多语言网站，赢得信任，把访客变成客户。',
    s5t: 'AI 智能工具', s5d: 'WhatsApp 助手与流程自动化，让您的业务运转更智能。',
    s6t: '网络安全与系统', s6d: '安全审计与加固，从底层构建安全的系统。',
    s7t: '学习与教育应用', s7d: '为学校、教育机构和培训中心打造类似 Lwast 的应用：每日课程、作业、测试、口语练习，以及供教师和家长查看的学习进度，使用您自己的名称与配色。', s7l: '查看 Lwast',

    workEyebrow: '精选案例', workH2a: '已上线的产品，', workH2b: '每天都在使用。', live: '运行中',
    lwCat: '英语学习应用', lwShot: 'files/lwast-home-en.webp',
    lwDesc: '为语言培训机构的学生提供每日英语学习：短课程、作业、测试和口语练习，教师和家长可随时了解进度。支持英语、达里语和普什图语。',
    lwF1: 'A1 至 C1 课程', lwF2: '口语练习评分', lwF3: '作业与测试', lwF4: '支持离线使用',
    tjCat: '店铺管理应用',
    tjDesc: '整个店铺尽在一屏：快速销售并通过 WhatsApp 发送账单、各仓库库存、欠款、进货到岸成本以及真实的月度利润。',
    tjF1: 'WhatsApp 账单', tjF2: '多仓库库存', tjF3: '欠款与供应商', tjF4: '真实利润',
    dyCat: '集团 ERP', dyDesc: '在一个平台上管理采购、货币兑换以及中国与中亚之间的货运。',
    dyK1: '采购', dyK2: '兑换', dyK3: '货运',
    ygCat: '停车平台', ygDesc: '业主看板、管理员工具以及实时查找和预订车位的客户应用。',
    ygK1: '停车场', ygK2: '车位', ygK3: '使用率',
    bcCat: '在线市场', bcDesc: '买卖和租赁车辆、房产、电子产品等，支持英语、达里语和普什图语。',
    bcWholesale: '批发',
    rzCat: '货运与物流', rzDesc: '为跨境货运公司提供货物追踪、仓储与会计管理。',
    rzS1: '运输中', rzS2: '已送达',

    procEyebrow: '合作流程', procH2a: '从想法到上线，', procH2b: '清晰透明。',
    n1: '01', n2: '02', n3: '03', n4: '04',
    st1t: '了解需求', st1d: '免费咨询，了解您的业务与目标。',
    st2t: '方案设计', st2d: '清晰的方案、时间表和报价，界面由您确认。',
    st3t: '开发实施', st3d: '按国际标准开发，每周都能看到进展。',
    st4t: '上线与支持', st4d: '与您一起上线，并持续提供培训、更新与支持。',

    whyEyebrow: 'AftabOS 的不同之处',
    whyH2a: '美式工程标准，加上对', whyH2b: '您所在市场的真正理解。',
    w1t: '美国训练的工程团队', w1d: '以美国领先软件公司的标准构建：安全、快速、可靠。',
    w2t: '为您的市场而建', w2d: '围绕您的用户、您的语言以及当地真实的商业方式设计。',
    w3t: '端到端交付', w3d: '架构、安全、上线与长期支持，我们负责整个生命周期。',

    testEyebrow: '客户评价',
    q1: '“AftabOS 为我们打造了一套系统，用达里语和普什图语追踪每一批货物，从中国仓库直到最终交付。它真实可用，而且很好用。”',
    q1n: 'Najeeb Zhaman', q1r: 'RAZ 总经理',
    q2: '“在使用 Yagif 之前，一切都记在纸上。现在每个预订、每个空位和每笔付款我都能在一个屏幕上看到。”',
    q2n: 'Hussain', q2r: 'Yagif 停车运营专员',
    q3: '“以前顾客要四处打听才能找到我们的摊位。现在他们在网上就能看到我们卖什么，来之前就先给我们发消息。”',
    q3n: 'Mahmood', q3r: 'Baazar Chawk 市场商户',

    ctaEyebrow: '免费咨询', ctaH2a: '准备好打造', ctaH2b: '非凡的产品了吗？',
    ctaSub: '告诉我们您的业务如何运作。48 小时内，您将收到清晰的方案、时间表和报价。',
    ctaWa: 'WhatsApp', ctaCall: '致电我们',
    footLoc: '迈阿密与迪拜', footCopy: '© 2026 AftabOS. 保留所有权利。',
    waMsg: '您好 AftabOS，我在 aftabos.com 看到你们，想为我的企业咨询一个项目。',

    tjShop: 'Barakat Store', tjDate: '2026年12月2日 星期三', tjLang: 'English',
    tjStock: '库存价值', tjWh: '仓库', tjShops: '店铺', tjSales: '今日销售', tj1sale: '1 笔销售',
    tjMonth: '本月', tjProfit: '利润', tjOwe: '客户欠款', tj3c: '3 位客户', tjYouOwe: '您的欠款',
    tjNew: '新销售', tjGold: '今日金价', tjUpd: '今天 08:13 更新', tjChange: '修改', tjK24: '24K', tjK22: '22K',
    tjT1: '首页', tjT2: '库存', tjT3: '销售', tjT4: '资金', tjT5: '欠款',
    tjK21: '21K', tjK18: '18K', tjK14: '14K', tjRates: '今日汇率', tjUsd: '1 美元兑阿富汗尼',
    bcExplore: 'Explore Mandawi', bcH1: '发现全阿富汗', bcH2: '最好的交易', bcTag: '阿富汗本地商业中介',
    bcC1: '车辆', bcC2: '房产', bcC3: '电子产品', bcC4: '珠宝', bcC5: '时尚与美妆', bcC6: '服务',
    bcReq: '客户需求', bcReqSub: '看看大家想买什么，或发布您的需求。',
    bcT1: '首页', bcT2: '浏览', bcT3: '出售', bcT4: '收藏', bcT5: '菜单',
    bcRegT: '注册您的商家', bcRegD: '拥有自己的店铺页面，管理商品，触达全阿富汗成千上万的客户。', bcRegB: '查看套餐',
  },

  ar: {
    dir: 'rtl', short: 'ع',
    title: 'AftabOS: البرمجيات التي تُدار بها أعمالك',
    navServices: 'خدماتنا', navWork: 'أعمالنا', navProcess: 'آلية العمل', navAbout: 'من نحن', navContact: 'تواصل', navCta: 'ابدأ مشروعك',
    heroEyebrow: 'استوديو برمجيات · ميامي ودبي',
    heroH1a: 'نبني البرمجيات', heroH1b: 'التي تُدار بها أعمالك.',
    heroSub: 'أنظمة ERP، وأسواق إلكترونية، وتطبيقات أعمال، وتطبيقات تعليمية، ومواقع إلكترونية، مصممة وفق المعايير العالمية وبالدارية والبشتو والإنجليزية.',
    heroCta1: 'راسلنا عبر واتساب', heroCta2: 'شاهد أعمالنا',
    heroBadgeL: 'قيد التشغيل الفعلي', heroBadgeN: '6 منتجات',
    toastT: 'تم إرسال الفاتورة رقم 191', toastS: 'واتساب · الآن',
    statProducts: 'منتجات قيد التشغيل', statLangs: 'لغات ندعمها', statCities: 'مكتبان، ميامي ودبي', statFounded: 'سنة التأسيس',
    p_lw: 'Lwast', p_tj: 'Toujarat', p_yg: 'Yagif', p_bc: 'Baazar Chawk',

    svcEyebrow: 'ما نبنيه', svcH2a: 'إذا كانت أعمالك تحتاجه،', svcH2b: 'فنحن نبنيه.',
    svcSub: 'من موقع إلكتروني احترافي إلى نظام ERP متكامل، نصمم البرمجيات ونبنيها ونطلقها وندعمها وفق طريقة عمل شركتك.',
    s1t: 'أنظمة ERP والعمليات', s1d: 'المشتريات والمخزون والمحاسبة والتقارير في نظام واحد مبني حول عملياتك.',
    s2t: 'الأسواق الإلكترونية', s2d: 'منصات متعددة اللغات تربط المشترين بالبائعين أينما كانوا، وجاهزة للنمو.',
    s3t: 'تطبيقات الأعمال والجوال', s3d: 'تطبيقات لإدارة المتاجر ونقاط البيع والحجوزات والعملاء، باللغات التي يستخدمها فريقك.',
    s4t: 'مواقع إلكترونية احترافية', s4d: 'مواقع سريعة ومتعددة اللغات تكسب الثقة وتحوّل الزوار إلى عملاء.',
    s5t: 'أدوات الذكاء الاصطناعي', s5d: 'مساعدون عبر واتساب وأتمتة للعمليات تساعد أعمالك على العمل بذكاء أكبر.',
    s6t: 'الأمن السيبراني والأنظمة', s6d: 'تدقيق أمني وتحصين للأنظمة، وأمان مبني من الأساس.',
    s7t: 'تطبيقات التعلّم والتعليم', s7d: 'تطبيقات مثل Lwast للمدارس والمعاهد ومراكز التدريب: دروس يومية وواجبات واختبارات وتمارين تحدث وتقارير تقدّم للمعلمين وأولياء الأمور، باسمك وألوانك.', s7l: 'شاهد Lwast',

    workEyebrow: 'أعمال مختارة', workH2a: 'منتجات قيد التشغيل،', workH2b: 'تُستخدم كل يوم.', live: 'يعمل',
    lwCat: 'تطبيق لتعلّم الإنجليزية', lwShot: 'files/lwast-home-en.webp',
    lwDesc: 'إنجليزية يومية لطلاب معاهد اللغات: دروس قصيرة وواجبات واختبارات وتمارين تحدث، مع متابعة المعلمين وأولياء الأمور لكل خطوة. بالإنجليزية والدارية والبشتو.',
    lwF1: 'دروس من A1 إلى C1', lwF2: 'تحدث مع تقييم', lwF3: 'واجبات واختبارات', lwF4: 'يعمل دون إنترنت',
    tjCat: 'تطبيق لإدارة المتاجر',
    tjDesc: 'المتجر بأكمله في شاشة واحدة: مبيعات سريعة مع إرسال الفواتير عبر واتساب، ومخزون كل مستودع، والديون، وتكلفة الاستيراد الكاملة، والربح الشهري الحقيقي.',
    tjF1: 'فواتير عبر واتساب', tjF2: 'كل المستودعات', tjF3: 'الديون والموردون', tjF4: 'ربح حقيقي',
    dyCat: 'نظام ERP للمجموعات', dyDesc: 'المشتريات وصرف العملات والشحن بين الصين وآسيا الوسطى، على منصة واحدة.',
    dyK1: 'المشتريات', dyK2: 'الصرافة', dyK3: 'الشحن',
    ygCat: 'منصة مواقف', ygDesc: 'لوحات تحكم للمالكين، وأدوات للموظفين، وتطبيق للعملاء للعثور على المواقف وحجزها مباشرة.',
    ygK1: 'المواقف', ygK2: 'الأماكن', ygK3: 'الإشغال',
    bcCat: 'سوق إلكتروني', bcDesc: 'بيع وشراء وتأجير المركبات والعقارات والإلكترونيات وغيرها، بالإنجليزية والدارية والبشتو.',
    bcWholesale: 'الجملة',
    rzCat: 'الشحن والخدمات اللوجستية', rzDesc: 'تتبع الشحنات وإدارة المستودعات والمحاسبة لشركة شحن عابرة للحدود.',
    rzS1: 'في الطريق', rzS2: 'تم التسليم',

    procEyebrow: 'آلية عملنا', procH2a: 'من الفكرة إلى الإطلاق،', procH2b: 'بوضوح.',
    n1: '01', n2: '02', n3: '03', n4: '04',
    st1t: 'الاستكشاف', st1d: 'استشارة مجانية لفهم أعمالك وأهدافك.',
    st2t: 'التصميم', st2d: 'خطة وجدول زمني وسعر واضح، مع شاشات توافق عليها.',
    st3t: 'البناء', st3d: 'تطوير وفق المعايير العالمية، مع تقدم تراه كل أسبوع.',
    st4t: 'الإطلاق والدعم', st4d: 'نطلق معك ونبقى بجانبك للتدريب والتحديثات والدعم.',

    whyEyebrow: 'ما يميز AftabOS',
    whyH2a: 'انضباط هندسي أمريكي، مع فهم حقيقي', whyH2b: 'لسوقك.',
    w1t: 'هندسة بتدريب أمريكي', w1d: 'مبنية بمعايير كبرى شركات البرمجيات الأمريكية: آمنة وسريعة وموثوقة.',
    w2t: 'مصممة لسوقك', w2d: 'مصممة حول مستخدميك ولغاتك وطريقة العمل الفعلية في سوقك.',
    w3t: 'تنفيذ متكامل', w3d: 'البنية والأمان والإطلاق والدعم طويل الأمد. نتولى دورة حياة المنتج كاملة.',

    testEyebrow: 'آراء عملائنا',
    q1: '«بنت لنا AftabOS نظامًا يتتبع كل شحنة من مستودع الصين حتى التسليم النهائي، بالدارية والبشتو. إنه حقيقي ويعمل بكفاءة.»',
    q1n: 'نجيب ژمان', q1r: 'المدير العام، RAZ',
    q2: '«قبل Yagif كان كل شيء على الورق. الآن أرى كل حجز وكل مكان شاغر وكل دفعة على شاشة واحدة.»',
    q2n: 'حسين', q2r: 'مسؤول تشغيل المواقف، Yagif',
    q3: '«كان العملاء يجدون محلنا بالسؤال هنا وهناك. الآن يرون ما نبيعه عبر الإنترنت ويراسلوننا قبل أن يأتوا.»',
    q3n: 'محمود', q3r: 'تاجر في السوق، Baazar Chawk',

    ctaEyebrow: 'استشارة مجانية', ctaH2a: 'هل أنت مستعد لبناء شيء', ctaH2b: 'استثنائي؟',
    ctaSub: 'أخبرنا كيف تعمل أعمالك. خلال 48 ساعة تحصل على خطة واضحة وجدول زمني وسعر.',
    ctaWa: 'واتساب', ctaCall: 'اتصل بنا',
    footLoc: 'ميامي ودبي', footCopy: '© 2026 AftabOS. جميع الحقوق محفوظة.',
    waMsg: 'مرحبًا AftabOS، وجدت موقع aftabos.com وأرغب في مناقشة مشروع لأعمالي.',

    tjShop: 'متجر بركات', tjDate: 'الأربعاء، 2 ديسمبر 2026', tjLang: 'English',
    tjStock: 'قيمة المخزون', tjWh: 'المستودع', tjShops: 'المتاجر', tjSales: 'مبيعات اليوم', tj1sale: 'عملية بيع واحدة',
    tjMonth: 'هذا الشهر', tjProfit: 'الربح', tjOwe: 'ديون العملاء', tj3c: '3 عملاء', tjYouOwe: 'عليك',
    tjNew: 'بيع جديد', tjGold: 'سعر الذهب اليوم', tjUpd: 'حُدّث اليوم 08:13', tjChange: 'تعديل', tjK24: 'عيار 24', tjK22: 'عيار 22',
    tjT1: 'الرئيسية', tjT2: 'المخزون', tjT3: 'المبيعات', tjT4: 'المال', tjT5: 'الديون',
    tjK21: 'عيار 21', tjK18: 'عيار 18', tjK14: 'عيار 14', tjRates: 'أسعار اليوم', tjUsd: '1 دولار بالأفغاني',
    bcExplore: 'استكشف المندوي', bcH1: 'اكتشف أفضل الصفقات', bcH2: 'في جميع أنحاء أفغانستان', bcTag: 'الوسيط التجاري المحلي في أفغانستان',
    bcC1: 'مركبات', bcC2: 'عقارات', bcC3: 'إلكترونيات', bcC4: 'مجوهرات', bcC5: 'أزياء وتجميل', bcC6: 'خدمات',
    bcReq: 'طلبات العملاء', bcReqSub: 'شاهد ما يريد الناس شراءه، أو انشر طلبك.',
    bcT1: 'الرئيسية', bcT2: 'تصفح', bcT3: 'بيع', bcT4: 'المحفوظ', bcT5: 'القائمة',
    bcRegT: 'سجّل نشاطك التجاري', bcRegD: 'احصل على صفحة متجرك، وأدر إعلاناتك، وصل إلى آلاف العملاء في أنحاء أفغانستان.', bcRegB: 'عرض الباقات',
  },
};

/* ══════════════════════════════════════
   LANGUAGE
══════════════════════════════════════ */
function storedLang() {
  try { return localStorage.getItem('aftabos-lang'); } catch (e) { return null; }
}
let currentLang = storedLang() || 'en';

function applyLanguage(lang) {
  if (!T[lang]) lang = 'en';
  currentLang = lang;
  try { localStorage.setItem('aftabos-lang', lang); } catch (e) { /* private mode */ }
  const t = T[lang];

  document.documentElement.lang = lang;
  document.documentElement.dir = t.dir;
  if (t.title) document.title = t.title;

  document.querySelectorAll('[data-t]').forEach(el => {
    const v = t[el.getAttribute('data-t')];
    if (v !== undefined) el.textContent = v;
  });

  /* product screenshots come in the visitor's language */
  document.querySelectorAll('[data-src-t]').forEach(img => { img.src = t[img.getAttribute('data-src-t')]; });

  document.querySelectorAll('.lang-opt[data-lang]').forEach(b => {
    const on = b.getAttribute('data-lang') === lang;
    b.classList.toggle('active', on);
    b.setAttribute('aria-pressed', String(on));
  });
  const more = document.querySelector('.lang-more-btn');
  const code = document.querySelector('.lang-more-code');
  const extra = lang === 'zh' || lang === 'ar';
  if (more) more.classList.toggle('active', extra);
  if (code) code.textContent = extra ? t.short : '';

  const waHref = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(t.waMsg)}`;
  document.querySelectorAll('[data-wa]').forEach(a => { a.href = waHref; });
}

function initLang() {
  const wrap = document.querySelector('.lang-more');
  const moreBtn = document.querySelector('.lang-more-btn');
  document.querySelectorAll('.lang-opt[data-lang]').forEach(b => {
    b.addEventListener('click', () => {
      applyLanguage(b.getAttribute('data-lang'));
      if (wrap) { wrap.classList.remove('open'); moreBtn.setAttribute('aria-expanded', 'false'); }
    });
  });
  if (moreBtn) {
    moreBtn.addEventListener('click', e => {
      e.stopPropagation();
      const open = wrap.classList.toggle('open');
      moreBtn.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', e => {
      if (!wrap.contains(e.target)) { wrap.classList.remove('open'); moreBtn.setAttribute('aria-expanded', 'false'); }
    });
  }
}

/* ══════════════════════════════════════
   MOBILE MENU
══════════════════════════════════════ */
function initMenu() {
  const btn = document.getElementById('burger');
  const menu = document.getElementById('mobile-menu');
  if (!btn || !menu) return;
  const set = open => { menu.classList.toggle('open', open); btn.setAttribute('aria-expanded', String(open)); };
  btn.addEventListener('click', () => set(!menu.classList.contains('open')));
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => set(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
}

/* ══════════════════════════════════════
   TOUJARAT PHONE (reuse the hero screen in the feature card)
══════════════════════════════════════ */
function initFeaturePhone() {
  const src = document.querySelector('[data-tj-src]');
  const dest = document.querySelector('[data-tj-dest]');
  if (!src || !dest) return;
  const clone = src.cloneNode(true);
  clone.removeAttribute('data-tj-src');
  clone.classList.remove('phone-front');
  dest.appendChild(clone);
}

/* ══════════════════════════════════════
   SCROLL REVEAL + COUNT-UP
══════════════════════════════════════ */
function initReveal() {
  if (!('IntersectionObserver' in window)) { document.documentElement.classList.add('no-io'); return; }
  document.querySelectorAll('.svc-grid, .proj-grid, .steps, .quotes').forEach(g => {
    g.querySelectorAll('.reveal').forEach((el, i) => { el.style.transitionDelay = `${Math.min(i, 5) * 70}ms`; });
  });
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
  }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

function initCountUp() {
  const els = document.querySelectorAll('[data-count]');
  if (!els.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  els.forEach(el => {
    const target = parseInt(el.getAttribute('data-count'), 10);
    const start = performance.now() + 600;
    const dur = 1000;
    el.textContent = '0';
    function step(now) {
      const p = Math.min(Math.max((now - start) / dur, 0), 1);
      el.textContent = String(Math.round((1 - Math.pow(1 - p, 3)) * target));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}

/* ══════════════════════════════════════
   INIT
══════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  initFeaturePhone();
  applyLanguage(currentLang);
  initLang();
  initMenu();
  initReveal();
  initCountUp();
});
