'use strict';

/* ══════════════════════════════════════
   TRANSLATIONS
══════════════════════════════════════ */
const T = {
  en: {
    dir:'ltr', flag:'🇺🇸', code:'EN',
    navServices:'Services', navWork:'Our Work', navAbout:'About', navContact:'Contact', navCta:'Contact Us',
    heroEyebrow:'Software studio · Miami & Dubai', statProducts:'Live products', statLangs:'Languages we ship in', statCities:'Offices, Miami and Dubai', statFounded:'Founded',
    heroHeadline:'We Build the Digital Infrastructure of Your Business',
    heroSub:'We design and build custom software for businesses and companies: ERP systems, marketplaces, business and mobile apps, and professional websites, engineered to global standards.',
    heroCta1:'Explore Our Work', heroCta2:'Get in Touch',
    heroTrust:'Miami, Florida, USA', heroTrust2:'Dubai, UAE', heroTrust3:'Est. 2024',
    scrollLabel:'Scroll',
    servicesEyebrow:'Our Services', servicesHeading:'What We Build',
    servicesSub:'If your business runs on it, we can build it. From a professional website to a full ERP, we design, build, launch, and support software tailored to how your company works.',
    s1title:'ERP & Operations Systems', s1desc:'Custom ERP for trading, freight, logistics, and multi-business groups: procurement, inventory, accounting, and reporting in one system built around your operations.',
    s2title:'Digital Marketplaces', s2desc:'Full-stack multilingual e-commerce platforms that connect buyers and sellers wherever they are. Built for scale, built for real users.',
    s3title:'Professional Websites', s3desc:'Fast, multilingual websites and web applications for companies, restaurants, retailers, and service businesses, designed to win trust and convert visitors into customers.',
    s4title:'AI-Powered Tools', s4desc:'Intelligent automation and AI-driven assistants that help businesses operate smarter. From WhatsApp knowledge agents to process automation.',
    s5title:'Cybersecurity & Systems', s5desc:'Security audits, RLS policy design, and application hardening for digital businesses. We build secure systems from the ground up.',
    s6title:'Business & Mobile Apps',
    s6desc:'Shop management, point of sale, inventory, booking, and customer apps for phone and web, in the languages your team and customers actually use.',
    workEyebrow:'Featured Work', workHeading:'Our Projects',
    workSub:'Products we have designed, built, and launched, newest first.',
    p1name:'Yagif', p1desc:'Full-stack parking management platform covering owner dashboards for multi-lot oversight, agent interfaces for day-to-day operations, and a customer app for booking and finding nearby parking in real time.', p1status:'Live',
    p2name:'Baazar Chawk', p2desc:'A trilingual marketplace (English, Dari, Pashto) to buy, sell, and rent vehicles, property, electronics, jewelry, fashion, and services, with customer requests and a dedicated wholesale market for traders.', p2status:'Live',
    p3name:'Rah-E-Abrishum Zhaman (RAZ)', p3desc:'Freight and logistics management system for a cross-border cargo operator running routes through China and Central Asia. Covers shipment tracking, warehouse operations, accounting, and staff interfaces in Dari and Pashto.', p3status:'Live',
    p4name:'DEyi', p4desc:'Multi-business enterprise ERP that runs three operations on one platform: trade procurement, currency exchange, and freight forwarding between China and Central Asia, with shared accounting and reporting across every business unit.', p4status:'Live',
    p5name:'Toujarat', p5desc:'Shop management app that puts a whole business on one screen: fast sales with bills sent on WhatsApp, stock across every warehouse, shop and vehicle, customer and supplier debts, imports at full landed cost, and real monthly profit. In Dari, Pashto, and English.', p5status:'Live',
    whyEyebrow:'Why Choose Us', whyHeading:'The AftabOS Difference',
    whySub:'American engineering discipline, paired with a real understanding of the markets our clients operate in.',
    w1num:'01', w1title:'American-Trained Engineering', w1desc:'Founded and led by a U.S.-educated computer scientist, Honors, Summa Cum Laude, Barry University, Miami, trained to the standard of Silicon Valley and building for businesses worldwide.',
    w2num:'02', w2title:'Built for Your Market', w2desc:'Every product is designed around your users, your languages, and your business realities. We ship in five languages and design for how people actually work.',
    w3num:'03', w3title:'End-to-End Delivery', w3desc:'From system architecture and security audit to deployment and long-term support. We own the full lifecycle of every product we build.',
    founderLabel:'About Our Founder', founderName:'Aftab Alam Masjidi', founderTitle:'Founder & Technical Lead',
    founderBio:"Aftab Alam Masjidi founded AftabOS after completing a Bachelor of Science in Computer Science, Honors, Summa Cum Laude at Barry University in Miami, Florida, where he was awarded the Stamps Scholarship, the university's highest merit distinction. Trained in AI, cybersecurity, and full-stack systems engineering, Aftab builds enterprise-grade software for businesses that have long been underserved by modern technology, from freight operators to marketplaces. AftabOS operates from Miami and Dubai, combining American engineering discipline with deep knowledge of emerging markets.",
    founderCred:'Stamps Scholar · Barry University Miami · Summa Cum Laude',
    testEyebrow:'What Our Clients Say', testHeading:'Trusted by Growing Businesses',
    testSub:'From freight networks and parking lots to restaurants and digital markets. Businesses trust AftabOS to build the software they run on every day.',
    t1quote:'I handle the day-to-day at one of the lots. Before Yagif, everything was tracked on paper and it was easy to miss things or lose track of who paid. Now I can see all the bookings, which spots are taken, and manage payments from one screen. It genuinely makes the job simpler.',
    t1name:'Hussain', t1role:'Parking Operations Agent, Yagif',
    t2quote:"We move cargo through China and Kazakhstan every week, and keeping track of it all used to live in someone's head, not on paper. Aftab built us a system that tracks every shipment from the China warehouse to final delivery, handles our accounting, and works the way our staff actually think, in Dari and Pashto, not just English. Real, and it works.",
    t2name:'Najeeb Zhaman', t2role:'Managing Director, Rah-e-Abrishum Zhaman (RAZ)',
    t3quote:'We sell from a stall in a traditional bazaar and customers used to find us by asking around. With Baazar Chawk we are listed online in Dari and Pashto, people can see what we carry and message us before they even come. It brought buyers we never would have reached on our own.',
    t3name:'Mahmood', t3role:'Bazaar Merchant, Baazar Chawk',
    contactEyebrow:'Work With Us', contactHeading:'Ready to build something exceptional?',
    contactSub:"Whether you need an ERP system, a digital marketplace, or a world-class business website. Let's talk. We work with clients in the United States, the Gulf, and internationally.",
    fNameLabel:'Full Name', fNamePlaceholder:'Your full name',
    fCompanyLabel:'Company Name', fCompanyPlaceholder:'Your company or organization',
    fEmailLabel:'Email Address', fEmailPlaceholder:'you@company.com',
    fPhoneLabel:'Phone / WhatsApp (Optional)', fPhonePlaceholder:'+93 or international number',
    fServiceLabel:'Service Interested In', fServiceDefault:'Select a service...',
    fService1:'ERP & Logistics System', fService2:'Digital Marketplace', fService3:'Business Website',
    fService4:'AI Tools & Automation', fService5:'Cybersecurity & Systems', fService6:'Other / Not Sure',
    fService7:'Business or Mobile App',
    fMessageLabel:"Tell us what you're building", fMessagePlaceholder:'Describe your project, timeline, and any specific requirements...',
    fSubmit:'Send via WhatsApp', fSuccessTitle:'Opening WhatsApp',
    fSuccessMsg:"Thank you, {name}. WhatsApp is opening with your message pre-filled. Just hit send. We'll reply as soon as possible.",
    fErrRequired:'This field is required', fErrEmail:'Please enter a valid email address', fErrService:'Please select a service',
    contactInfoTitle:'Get in Touch Directly',
    labelEmail:'Email', labelPhone:'Phone', labelWhatsApp:'WhatsApp', labelMiami:'Miami Office', labelDubai:'Dubai Office',
    waNote:'Message us on WhatsApp. Please mention AftabOS.com in your first message',
    responseNote:'Inquiries received via this website are typically responded to within 24 hours.',
    waCtaEyebrow:'Preferred Contact', waCtaHeading:'The fastest way to reach us is WhatsApp',
    waCtaSub:'A direct message is faster than a form. Most inquiries are answered the same day. Send us a message in English, Arabic, Dari, or Pashto.',
    waCtaBtn:'Message us on WhatsApp', orContact:'or send an email enquiry below',
    footerTagline:'Engineering the digital future of your business, from Miami to Dubai.',
    footerNav:'Navigation', footerLocations:'Locations', footerCopy:'© 2026 AftabOS. All rights reserved.', footerLang:'Language',
  },

  fa: {
    dir:'rtl', flag:'🇦🇫', code:'دری',
    navServices:'خدمات', navWork:'کارهای ما', navAbout:'درباره ما', navContact:'تماس', navCta:'تماس با ما',
    heroEyebrow:'استودیوی نرم‌افزار · میامی و دبی', statProducts:'محصول فعال', statLangs:'زبان پشتیبانی‌شده', statCities:'دفتر، میامی و دبی', statFounded:'سال تأسیس',
    heroHeadline:'ما زیرساخت دیجیتال کسب‌وکار شما را می‌سازیم',
    heroSub:'ما نرم‌افزار سفارشی برای کسب‌وکارها و شرکت‌ها طراحی و می‌سازیم: سیستم‌های ERP، بازارهای دیجیتال، اپلیکیشن‌های تجاری و موبایل، و وب‌سایت‌های حرفه‌ای، با استانداردهای جهانی.',
    heroCta1:'مشاهده کارهای ما', heroCta2:'تماس بگیرید',
    heroTrust:'میامی، فلوریدا، آمریکا', heroTrust2:'دبی، امارات متحده عربی', heroTrust3:'تأسیس ۲۰۲۴',
    scrollLabel:'پایین',
    servicesEyebrow:'خدمات ما', servicesHeading:'چه می‌سازیم',
    servicesSub:'اگر کسب‌وکار شما به آن نیاز دارد، ما می‌سازیم. از یک وب‌سایت حرفه‌ای تا یک سیستم ERP کامل، نرم‌افزاری مطابق شیوه کار شرکت شما طراحی، ساخته، راه‌اندازی و پشتیبانی می‌کنیم.',
    s1title:'سیستم‌های ERP و عملیات', s1desc:'ERP سفارشی برای تجارت، باربری، لجستیک و گروه‌های چندکسب‌وکاره: تدارکات، اجناس، حسابداری و گزارش‌دهی در یک سیستم که بر اساس عملیات شما ساخته شده است.',
    s2title:'بازارهای دیجیتال', s2desc:'پلتفرم‌های تجارت الکترونیک چندزبانه که خریداران و فروشندگان را در هر جایی به هم متصل می‌کنند. ساخته‌شده برای مقیاس، برای کاربران واقعی.',
    s3title:'وب‌سایت‌های حرفه‌ای', s3desc:'وب‌سایت‌ها و برنامه‌های وب سریع و چندزبانه برای شرکت‌ها، رستوران‌ها، فروشگاه‌ها و شرکت‌های خدماتی، طراحی‌شده برای جلب اعتماد و تبدیل بازدیدکننده به مشتری.',
    s4title:'ابزارهای هوش مصنوعی', s4desc:'اتوماسیون هوشمند و دستیارهای هوش مصنوعی که به کسب‌وکارها کمک می‌کنند هوشمندانه‌تر کار کنند. از دستیارهای دانش واتساپ تا اتوماسیون فرآیندها.',
    s5title:'امنیت سایبری و سیستم‌ها', s5desc:'ممیزی امنیتی، طراحی سیاست RLS و سخت‌سازی برنامه‌ها برای کسب‌وکارهای دیجیتال. سیستم‌های ایمن را از پایه می‌سازیم.',
    s6title:'اپلیکیشن‌های تجاری و موبایل',
    s6desc:'اپلیکیشن‌های مدیریت دکان، فروش، اجناس، رزرو و مشتری برای موبایل و وب، به زبان‌هایی که تیم و مشتریان شما واقعاً استفاده می‌کنند.',
    workEyebrow:'کارهای برجسته', workHeading:'پروژه‌های ما',
    workSub:'محصولاتی که طراحی، ساخته و راه‌اندازی کرده‌ایم، از جدیدترین.',
    p1name:'یاجیف', p1desc:'پلتفرم کامل مدیریت پارکینگ با داشبورد صاحبان برای نظارت بر چندین پارکینگ، رابط اپراتورها برای عملیات روزانه، و اپلیکیشن مشتری برای رزرو و یافتن پارکینگ نزدیک.', p1status:'فعال',
    p2name:'بازار چوک', p2desc:'بازار سه‌زبانه (انگلیسی، دری، پشتو) برای خرید، فروش و کرایه موتر، ملکیت، الکترونیک، جواهرات، فیشن و خدمات، همراه با درخواست‌های مشتریان و بازار عمده‌فروشی ویژه برای تاجران.', p2status:'آنلاین',
    p3name:'راه ابریشم ژمان (RAZ)', p3desc:'سیستم مدیریت باربری و لجستیک برای یک اپراتور کارگوی فرامرزی که مسیرهای چین و آسیای مرکزی را اداره می‌کند. ردیابی محموله، عملیات انبار، حسابداری و رابط‌های کارمندان به دری و پشتو.', p3status:'آنلاین',
    p4name:'DEyi', p4desc:'سیستم ERP سازمانی چندکسب‌وکاره که سه عملیات را روی یک پلتفرم اداره می‌کند: تدارکات تجاری، تبادل ارز، و حمل‌ونقل بار میان چین و آسیای مرکزی، با حسابداری و گزارش‌دهی مشترک در همه واحدهای کسب‌وکار.', p4status:'فعال',
    p5name:'تجارت', p5desc:'اپلیکیشن مدیریت دکان که تمام کسب‌وکار را در یک صفحه می‌آورد: فروش سریع با ارسال بل در واتساپ، اجناس در هر گدام، دکان و موتر، قرض‌های مشتریان و تأمین‌کنندگان، واردات با قیمت تمام‌شد، و مفاد واقعی هر ماه. به دری، پشتو و انگلیسی.', p5status:'فعال',
    whyEyebrow:'چرا ما را انتخاب کنید', whyHeading:'تفاوت افتاب‌اُس',
    whySub:'انضباط مهندسی آمریکایی، همراه با شناخت واقعی از بازارهایی که مشتریان ما در آن فعالیت می‌کنند.',
    w1num:'۰۱', w1title:'مهندسی آموزش‌دیده آمریکایی', w1desc:'تأسیس‌شده و رهبری‌شده توسط متخصص علوم کامپیوتر با تحصیلات آمریکایی، با افتخار سوما کام لاود از دانشگاه بری میامی، آموزش‌دیده با استاندارد سیلیکون‌ولی و سازنده برای کسب‌وکارها در سراسر جهان.',
    w2num:'۰۲', w2title:'ساخته‌شده برای بازار شما', w2desc:'هر محصول بر اساس کاربران شما، زبان‌های شما و واقعیت‌های کسب‌وکار شما طراحی می‌شود. ما به پنج زبان تحویل می‌دهیم و برای شیوه واقعی کار مردم طراحی می‌کنیم.',
    w3num:'۰۳', w3title:'تحویل کامل', w3desc:'از معماری سیستم و ممیزی امنیتی تا استقرار و پشتیبانی بلندمدت، ما چرخه کامل هر محصولی را در اختیار داریم.',
    founderLabel:'درباره بنیان‌گذار', founderName:'آفتاب عالم مسجدی', founderTitle:'بنیان‌گذار و رهبر فنی',
    founderBio:'آفتاب عالم مسجدی پس از اخذ مدرک لیسانس علوم کامپیوتر با افتخار سوما کام لاود از دانشگاه بری در میامی، فلوریدا، افتاب‌اُس را تأسیس کرد. او در آنجا بورسیه استمپس، بالاترین افتخار دانشگاه، را دریافت کرد. آفتاب با تخصص در هوش مصنوعی، امنیت سایبری و مهندسی سیستم‌های کامل، نرم‌افزار درجه سازمانی برای کسب‌وکارهایی می‌سازد که مدت‌ها از فناوری مدرن بی‌بهره بوده‌اند، از شرکت‌های باربری تا بازارهای دیجیتال. افتاب‌اُس از میامی و دبی فعالیت می‌کند و انضباط مهندسی آمریکایی را با شناخت عمیق بازارهای نوظهور ترکیب می‌کند.',
    founderCred:'بورسیه استمپس · دانشگاه بری میامی · سوما کام لاود',
    testEyebrow:'نظرات مشتریان', testHeading:'مورد اعتماد کسب‌وکارهای در حال رشد',
    testSub:'از شبکه‌های باربری و پارکینگ‌ها تا رستوران‌ها و بازارهای دیجیتال. کسب‌وکارها به افتاب‌اُس اعتماد می‌کنند که نرم‌افزار موردنیازشان را بسازد.',
    t1quote:'من عملیات روزانه در یکی از پارکینگ‌ها را مدیریت می‌کنم. قبل از یاجیف، همه چیز روی کاغذ ثبت می‌شد و راحت اشتباه پیش می‌آمد. حالا می‌توانم همه رزروها، جای‌های اشغال‌شده و پرداخت‌ها را از یک صفحه ببینم. کار را واقعاً ساده‌تر کرده است.',
    t1name:'حسین', t1role:'مسئول عملیات پارکینگ، یاجیف',
    t2quote:'هر هفته کارگو از طریق چین و قزاقستان جابجا می‌کنیم و نگه‌داشتن حساب همه چیز قبلاً در ذهن کسی بود، نه روی کاغذ. آفتاب برای ما سیستمی ساخت که هر محموله را از انبار چین تا تحویل نهایی ردیابی می‌کند، حسابداری ما را مدیریت می‌کند و به شکلی کار می‌کند که کارمندان ما واقعاً فکر می‌کنند، به دری و پشتو، نه فقط انگلیسی. واقعی است و کار می‌کند.',
    t2name:'نجیب ژمان', t2role:'مدیر عامل، راه ابریشم ژمان (RAZ) باربری و لجستیک',
    t3quote:'ما از یک غرفه در بازار سنتی می‌فروشیم و مشتریان باید با پرس‌وجو ما را پیدا می‌کردند. با بازارچوک به دری و پشتو آنلاین هستیم، مشتریان قبل از آمدن می‌توانند موجودی ما را ببینند و پیام بدهند. خریدارانی آورد که هرگز به آن‌ها دسترسی نداشتیم.',
    t3name:'محمود', t3role:'تاجر بازار، بازارچوک',
    contactEyebrow:'با ما کار کنید', contactHeading:'آماده ساختن چیز استثنایی هستید؟',
    contactSub:'چه به سیستم ERP، بازار دیجیتال یا وب‌سایت تجاری جهانی نیاز داشته باشید، بیایید صحبت کنیم. ما با مشتریان در آمریکا، خلیج فارس و سراسر جهان کار می‌کنیم.',
    fNameLabel:'نام کامل', fNamePlaceholder:'نام کامل شما',
    fCompanyLabel:'نام شرکت', fCompanyPlaceholder:'شرکت یا سازمان شما',
    fEmailLabel:'آدرس ایمیل', fEmailPlaceholder:'ایمیل شما',
    fPhoneLabel:'تلفن / واتساپ (اختیاری)', fPhonePlaceholder:'شماره تلفن بین‌المللی',
    fServiceLabel:'خدمات مورد نظر', fServiceDefault:'یک خدمت انتخاب کنید...',
    fService1:'سیستم ERP و لجستیک', fService2:'بازار دیجیتال', fService3:'وب‌سایت تجاری',
    fService4:'ابزارهای هوش مصنوعی', fService5:'امنیت سایبری', fService6:'سایر / مطمئن نیستم',
    fService7:'اپلیکیشن تجاری یا موبایل',
    fMessageLabel:'پروژه خود را توضیح دهید', fMessagePlaceholder:'پروژه، جدول زمانی و نیازهای خاص خود را شرح دهید...',
    fSubmit:'ارسال از طریق واتساپ', fSuccessTitle:'در حال باز شدن واتساپ',
    fSuccessMsg:'ممنون، {name}. واتساپ با پیام آماده‌شده باز می‌شود، فقط ارسال کنید. در اسرع وقت پاسخ می‌دهیم.',
    fErrRequired:'این فیلد الزامی است', fErrEmail:'لطفاً یک آدرس ایمیل معتبر وارد کنید', fErrService:'لطفاً یک خدمت انتخاب کنید',
    contactInfoTitle:'مستقیم تماس بگیرید',
    labelEmail:'ایمیل', labelPhone:'تلفن', labelWhatsApp:'واتساپ', labelMiami:'دفتر میامی', labelDubai:'دفتر دبی',
    waNote:'در واتساپ پیام بدهید، لطفاً در اولین پیام AftabOS.com را ذکر کنید',
    responseNote:'پرسش‌های دریافت‌شده از طریق این وب‌سایت معمولاً ظرف ۲۴ ساعت پاسخ داده می‌شوند.',
    waCtaEyebrow:'روش ترجیحی تماس', waCtaHeading:'سریع‌ترین راه تماس با ما واتساپ است',
    waCtaSub:'یک پیام مستقیم از فرم سریع‌تر است. اکثر پرسش‌ها همان روز پاسخ داده می‌شوند. به انگلیسی، عربی، دری یا پشتو پیام بدهید.',
    waCtaBtn:'پیام در واتساپ', orContact:'یا از طریق فرم ایمیل زیر ارسال کنید',
    footerTagline:'آینده دیجیتال کسب‌وکار شما را از میامی تا دبی مهندسی می‌کنیم.',
    footerNav:'ناوبری', footerLocations:'مکان‌ها', footerCopy:'© ۲۰۲۶ افتاب‌اُس. تمام حقوق محفوظ است.', footerLang:'زبان',
  },

  ps: {
    dir:'rtl', flag:'🇦🇫', code:'پښتو',
    navServices:'خدمتونه', navWork:'زموږ کارونه', navAbout:'زموږ د پیژندنې', navContact:'اړیکه', navCta:'له موږ سره اړیکه ونیسئ',
    heroEyebrow:'د سافټویر سټوډیو · میامي او دوبۍ', statProducts:'فعال محصولات', statLangs:'ملاتړ شوې ژبې', statCities:'دفترونه، میامي او دوبۍ', statFounded:'د تاسیس کال',
    heroHeadline:'موږ ستاسو د سوداګرۍ ډیجیټل زیربنا جوړوو',
    heroSub:'موږ د سوداګریو او شرکتونو لپاره ځانګړی سافټویر ډیزاین او جوړوو: ERP سیستمونه، ډیجیټل بازارونه، سوداګریز او موبایل اپونه، او مسلکي ویبسایټونه، د نړیوالو معیارونو سره.',
    heroCta1:'زموږ کارونه وګورئ', heroCta2:'اړیکه ونیسئ',
    heroTrust:'میامي، فلوریډا، امریکا', heroTrust2:'دوبۍ، متحده عربي امارات', heroTrust3:'تاسیس ۲۰۲۴',
    scrollLabel:'ښکته',
    servicesEyebrow:'زموږ خدمتونه', servicesHeading:'موږ څه جوړوو',
    servicesSub:'که ستاسو سوداګري ورته اړتیا لري، موږ یې جوړوو. له یوه مسلکي ویبسایټ نه تر بشپړ ERP پورې، موږ ستاسو د شرکت د کار له طریقې سره سم سافټویر ډیزاین، جوړ، پیل او ملاتړ کوو.',
    s1title:'ERP او عملیاتي سیستمونه', s1desc:'د سوداګرۍ، باربرۍ، لوجستیک او ګڼو سوداګریو ډلو لپاره ځانګړی ERP: تدارکات، توکي، حسابداري او راپورونه په یوه سیستم کې چې ستاسو د عملیاتو پر بنسټ جوړ شوی.',
    s2title:'ډیجیټل بازارونه', s2desc:'ګڼ ژبیز بشپړ ای-کامرس پلیټفارمونه چې پیرودونکي او پلورونکي هر ځای سره نښلوي. د پراختیا لپاره جوړ شوي، د ریښتینو کاروونکو لپاره جوړ شوي.',
    s3title:'مسلکي ویبسایټونه', s3desc:'د شرکتونو، رستورانتونو، پلورنځیو او خدماتي سوداګریو لپاره چټک او ګڼ ژبیز ویبسایټونه او ویب اپونه، د باور ګټلو او لیدونکو په پېرودونکو د بدلولو لپاره ډیزاین شوي.',
    s4title:'د AI وسیلې', s4desc:'هوښیار اتومات او د AI مرستندویان چې سوداګریو سره مرسته کوي هوښیارانه کار وکړي. د واټساپ د پوهې اجنټانو نه تر د پروسو اتومات کولو پورې.',
    s5title:'سایبري امنیت او سیستمونه', s5desc:'د ډیجیټل سوداګریو لپاره امنیتي پلټنې، د RLS پالیسۍ ډیزاین او د اپلیکیشن سختول. موږ خوندي سیستمونه له بنسټه جوړوو.',
    s6title:'سوداګریز او موبایل اپونه',
    s6desc:'د دوکان مدیریت، پلور، توکو، بکینګ او پېرودونکو اپونه د موبایل او ویب لپاره، په هغو ژبو چې ستاسو ټیم او پېرودونکي یې په رښتیا کاروي.',
    workEyebrow:'ښکاره شوي کارونه', workHeading:'زموږ پروژې',
    workSub:'هغه محصولات چې موږ ډیزاین، جوړ او پیل کړي، تر ټولو نوي لومړی.',
    p1name:'یاجیف', p1desc:'د پارکینګ مدیریت بشپړ پلیټفارم چې د ډیری پارکینګونو د نظارت لپاره د مالک ډشبورډ، د اپراتورانو انٹرفیس، او د نږدې پارکینګ موندلو او بکینګ لپاره د پیرودونکو اپ لري.', p1status:'فعال',
    p2name:'بازار چوک', p2desc:'درې ژبیز بازار (انګلیسي، دري، پښتو) د موټرو، ملکیتونو، برېښنايي توکو، ګاڼو، فېشن او خدماتو د پېرلو، پلورلو او کرایې لپاره، د پېرودونکو د غوښتنو او د سوداګرو لپاره د ځانګړي عمده پلور بازار سره.', p2status:'ژوندی',
    p3name:'د ابریشم راه ژمان (RAZ)', p3desc:'د باربرۍ او لوجستیک د مدیریت سیستم د یوه پولو پورې کارګو اپریټر لپاره چې د چین او منځنۍ آسیا له لارې مسیرونه چلوي. د محمولې ردیابي، د ذخیره خانې عملیات، حسابداري، او د کارمندانو رابطونه دري او پښتو کې.', p3status:'ژوندی',
    p4name:'DEyi', p4desc:'د ګڼو سوداګریو سازماني ERP سیستم چې درې عملیات په یوه پلیټفارم چلوي: سوداګریز تدارکات، د اسعارو تبادله، او د چین او منځنۍ آسیا ترمنځ د بار لیږد، د ټولو سوداګریزو واحدونو لپاره ګډې حسابدارۍ او راپور ورکولو سره.', p4status:'فعال',
    p5name:'تجارت', p5desc:'د دوکان د مدیریت اپ چې ټوله سوداګري په یوه پاڼه کې راولي: چټک پلور او بل په واټساپ کې لیږل، توکي په هر ګودام، دوکان او موټر کې، د پېرودونکو او عرضه کوونکو پورونه، واردات په تمام شوي قیمت، او د هرې میاشتې اصلي ګټه. په دري، پښتو او انګلیسي.', p5status:'فعال',
    whyEyebrow:'ولې موږ غوره کړئ', whyHeading:'د افتاب‌اُس توپیر',
    whySub:'د امریکایي انجینیرۍ نظم، د هغو بازارونو له ریښتیني پوهې سره چې زموږ پیرودونکي پکې کار کوي.',
    w1num:'۰۱', w1title:'د امریکا روزل شوی انجینیري', w1desc:'د امریکایي زده کړو لرونکي کمپیوټر ساینس پوه لخوا تاسیس او رهبري شوی، د میامي بري پوهنتون نه د سوما کام لاود ویاړ سره، د سیلیکون ولي معیار سره روزل شوی او د نړۍ سوداګریو لپاره جوړونکی.',
    w2num:'۰۲', w2title:'ستاسو د بازار لپاره جوړ شوی', w2desc:'هر محصول ستاسو د کاروونکو، ستاسو د ژبو او ستاسو د سوداګرۍ واقعیتونو پر بنسټ ډیزاین کیږي. موږ په پنځو ژبو کې تحویلوو او د خلکو د ریښتیني کار د طریقې لپاره ډیزاین کوو.',
    w3num:'۰۳', w3title:'د پای تر پایه تحویل', w3desc:'له سیستم معمارۍ او امنیت پلټنې نه تر ځای پرانستنې او اوږد مهاله ملاتړ، موږ د هر محصول بشپړ دوره ساتو.',
    founderLabel:'د بنسټ ایښودونکي پیژندنه', founderName:'آفتاب عالم مسجدي', founderTitle:'بنسټ ایښودونکی او تخنیکي مشر',
    founderBio:'آفتاب عالم مسجدي د افتاب‌اُس بنسټ کیښود وروسته له دې چې د میامي بري پوهنتون نه د سوما کام لاود ویاړ سره د کمپیوټر ساینس لیسانس ترلاسه کړ، چیرته چې هغه سټیمپس سکالرشیپ، د پوهنتون تر ټولو لوړ ویاړ، ترلاسه کړ. د AI، سایبري امنیت او بشپړ سیستمونو انجینیرۍ کې روزل شوی، آفتاب د هغو سوداګریو لپاره سازماني کچې سافټویر جوړوي چې له اوږدې مودې راهیسې له عصري ټکنالوژۍ بې برخې پاتې دي، له باربري شرکتونو نه تر ډیجیټل بازارونو پورې. افتاب‌اُس له میامي او دوبۍ نه فعالیت کوي او د امریکایي انجینیرۍ نظم د نویو بازارونو له ژورې پوهې سره یوځای کوي.',
    founderCred:'سټیمپس سکالر · بري پوهنتون میامي · سوما کام لاود',
    testEyebrow:'زموږ پیرودونکي وايي', testHeading:'د ودې په حال کې سوداګریو باور',
    testSub:'له مالګرۍ شبکو او پارکینګونو نه تر رستورانتونو او ډیجیټل بازارونو. سوداګرۍ افتاب‌اُس ته باور کوي چې هغه سافټویر جوړ کړي چې هره ورځ یې کاروي.',
    t1quote:'زه د یوه پارکینګ ورځنۍ عملیات اداره کوم. د یاجیف نه دمخه، هر څه لاسي ثبتیدل او اشتباه کول اسانه وو. اوس زه ټول بکینګونه، اشغال شوي ځایونه، او تادیات د یوه سکرین نه لیدلای شم. کار یې واقعاً اسان کړی دی.',
    t1name:'حسین', t1role:'د پارکینګ عملیاتي اجنټ، یاجیف',
    t2quote:'موږ هره اونۍ د چین او قزاقستان له لارې کارګو لیږدوو، او د ټولو حساب ساتل به د چا په سر کې و، نه د کاغذ پر مخ. آفتاب موږ ته یو سیستم جوړ کړ چې هره محموله د چین له ذخیره خانې نه تر وروستۍ تحویل ردیابي کوي، زموږ د حسابدارۍ کار اداره کوي، او هغه طریقه کار کوي چې زموږ کارمندان واقعاً فکر کوي، دري او پښتو کې، نه یوازې انګلیسي کې. حقیقي دی او کار کوي.',
    t2name:'نجیب ژمان', t2role:'عمومي مدیر، د ابریشم راه ژمان (RAZ) مالګري او لوجستیک',
    t3quote:'موږ په سنتي بازار کې له یوې غرفې نه پلور کوو او پیرودونکي باید په پوښتلو موږ موندلو. د بازارچوک سره موږ آنلاین په دري او پښتو کې لیست یو، خلک کولای شي له راتلو نه دمخه زموږ توکي وګوري او پیغام راولیږي. هغه پیرودونکي یې راوستل چې موږ به پخپله هیڅکله نه وای موندلي.',
    t3name:'محمود', t3role:'د بازار سوداګر، بازارچوک',
    contactEyebrow:'له موږ سره کار وکړئ', contactHeading:'د یو استثنایي شي جوړولو لپاره چمتو یاست؟',
    contactSub:'که تاسو د ERP سیستم، ډیجیټل بازار یا نړیوال سوداګریز ویبسایټ ته اړتیا لرئ، راځئ خبرې وکړو. موږ په امریکا، خلیج او نړیواله کچه له پیرودونکو سره کار کوو.',
    fNameLabel:'بشپړ نوم', fNamePlaceholder:'ستاسو بشپړ نوم',
    fCompanyLabel:'د شرکت نوم', fCompanyPlaceholder:'ستاسو شرکت یا سازمان',
    fEmailLabel:'د بریښنالیک پته', fEmailPlaceholder:'ستاسو بریښنالیک',
    fPhoneLabel:'ټیلیفون / واټساپ (اختیاري)', fPhonePlaceholder:'نړیوال شمیره',
    fServiceLabel:'د علاقې خدمت', fServiceDefault:'یو خدمت غوره کړئ...',
    fService1:'ERP او لوجستیک سیستم', fService2:'ډیجیټل بازار', fService3:'سوداګریز ویبسایت',
    fService4:'AI وسیلې او اتومات', fService5:'سایبري امنیت', fService6:'نور / ډاډه نه یم',
    fService7:'سوداګریز یا موبایل اپ',
    fMessageLabel:'ستاسو پروژه تشریح کړئ', fMessagePlaceholder:'خپله پروژه، د وخت جدول او ځانګړي اړتیاوې توضیح کړئ...',
    fSubmit:'واټساپ له لارې واستوئ', fSuccessTitle:'واټساپ خلاصیږي',
    fSuccessMsg:'مننه، {name}. واټساپ ستاسو چمتو شوي پیغام سره خلاصیږي، یوازې یې واستوئ. موږ به ژر ځواب درکړو.',
    fErrRequired:'دا ساحه اړینه ده', fErrEmail:'مهرباني وکړئ یو سم بریښنالیک پته دننه کړئ', fErrService:'مهرباني وکړئ یو خدمت غوره کړئ',
    contactInfoTitle:'مستقیم اړیکه ونیسئ',
    labelEmail:'بریښنالیک', labelPhone:'ټیلیفون', labelWhatsApp:'واټساپ', labelMiami:'د میامي دفتر', labelDubai:'د دوبۍ دفتر',
    waNote:'زموږ سره واټساپ کې پیغام واستوئ، مهرباني وکړئ خپل لومړي پیغام کې AftabOS.com یادونه وکړئ',
    responseNote:'د دې ویبسایت له لارې ترلاسه شوي پوښتنې معمولاً د ۲۴ ساعتونو دننه ځواب کیږي.',
    waCtaEyebrow:'غوره اړیکه', waCtaHeading:'له موږ سره د اړیکې تر ټولو چټکه لار واټساپ دی',
    waCtaSub:'یو مستقیم پیغام له فورم نه چټک دی. ډیری پوښتنې په همغه ورځ ځواب کیږي. په انګلیسي، عربي، دري یا پښتو کې پیغام واستوئ.',
    waCtaBtn:'واټساپ کې پیغام واستوئ', orContact:'یا لاندې د ایمیل له لارې پوښتنه واستوئ',
    footerTagline:'ستاسو د سوداګرۍ ډیجیټل راتلونکی له میامي نه تر دوبۍ پورې انجینیري کوو.',
    footerNav:'ناوبري', footerLocations:'ځایونه', footerCopy:'© ۲۰۲۶ افتاب‌اُس. ټول حقونه خوندي دي.', footerLang:'ژبه',
  },

  zh: {
    dir:'ltr', flag:'🇨🇳', code:'中文',
    navServices:'服务', navWork:'项目', navAbout:'关于', navContact:'联系', navCta:'联系我们',
    heroEyebrow:'软件工作室 · 迈阿密与迪拜', statProducts:'上线产品', statLangs:'支持语言', statCities:'办公地点，迈阿密与迪拜', statFounded:'成立年份',
    heroHeadline:'我们为您的企业构建数字基础设施',
    heroSub:'我们为企业和公司设计并开发定制软件：ERP系统、数字市场、商业与移动应用，以及专业网站，均符合国际工程标准。',
    heroCta1:'查看我们的项目', heroCta2:'立即联系',
    heroTrust:'美国佛罗里达州迈阿密', heroTrust2:'阿联酋迪拜', heroTrust3:'成立于2024年',
    scrollLabel:'向下滚动',
    servicesEyebrow:'我们的服务', servicesHeading:'我们构建什么',
    servicesSub:'只要您的业务需要，我们就能构建。从专业网站到完整的ERP系统，我们根据贵公司的运作方式设计、开发、上线并提供支持。',
    s1title:'ERP与运营系统', s1desc:'为贸易、货运、物流及多业务集团定制ERP：采购、库存、财务与报表集于一个围绕您运营打造的系统。',
    s2title:'数字市场平台', s2desc:'连接各地买卖双方的全栈多语言电商平台。为规模化构建，为真实用户设计。',
    s3title:'专业网站', s3desc:'为企业、餐厅、零售商和服务公司打造快速的多语言网站和网络应用，建立信任并将访客转化为客户。',
    s4title:'AI驱动工具', s4desc:'帮助企业更智能运营的智能自动化和AI助手，从WhatsApp知识代理到流程自动化。',
    s5title:'网络安全与系统', s5desc:'为数字企业提供安全审计、RLS策略设计和应用加固服务。从零开始构建安全系统。',
    s6title:'商业与移动应用',
    s6desc:'店铺管理、收银、库存、预约及客户应用，覆盖手机和网页，使用您的团队和客户真正使用的语言。',
    workEyebrow:'精选项目', workHeading:'我们的项目',
    workSub:'我们设计、开发并上线的产品，按时间从新到旧排列。',
    p1name:'Yagif', p1desc:'一体化停车管理平台，涵盖多停车场业主仪表板、日常运营代理界面，以及用于实时预订和查找附近停车位的客户应用。', p1status:'上线运营',
    p2name:'Baazar Chawk数字市场', p2desc:'三语种（英语、达里语、普什图语）综合交易平台，可买卖和租赁车辆、房产、电子产品、珠宝、时尚商品及各类服务，并提供买家需求发布和面向商户的专属批发市场。', p2status:'已上线',
    p3name:'Rah-E-Abrishum Zhaman（RAZ）', p3desc:'为经营中国与中亚跨境货运的运营商构建的货物与物流管理系统。涵盖货物追踪、仓库运营、财务管理以及达里语和普什图语员工界面。', p3status:'已上线',
    p4name:'DEyi', p4desc:'多业务企业ERP，在同一平台上运营三项业务：贸易采购、货币兑换，以及中国与中亚之间的货运代理，各业务单元共享财务核算与报表。', p4status:'上线运营',
    p5name:'Toujarat', p5desc:'店铺管理应用，把整个生意放在一个屏幕上：快速开单并通过WhatsApp发送账单，管理每个仓库、店铺和车辆的库存，追踪客户与供应商欠款，按完整到岸成本核算进口，并计算每月真实利润。支持达里语、普什图语和英语。', p5status:'上线运营',
    whyEyebrow:'为什么选择我们', whyHeading:'AftabOS的差异',
    whySub:'美国工程标准，加上对客户所在市场的真实理解。',
    w1num:'01', w1title:'美国培训的工程能力', w1desc:'由美国培养的计算机科学家创立并领导，以最优等成绩荣誉毕业于迈阿密巴里大学，以硅谷标准训练，为全球企业构建产品。',
    w2num:'02', w2title:'为您的市场而建', w2desc:'每个产品都围绕您的用户、您的语言和您的商业现实而设计。我们以五种语言交付，并按照人们真实的工作方式设计。',
    w3num:'03', w3title:'端到端交付', w3desc:'从系统架构和安全审计到部署和长期支持，我们拥有所构建的每个产品的完整生命周期。',
    founderLabel:'关于创始人', founderName:'Aftab Alam Masjidi', founderTitle:'创始人兼技术负责人',
    founderBio:'Aftab Alam Masjidi在佛罗里达州迈阿密巴里大学以最优等成绩（Summa Cum Laude）荣誉毕业于计算机科学专业后，创立了AftabOS。他在那里获得了Stamps奖学金，即大学最高荣誉奖项。经过AI、网络安全和全栈系统工程的训练，Aftab为长期缺乏现代技术服务的企业构建企业级软件，从货运公司到数字市场。AftabOS在迈阿密和迪拜运营，将美国工程标准与对新兴市场的深刻理解相结合。',
    founderCred:'Stamps学者 · 迈阿密巴里大学 · 最优秀毕业生',
    testEyebrow:'客户评价', testHeading:'获得成长型企业的信任',
    testSub:'从货运网络和停车场到餐厅和数字市场。各地企业信赖AftabOS构建他们日常运营所需的软件。',
    t1quote:'我负责停车场的日常运营。在Yagif出现之前，所有事情都靠手工记录，很容易漏掉或搞混付款记录。现在我可以从一个界面看到所有预订、哪些车位已占用，并管理付款。它真的让工作变得更简单了。',
    t1name:'Hussain', t1role:'停车运营代理，Yagif',
    t2quote:'我们每周都要通过中国和哈萨克斯坦运输货物，以前所有货物信息都存在某个人的脑子里，没有任何书面记录。Aftab为我们开发了一套系统，能追踪每批货物从中国仓库到最终交付的全过程，同时处理我们的账务，而且完全按照我们员工的思维方式运作，使用达里语和普什图语，而不是只有英语。这是真实可用的系统。',
    t2name:'Najeeb Zhaman', t2role:'总经理，Rah-e-Abrishum Zhaman（RAZ）货运与物流',
    t3quote:'我们在传统集市的一个摊位售货，顾客以前要靠口耳相传才能找到我们。有了Baazar Chawk，我们用达里语和普什图语在线上架，顾客来之前就能看到我们的商品并联系我们。带来了我们自己接触不到的买家。',
    t3name:'Mahmood', t3role:'集市商户，Baazar Chawk',
    contactEyebrow:'与我们合作', contactHeading:'准备好构建卓越之作了吗？',
    contactSub:'无论您需要ERP系统、数字市场还是世界级商业网站，让我们谈谈。我们与美国、海湾地区及全球客户合作。',
    fNameLabel:'全名', fNamePlaceholder:'您的全名',
    fCompanyLabel:'公司名称', fCompanyPlaceholder:'您的公司或组织',
    fEmailLabel:'电子邮件地址', fEmailPlaceholder:'您的电子邮件',
    fPhoneLabel:'电话 / WhatsApp（选填）', fPhonePlaceholder:'国际号码',
    fServiceLabel:'感兴趣的服务', fServiceDefault:'请选择服务...',
    fService1:'ERP与物流系统', fService2:'数字市场', fService3:'商业网站',
    fService4:'AI工具与自动化', fService5:'网络安全与系统', fService6:'其他/不确定',
    fService7:'商业或移动应用',
    fMessageLabel:'描述您的项目', fMessagePlaceholder:'描述您的项目、时间表和具体要求...',
    fSubmit:'通过WhatsApp发送', fSuccessTitle:'正在打开WhatsApp',
    fSuccessMsg:'感谢您，{name}。WhatsApp正在打开，消息已预填写，点击发送即可。我们会尽快回复。',
    fErrRequired:'此字段为必填项', fErrEmail:'请输入有效的电子邮件地址', fErrService:'请选择一项服务',
    contactInfoTitle:'直接联系我们',
    labelEmail:'电子邮件', labelPhone:'电话', labelWhatsApp:'WhatsApp', labelMiami:'迈阿密办公室', labelDubai:'迪拜办公室',
    waNote:'通过WhatsApp联系我们，请在第一条消息中提及AftabOS.com',
    responseNote:'通过本网站收到的咨询通常在24小时内回复。',
    waCtaEyebrow:'首选联系方式', waCtaHeading:'联系我们最快的方式是WhatsApp',
    waCtaSub:'直接消息比表单更快。大多数咨询当天就能得到回复。可用英语、阿拉伯语、达里语或普什图语发送消息。',
    waCtaBtn:'通过WhatsApp联系我们', orContact:'或通过下方邮件表单发送咨询',
    footerTagline:'从迈阿密到迪拜，为您的企业构建数字未来。',
    footerNav:'导航', footerLocations:'地点', footerCopy:'© 2026 AftabOS. 版权所有。', footerLang:'语言',
  },

  ar: {
    dir:'rtl', flag:'🇸🇦', code:'العربية',
    navServices:'الخدمات', navWork:'أعمالنا', navAbout:'من نحن', navContact:'اتصل', navCta:'اتصل بنا',
    heroEyebrow:'استوديو برمجيات · ميامي ودبي', statProducts:'منتجات نشطة', statLangs:'لغات مدعومة', statCities:'مكاتب، ميامي ودبي', statFounded:'سنة التأسيس',
    heroHeadline:'نبني البنية التحتية الرقمية لأعمالك',
    heroSub:'نصمم ونبني برمجيات مخصصة للأعمال والشركات: أنظمة ERP، والأسواق الرقمية، وتطبيقات الأعمال والجوال، والمواقع الاحترافية، وفق المعايير العالمية.',
    heroCta1:'استعرض أعمالنا', heroCta2:'تواصل معنا',
    heroTrust:'ميامي، فلوريدا، الولايات المتحدة', heroTrust2:'دبي، الإمارات العربية المتحدة', heroTrust3:'تأسست 2024',
    scrollLabel:'للأسفل',
    servicesEyebrow:'خدماتنا', servicesHeading:'ماذا نبني',
    servicesSub:'إذا كان عملك يحتاجه، فنحن نبنيه. من موقع احترافي إلى نظام ERP متكامل، نصمم ونبني ونطلق وندعم برمجيات مفصلة على طريقة عمل شركتك.',
    s1title:'أنظمة ERP والعمليات', s1desc:'نظام ERP مخصص للتجارة والشحن واللوجستيات ومجموعات الأعمال المتعددة: المشتريات والمخزون والمحاسبة والتقارير في نظام واحد مبني حول عملياتك.',
    s2title:'الأسواق الرقمية', s2desc:'منصات تجارة إلكترونية متعددة اللغات تربط المشترين والبائعين أينما كانوا. مبنية للتوسع، مبنية للمستخدمين الحقيقيين.',
    s3title:'مواقع احترافية', s3desc:'مواقع وتطبيقات ويب سريعة ومتعددة اللغات للشركات والمطاعم ومتاجر التجزئة وشركات الخدمات، مصممة لكسب الثقة وتحويل الزوار إلى عملاء.',
    s4title:'أدوات مدعومة بالذكاء الاصطناعي', s4desc:'أتمتة ذكية ومساعدون مدعومون بالذكاء الاصطناعي يساعدون الأعمال على العمل بذكاء أكبر. من وكلاء المعرفة على واتساب إلى أتمتة العمليات.',
    s5title:'الأمن السيبراني والأنظمة', s5desc:'تدقيقات أمنية وتصميم سياسات RLS وتصليب التطبيقات للأعمال الرقمية. نبني أنظمة آمنة من الصفر.',
    s6title:'تطبيقات الأعمال والجوال',
    s6desc:'تطبيقات لإدارة المتاجر ونقاط البيع والمخزون والحجوزات والعملاء على الجوال والويب، باللغات التي يستخدمها فريقك وعملاؤك فعلاً.',
    workEyebrow:'أعمال مختارة', workHeading:'مشاريعنا',
    workSub:'منتجات صممناها وبنيناها وأطلقناها، الأحدث أولاً.',
    p1name:'Yagif', p1desc:'منصة متكاملة لإدارة مواقف السيارات تشمل لوحة تحكم للملاك لمتابعة مواقف متعددة، وواجهة للمشغلين لإدارة العمليات اليومية، وتطبيق للعملاء لحجز وإيجاد أقرب المواقف.', p1status:'نشط',
    p2name:'بازار چوک', p2desc:'سوق ثلاثي اللغة (الإنجليزية والدارية والبشتونية) لشراء وبيع واستئجار السيارات والعقارات والإلكترونيات والمجوهرات والأزياء والخدمات، مع طلبات العملاء وسوق جملة مخصص للتجار.', p2status:'مباشر',
    p3name:'راه أبريشم ژمان (RAZ)', p3desc:'نظام إدارة الشحن واللوجستيات لمشغل بضائع عابرة للحدود يدير مسارات عبر الصين وآسيا الوسطى. يغطي تتبع الشحنات وعمليات المستودعات والمحاسبة وواجهات الموظفين بالدارية والبشتونية.', p3status:'مباشر',
    p4name:'DEyi', p4desc:'نظام ERP مؤسسي متعدد الأعمال يدير ثلاث عمليات على منصة واحدة: المشتريات التجارية، وصرف العملات، وشحن البضائع بين الصين وآسيا الوسطى، مع محاسبة وتقارير مشتركة لجميع وحدات الأعمال.', p4status:'نشط',
    p5name:'Toujarat', p5desc:'تطبيق لإدارة المتاجر يضع العمل كله في شاشة واحدة: مبيعات سريعة مع إرسال الفواتير عبر واتساب، والمخزون في كل مستودع ومتجر ومركبة، وديون العملاء والموردين، والواردات بكامل تكلفتها، والربح الحقيقي لكل شهر. بالدارية والبشتونية والإنجليزية.', p5status:'نشط',
    whyEyebrow:'لماذا تختارنا', whyHeading:'ما يميز AftabOS',
    whySub:'انضباط هندسي أمريكي، مقترن بفهم حقيقي للأسواق التي يعمل فيها عملاؤنا.',
    w1num:'01', w1title:'هندسة مدربة أمريكياً', w1desc:'تأسست وتُقاد من قبل عالم حاسوب مدرب في الولايات المتحدة، حاصل على مرتبة الشرف بامتياز من جامعة باري في ميامي، مدرب وفق معايير وادي السيليكون ويبني للأعمال حول العالم.',
    w2num:'02', w2title:'مبني لسوقك', w2desc:'كل منتج مصمم حول مستخدميك ولغاتك وواقع أعمالك. نسلّم بخمس لغات ونصمم وفق الطريقة التي يعمل بها الناس فعلاً.',
    w3num:'03', w3title:'تسليم شامل', w3desc:'من الهندسة المعمارية للأنظمة والتدقيق الأمني إلى النشر والدعم طويل الأمد، نملك الدورة الكاملة لكل منتج نبنيه.',
    founderLabel:'عن المؤسس', founderName:'آفتاب عالم مسجدي', founderTitle:'المؤسس والقائد التقني',
    founderBio:'أسس آفتاب عالم مسجدي AftabOS بعد إتمام درجة البكالوريوس في علوم الحاسوب بمرتبة الشرف بامتياز من جامعة باري في ميامي، فلوريدا، حيث حصل على منحة Stamps، أعلى تكريم في الجامعة. مدرب في الذكاء الاصطناعي والأمن السيبراني وهندسة الأنظمة الكاملة، يبني آفتاب برمجيات بمستوى مؤسسي للأعمال التي طالما افتقرت إلى التكنولوجيا الحديثة، من شركات الشحن إلى الأسواق الرقمية. تعمل AftabOS من ميامي ودبي، جامعة بين الانضباط الهندسي الأمريكي والمعرفة العميقة بالأسواق الناشئة.',
    founderCred:'منحة Stamps · جامعة باري ميامي · بمرتبة الشرف بامتياز',
    testEyebrow:'ما يقوله عملاؤنا', testHeading:'موثوق به من قِبل الأعمال النامية',
    testSub:'من شبكات الشحن ومواقف السيارات إلى المطاعم والأسواق الرقمية. تثق الأعمال في AftabOS لبناء البرمجيات التي تعمل عليها كل يوم.',
    t1quote:'أتولى العمليات اليومية في أحد مواقف السيارات. قبل Yagif كان كل شيء يُسجَّل يدوياً وكان من السهل تفويت أشياء أو الخلط في سجلات الدفع. الآن أستطيع رؤية جميع الحجوزات والأماكن المشغولة وإدارة المدفوعات من شاشة واحدة. لقد جعل العمل أبسط بشكل حقيقي.',
    t1name:'حسين', t1role:'وكيل عمليات مواقف السيارات، Yagif',
    t2quote:'ننقل البضائع عبر الصين وكازاخستان كل أسبوع، وكان تتبع كل شيء يعيش في ذهن شخص ما، وليس على الورق. بنى لنا Aftab نظاماً يتتبع كل شحنة من مستودع الصين إلى التسليم النهائي، ويدير محاسبتنا، ويعمل بالطريقة التي يفكر بها موظفونا فعلاً، بالدارية والبشتونية، وليس بالإنجليزية فقط. إنه حقيقي ويعمل.',
    t2name:'نجيب ژمان', t2role:'المدير العام، راه أبريشم ژمان (RAZ) للشحن واللوجستيات',
    t3quote:'نبيع من كشك في بازار تقليدي وكان الزبائن يجدوننا بالسؤال. مع Baazar Chawk أصبحنا مدرجين على الإنترنت بالدارية والبشتونية، يستطيع الناس رؤية ما نعرضه ومراسلتنا قبل المجيء. أحضر لنا مشترين لم نكن لنصل إليهم بمفردنا.',
    t3name:'محمود', t3role:'تاجر بازار، Baazar Chawk',
    contactEyebrow:'اعمل معنا', contactHeading:'هل أنت مستعد لبناء شيء استثنائي؟',
    contactSub:'سواء كنت بحاجة إلى نظام ERP أو سوق رقمية أو موقع تجاري عالمي المستوى، دعنا نتحدث. نعمل مع عملاء في الولايات المتحدة والخليج وحول العالم.',
    fNameLabel:'الاسم الكامل', fNamePlaceholder:'اسمك الكامل',
    fCompanyLabel:'اسم الشركة', fCompanyPlaceholder:'شركتك أو مؤسستك',
    fEmailLabel:'عنوان البريد الإلكتروني', fEmailPlaceholder:'بريدك الإلكتروني',
    fPhoneLabel:'الهاتف / واتساب (اختياري)', fPhonePlaceholder:'رقم دولي',
    fServiceLabel:'الخدمة المطلوبة', fServiceDefault:'اختر خدمة...',
    fService1:'نظام ERP والخدمات اللوجستية', fService2:'السوق الرقمية', fService3:'موقع تجاري',
    fService4:'أدوات الذكاء الاصطناعي والأتمتة', fService5:'الأمن السيبراني', fService6:'أخرى / غير متأكد',
    fService7:'تطبيق أعمال أو جوال',
    fMessageLabel:'أخبرنا عما تبنيه', fMessagePlaceholder:'صف مشروعك والجدول الزمني وأي متطلبات محددة...',
    fSubmit:'إرسال عبر واتساب', fSuccessTitle:'جارٍ فتح واتساب',
    fSuccessMsg:'شكراً لك، {name}. يتم فتح واتساب مع رسالتك جاهزة، فقط اضغط إرسال. سنرد في أقرب وقت.',
    fErrRequired:'هذا الحقل مطلوب', fErrEmail:'يرجى إدخال عنوان بريد إلكتروني صحيح', fErrService:'يرجى اختيار خدمة',
    contactInfoTitle:'تواصل مباشرة',
    labelEmail:'البريد الإلكتروني', labelPhone:'الهاتف', labelWhatsApp:'واتساب', labelMiami:'مكتب ميامي', labelDubai:'مكتب دبي',
    waNote:'راسلنا على واتساب، يرجى ذكر AftabOS.com في رسالتك الأولى',
    responseNote:'يتم الرد على الاستفسارات الواردة عبر هذا الموقع عادةً خلال 24 ساعة.',
    waCtaEyebrow:'طريقة التواصل المفضلة', waCtaHeading:'أسرع طريقة للتواصل معنا هي واتساب',
    waCtaSub:'الرسالة المباشرة أسرع من النموذج. تُجاب معظم الاستفسارات في نفس اليوم. أرسل رسالتك بالإنجليزية أو العربية أو الدارية أو البشتونية.',
    waCtaBtn:'راسلنا على واتساب', orContact:'أو أرسل استفساراً عبر النموذج أدناه',
    footerTagline:'نهندس المستقبل الرقمي لأعمالك، من ميامي إلى دبي.',
    footerNav:'التنقل', footerLocations:'المواقع', footerCopy:'© 2026 AftabOS. جميع الحقوق محفوظة.', footerLang:'اللغة',
  },
};

/* ══════════════════════════════════════
   LANGUAGE
══════════════════════════════════════ */
let currentLang = localStorage.getItem('aftabos-lang') || 'en';

function applyLanguage(lang) {
  if (!T[lang]) lang = 'en';
  currentLang = lang;
  localStorage.setItem('aftabos-lang', lang);
  const t = T[lang];

  document.documentElement.lang = { fa:'fa', ps:'ps', ar:'ar', zh:'zh' }[lang] || 'en';
  document.documentElement.dir = t.dir;

  document.querySelectorAll('[data-t]').forEach(el => {
    const key = el.getAttribute('data-t');
    if (t[key] !== undefined) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') el.placeholder = t[key];
      else el.textContent = t[key];
    }
  });

  document.querySelectorAll('[data-t-select]').forEach(el => {
    const keys = el.getAttribute('data-t-select').split(',');
    el.querySelectorAll('option').forEach((opt, i) => {
      if (keys[i] && t[keys[i]] !== undefined) opt.textContent = t[keys[i]];
    });
  });

  document.querySelectorAll('[data-tp]').forEach(el => {
    const key = el.getAttribute('data-tp');
    if (t[key] !== undefined) el.placeholder = t[key];
  });

  document.querySelectorAll('.lang-display').forEach(el => {
    el.textContent = `${t.flag} ${t.code}`;
  });

  document.querySelectorAll('.lang-option').forEach(opt => {
    opt.classList.toggle('active', opt.getAttribute('data-lang') === lang);
  });
}

/* ══════════════════════════════════════
   NAV SCROLL
══════════════════════════════════════ */
function initNav() {
  const nav = document.getElementById('nav');
  const update = () => nav.classList.toggle('scrolled', window.scrollY > 24);
  window.addEventListener('scroll', update, { passive: true });
  update();
}

/* ══════════════════════════════════════
   MOBILE MENU
══════════════════════════════════════ */
function initMobileMenu() {
  const btn     = document.getElementById('hamburger');
  const menu    = document.getElementById('mobile-menu');
  const overlay = document.getElementById('menu-overlay');
  if (!btn || !menu) return;

  function open() {
    btn.classList.add('open');
    menu.classList.add('open');
    overlay.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }
  function close() {
    btn.classList.remove('open');
    menu.classList.remove('open');
    overlay.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  btn.addEventListener('click', () => btn.classList.contains('open') ? close() : open());
  overlay.addEventListener('click', close);
  menu.querySelectorAll('.mob-link, .mob-cta').forEach(a => a.addEventListener('click', close));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
}

/* ══════════════════════════════════════
   LANG SWITCHER
══════════════════════════════════════ */
function initLangSwitcher() {
  document.querySelectorAll('.lang-switcher').forEach(sw => {
    const btn = sw.querySelector('[data-lang-toggle]');
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const isOpen = sw.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
    });
  });
  document.querySelectorAll('.lang-option').forEach(opt => {
    opt.addEventListener('click', () => {
      applyLanguage(opt.getAttribute('data-lang'));
      closeAll();
    });
  });
  function closeAll() {
    document.querySelectorAll('.lang-switcher.open').forEach(s => {
      s.classList.remove('open');
      s.querySelector('[data-lang-toggle]').setAttribute('aria-expanded', 'false');
    });
  }
  document.addEventListener('click', closeAll);
}

/* ══════════════════════════════════════
   SCROLL REVEAL
══════════════════════════════════════ */
function initScrollReveal() {
  if (!('IntersectionObserver' in window)) {
    document.documentElement.classList.add('no-io');
    return;
  }
  document.querySelectorAll('.bento, .projects, .pillars, .testimonials').forEach(group => {
    group.querySelectorAll('.reveal').forEach((el, i) => {
      el.style.transitionDelay = `${Math.min(i, 5) * 70}ms`;
    });
  });
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

/* ══════════════════════════════════════
   COUNT-UP (hero facts)
══════════════════════════════════════ */
function initCountUp() {
  const els = document.querySelectorAll('[data-count]');
  if (!els.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  els.forEach(el => {
    const target = parseInt(el.getAttribute('data-count'), 10);
    const start = performance.now() + 700;
    const dur = 1100;
    el.textContent = '0';
    function step(now) {
      const p = Math.min(Math.max((now - start) / dur, 0), 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(eased * target));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}

/* ══════════════════════════════════════
   PRODUCT MOCK: parking lot grid
══════════════════════════════════════ */
function initLotMock() {
  const lot = document.querySelector('[data-lot]');
  if (!lot) return;
  const pattern = '1101110110111011011010110111001011011101101110110101';
  const frag = document.createDocumentFragment();
  for (let i = 0; i < 48; i++) {
    const cell = document.createElement('i');
    if (pattern[i] === '1') cell.className = i % 11 === 0 ? 'hot' : 'on';
    frag.appendChild(cell);
  }
  lot.appendChild(frag);
}

/* ══════════════════════════════════════
   CONTACT FORM
══════════════════════════════════════ */
function initForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  function showErr(el, errEl, key) {
    el.classList.add('error');
    const t = T[currentLang] || T.en;
    errEl.textContent = t[key] || T.en[key];
    errEl.classList.add('visible');
  }
  function clearErr(el, errEl) {
    el.classList.remove('error');
    errEl.classList.remove('visible');
  }

  ['f-name','f-company','f-email','f-service','f-message'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', () => clearErr(el, document.getElementById(id+'-err')));
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const t = T[currentLang] || T.en;
    let valid = true;

    const name    = document.getElementById('f-name');
    const company = document.getElementById('f-company');
    const email   = document.getElementById('f-email');
    const service = document.getElementById('f-service');
    const message = document.getElementById('f-message');

    if (!name.value.trim())    { showErr(name,    document.getElementById('f-name-err'),    'fErrRequired'); valid=false; }
    else clearErr(name,    document.getElementById('f-name-err'));
    if (!company.value.trim()) { showErr(company, document.getElementById('f-company-err'), 'fErrRequired'); valid=false; }
    else clearErr(company, document.getElementById('f-company-err'));
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      showErr(email, document.getElementById('f-email-err'), email.value.trim() ? 'fErrEmail' : 'fErrRequired'); valid=false;
    } else clearErr(email, document.getElementById('f-email-err'));
    if (!service.value)        { showErr(service, document.getElementById('f-service-err'), 'fErrService'); valid=false; }
    else clearErr(service, document.getElementById('f-service-err'));
    if (!message.value.trim()) { showErr(message, document.getElementById('f-message-err'), 'fErrRequired'); valid=false; }
    else clearErr(message, document.getElementById('f-message-err'));

    if (!valid) return;

    const phone = (document.getElementById('f-phone') || {}).value || '';
    const waText = encodeURIComponent([
      `*AftabOS Inquiry*`,
      `Name: ${name.value.trim()}`,
      `Company: ${company.value.trim()}`,
      `Email: ${email.value.trim()}`,
      `Phone: ${phone || 'Not provided'}`,
      `Service: ${service.options[service.selectedIndex].text}`,
      ``,
      `Message:`,
      message.value.trim(),
      ``,
      `_Sent via AftabOS.com_`,
    ].join('\n'));

    window.open(`https://wa.me/971556100867?text=${waText}`, '_blank');

    const successMsg = (t.fSuccessMsg || T.en.fSuccessMsg).replace('{name}', name.value.trim());
    const successEl  = document.getElementById('form-success');
    const successTxt = document.getElementById('form-success-msg');
    if (successTxt) successTxt.textContent = successMsg;
    if (successEl)  successEl.classList.add('visible');
    form.style.display = 'none';
  });
}

/* ══════════════════════════════════════
   INIT
══════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  applyLanguage(currentLang);
  initNav();
  initMobileMenu();
  initLangSwitcher();
  initScrollReveal();
  initCountUp();
  initLotMock();
  initForm();
});
