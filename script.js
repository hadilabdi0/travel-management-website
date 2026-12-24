(() => {
  const $ = id => document.getElementById(id);
  const root = document.documentElement;
  const form = $('visaForm');
  const steps = [...document.querySelectorAll('.form-step')];
  const labels = [...document.querySelectorAll('[data-label-step]')];
  const nextBtn = $('nextBtn'), backBtn = $('backBtn'), error = $('formError');
  const progressFill = $('progressFill'), stepCount = $('stepCount'), progressTitle = $('progressTitle');
  const toast = $('toast'), formCard = document.querySelector('.form-card'), successCard = $('successCard');
  const appShell = document.querySelector('.app-shell');
  let current = 0, lang = 'en', lastError = null, submitting = false, submission = null, toastTimer = null;

  /* ------------------------------------------------------------------ *
   *  Arabic translations (keys are the English UI text)
   * ------------------------------------------------------------------ */
  const AR = {
    /* sidebar, top bar, progress */
    'APPLICATION CENTER':'مركز الطلبات','New application':'طلب جديد','Help & guidance':'المساعدة والإرشاد',
    'Your journey, simplified.':'رحلتك أبسط.','A clearer way to prepare your visa application.':'طريقة أوضح لتحضير طلب التأشيرة.',
    'Need a hand?':'هل تحتاج إلى مساعدة؟','Visit help center ↗':'زيارة مركز المساعدة ↗','Application center':'مركز الطلبات',
    'Change language':'تغيير اللغة','Profile':'الملف الشخصي','Main navigation':'التنقل الرئيسي','Application progress':'تقدّم الطلب',
    'APPLICATION PROGRESS':'تقدّم الطلب','Personal details':'البيانات الشخصية','Travel plans':'خطط السفر','Documents':'الوثائق','Review':'المراجعة',
    'Make your next move':'خطوتك القادمة','with confidence.':'تبدأ بثقة.','YOUR APPLICATION STARTS HERE':'ابدأ طلبك من هنا',
    'A simple, guided visa application. Take it one step at a time — you can review everything before submitting.':'طلب تأشيرة بسيط وموجّه. تقدّم خطوة بخطوة وراجع معلوماتك قبل إنهاء النموذج.',
    'STEP {0} OF 4':'الخطوة {0} من 4','COMPLETE':'مكتمل','Application submitted':'تم إرسال الطلب',
    /* step headings */
    'STEP 01 · ABOUT YOU':'الخطوة 01 · عنك','STEP 02 · YOUR JOURNEY':'الخطوة 02 · رحلتك','STEP 03 · GET PREPARED':'الخطوة 03 · التحضير','STEP 04 · FINAL CHECK':'الخطوة 04 · المراجعة النهائية',
    'Personal information':'المعلومات الشخصية','Supporting documents':'الوثائق الداعمة','Review your application':'راجع طلبك',
    "Let's start with the basics. Enter your details exactly as they appear on your passport.":'لنبدأ بالأساسيات. أدخل بياناتك كما تظهر تمامًا في جواز سفرك.',
    "Tell us where you're going and a little about your stay.":'أخبرنا إلى أين تسافر ونبذة عن إقامتك.',
    'Choose the files you have ready.':'اختر الملفات الجاهزة لديك.',
    'Take a moment to check your answers before finishing.':'خذ لحظة لمراجعة إجاباتك قبل الإنهاء.',
    "Let's get you started":'لنبدأ معًا','Your trip, your way':'رحلتك على طريقتك',"You're making progress":'أنت تتقدّم جيدًا','Almost there':'أوشكنا على الانتهاء',
    'Required fields':'حقول إلزامية',
    /* step 1 */
    'About you':'معلومات عنك','Full name':'الاسم الكامل','As shown on your passport':'كما يظهر في جواز السفر',
    "Use the spelling on your passport's identity page.":'استخدم الكتابة الموجودة في صفحة بيانات الهوية بجواز سفرك.',
    "Mother's name":'اسم الأم',"Mother's full name":'الاسم الكامل للأم','Date of birth':'تاريخ الميلاد','Place of birth':'مكان الميلاد','City, country':'المدينة، البلد',
    'Sex':'الجنس','Select':'اختر','Female':'أنثى','Male':'ذكر','Marital status':'الحالة الاجتماعية',
    'Single':'أعزب / عزباء','Married':'متزوج(ة)','Divorced':'مطلّق(ة)','Widowed':'أرمل(ة)',
    'Present nationality':'الجنسية الحالية','Select nationality':'اختر الجنسية','Previous nationality':'الجنسية السابقة','None':'لا يوجد',
    'Algerian':'جزائرية','French':'فرنسية','Moroccan':'مغربية','Tunisian':'تونسية','British':'بريطانية','American':'أمريكية','Canadian':'كندية','Spanish':'إسبانية','Italian':'إيطالية','Other':'أخرى',
    'Leave as "None" if you have never held another nationality.':'اترك الخيار «لا يوجد» إذا لم تحمل أي جنسية أخرى من قبل.',
    'Religion':'الديانة','Muslim':'مسلم(ة)','Christian':'مسيحي(ة)','Jewish':'يهودي(ة)','Prefer not to say':'أفضّل عدم الإفصاح',
    'Qualification':'المؤهل العلمي','No formal education':'بدون تعليم رسمي','Primary school':'تعليم ابتدائي','Secondary / high school':'تعليم ثانوي',
    'Vocational / technical':'تكوين مهني / تقني',"Bachelor's degree":'شهادة ليسانس / بكالوريوس',"Master's degree":'شهادة ماستر / ماجستير','Doctorate':'دكتوراه',
    'Profession':'المهنة','Your current occupation':'وظيفتك الحالية',
    'Passport':'جواز السفر','Passport number':'رقم جواز السفر','Enter passport number':'أدخل رقم جواز السفر','Double-check each character before continuing.':'تحقق من كل حرف قبل المتابعة.',
    'Place of issue':'مكان الإصدار','City or issuing authority':'المدينة أو الجهة المُصدِرة','Date of issue':'تاريخ الإصدار','Date of expiry':'تاريخ الانتهاء',
    'Contact & address':'الاتصال والعنوان','Email address':'البريد الإلكتروني',"We'll use this for application updates.":'سنستخدمه لإرسال مستجدات طلبك.','you@example.com':'name@example.com',
    'Phone number':'رقم الهاتف','Home address':'عنوان المنزل','Street, city, postal code, country':'الشارع، المدينة، الرمز البريدي، البلد',
    'Business address and telephone':'عنوان العمل ورقم الهاتف','Employer or company, address, phone (if applicable)':'جهة العمل أو الشركة، العنوان، الهاتف (إن وُجد)',
    /* step 2 */
    'Your trip':'رحلتك','Destination country':'بلد الوجهة','Choose a destination':'اختر الوجهة','France':'فرنسا','Spain':'إسبانيا','Italy':'إيطاليا','Germany':'ألمانيا','Canada':'كندا',
    'United Kingdom':'المملكة المتحدة','United States':'الولايات المتحدة','Turkey':'تركيا',
    'Purpose of travel':'غرض السفر','Choose a purpose':'اختر الغرض','Tourism / Holiday':'سياحة / عطلة','Study':'دراسة','Business':'أعمال','Work':'عمل','Umrah':'عمرة','Hajj':'حج',
    'Residence':'إقامة','Family visit':'زيارة عائلية','Transit':'عبور','Diplomatic':'دبلوماسي',
    'Intended arrival date':'تاريخ الوصول المقصود','Intended departure date':'تاريخ المغادرة المقصود','Length of stay':'مدة الإقامة','Calculated automatically':'تُحسب تلقائيًا',
    'Calculated from your travel dates.':'تُحسب من تواريخ سفرك.',"Carrier's name":'اسم الناقل','Airline, ship or bus company':'شركة الطيران أو الباخرة أو الحافلات',
    'Your stay':'إقامتك','Accommodation':'نوع الإقامة','Select an option':'اختر خيارًا','Hotel':'فندق','With family or friends':'عند العائلة أو الأصدقاء','Rental accommodation':'سكن بالإيجار',
    'Accommodation address (if known)':'عنوان مقر الإقامة (إن كان معروفًا)','Street, city, postal code':'الشارع، المدينة، الرمز البريدي',
    'Name and address of company or individual at your destination':'اسم وعنوان الشركة أو الشخص في وجهتك',
    'Host, employer, sponsor or organisation (if applicable)':'المضيف أو صاحب العمل أو الكفيل أو الهيئة (إن وُجد)',
    'Travelling companions':'المرافقون',"Accompanying person's name":'اسم المرافق','If you travel with a companion or guardian':'إذا كنت تسافر مع مرافق أو وصي',
    'Relationship':'صلة القرابة','e.g. Spouse, parent, brother':'مثال: زوج/ة، أحد الوالدين، أخ',
    'Dependents travelling on the same passport':'المرافقون المسجَّلون على نفس جواز السفر','+ Add a traveller':'+ إضافة مسافر',
    'Add anyone included on your passport, such as children. Up to 6 people.':'أضف كل من هو مُدرج في جواز سفرك، مثل الأطفال. حتى 6 أشخاص.',
    'Remove this traveller':'إزالة هذا المسافر',
    'Visa fee':'رسوم التأشيرة','Mode of payment':'طريقة الدفع','Cash':'نقدًا','Cheque':'شيك','Free (exempt)':'مجاني (معفى)','Cheque number':'رقم الشيك','Cheque date':'تاريخ الشيك',
    /* step 3 */
    'Prepare your supporting documents':'جهّز وثائقك الداعمة','Select the files you have ready. Accepted formats are PDF, JPG and PNG.':'اختر الملفات الجاهزة لديك. الصيغ المقبولة: PDF وJPG وPNG.',
    'Passport copy':'نسخة من جواز السفر','Identity page, clear and readable · PDF, JPG or PNG':'صفحة الهوية، واضحة ومقروءة · PDF أو JPG أو PNG',
    'Choose a file':'اختر ملفًا','Browse files':'استعراض الملفات','Optional':'اختياري',
    'Passport-size photo':'صورة شخصية','Recent photograph · JPG or PNG':'صورة حديثة · JPG أو PNG',
    'Travel booking or itinerary':'حجز السفر أو برنامج الرحلة','Flight reservation or planned itinerary · PDF or image':'حجز الطيران أو برنامج الرحلة · PDF أو صورة',
    'Proof of accommodation / funds':'إثبات الإقامة / الأموال','Supporting evidence, if required for your visa type':'وثائق داعمة، إذا كانت مطلوبة لنوع تأشيرتك',
    'Document requirements vary by destination and visa category. Check the relevant embassy or consulate website before applying.':'تختلف متطلبات الوثائق حسب الوجهة وفئة التأشيرة. راجع موقع السفارة أو القنصلية المعنية قبل التقديم.',
    /* step 4 */
    'One last look.':'نظرة أخيرة.','Review your details carefully. You can go back to make changes before finishing.':'راجع بياناتك بعناية. يمكنك الرجوع لإجراء تعديلات قبل الإنهاء.',
    'I certify that the information entered above is accurate, and that I will abide by the laws of the destination country during my stay.':'أُقرّ بأن المعلومات المُدخلة أعلاه صحيحة، وبأنني سألتزم بقوانين بلد الوجهة خلال إقامتي.',
    'Signature':'التوقيع','Type your full name':'اكتب اسمك الكامل','Date':'التاريخ',
    '← Back':'رجوع →','Continue':'متابعة','Finish':'إنهاء','Submitting…':'جارٍ إرسال الطلب…',
    'Your progress stays in this session':'يبقى تقدّمك محفوظًا في هذه الجلسة','Accessible by design':'مصمَّم ليكون متاحًا للجميع',
    /* review labels */
    'Destination':'الوجهة','Arrival date':'تاريخ الوصول','Departure date':'تاريخ المغادرة','Carrier':'الناقل','Accommodation address':'عنوان مقر الإقامة',
    'Company or individual at destination':'الشركة أو الشخص في الوجهة','Accompanying person':'المرافق','Dependents on the same passport':'المرافقون على نفس جواز السفر','Traveller {0}':'المسافر {0}',
    'Travel itinerary':'برنامج الرحلة','Accommodation / funds':'الإقامة / الأموال','Not added':'لم تتم الإضافة','Not calculated':'غير محسوبة','Close message':'إغلاق الرسالة',
    /* validation messages */
    'Please fill in "{0}".':'يرجى تعبئة الحقل «{0}».','Please enter a valid email address.':'يرجى إدخال بريد إلكتروني صالح.',
    'Please add the required passport copy before continuing.':'يرجى إضافة نسخة جواز السفر المطلوبة قبل المتابعة.',
    'Your date of birth cannot be in the future.':'لا يمكن أن يكون تاريخ ميلادك في المستقبل.',
    'You must be at least 18 years old to submit an application.':'يجب أن يكون عمرك 18 عامًا على الأقل لتقديم الطلب.',
    'The passport issue date cannot be in the future.':'لا يمكن أن يكون تاريخ إصدار جواز السفر في المستقبل.',
    'Your passport expiry date should be after its issue date.':'يجب أن يكون تاريخ انتهاء جواز السفر بعد تاريخ إصداره.',
    'Your passport has expired. Please enter a valid passport.':'جواز سفرك منتهي الصلاحية. يرجى إدخال جواز سفر ساري.',
    'Your arrival date cannot be in the past.':'لا يمكن أن يكون تاريخ الوصول في الماضي.',
    'Your departure date cannot be in the past.':'لا يمكن أن يكون تاريخ المغادرة في الماضي.',
    'Your departure date should be the same as or later than your arrival date.':'يجب أن يكون تاريخ المغادرة مساويًا لتاريخ الوصول أو بعده.',
    'Your passport expires on {0}, before your departure date ({1}). It must remain valid for your entire trip.':'ينتهي جواز سفرك في {0}، أي قبل تاريخ مغادرتك ({1}). يجب أن يبقى ساريًا طوال فترة رحلتك.',
    'The date of birth of traveller {0} cannot be in the future.':'لا يمكن أن يكون تاريخ ميلاد المسافر {0} في المستقبل.',
    'Please confirm that your information is accurate before finishing.':'يرجى تأكيد صحة معلوماتك قبل الإنهاء.',
    'Please type your name as your signature before finishing.':'يرجى كتابة اسمك كتوقيع قبل الإنهاء.',
    /* confirmation screen */
    'APPLICATION SUBMITTED':'تم إرسال الطلب','Your application has been submitted':'تم إرسال طلبك بنجاح',
    'Thank you, {0}. Keep your reference number safe.':'شكرًا لك، {0}. احتفظ برقم المرجع في مكان آمن.',
    'Your reference number':'رقم مرجع طلبك','Copy':'نسخ','Summary':'الملخص','Applicant':'مقدّم الطلب','Travel dates':'تواريخ السفر','From {0} to {1}':'من {0} إلى {1}','Submitted on':'تاريخ الإرسال',
    'What to do next':'ما الخطوة التالية','Keep your reference number':'احتفظ برقم المرجع','You will need it whenever you contact us about this application.':'ستحتاج إليه كلما تواصلت معنا بشأن هذا الطلب.',
    'Save a copy':'احفظ نسخة','Print this confirmation or save it as a PDF for your records.':'اطبع هذا التأكيد أو احفظه بصيغة PDF للاحتفاظ به.',
    'Keep your documents handy':'أبقِ وثائقك في متناول يدك','Your original passport and supporting documents may be requested.':'قد يُطلب منك جواز السفر الأصلي والوثائق الداعمة.',
    'Print confirmation':'طباعة التأكيد','Start a new application':'بدء طلب جديد',
    /* help center */
    'HELP CENTER':"مركز المساعدة",
    'How can we help?':"كيف يمكننا مساعدتك؟",
    'Find quick answers, see what you need to apply, and reach our team.':"اعثر على إجابات سريعة، وتعرّف على ما تحتاجه للتقديم، وتواصل مع فريقنا.",
    'Frequently asked questions':"الأسئلة الشائعة",
    'Which documents do I need?':"ما الوثائق التي أحتاجها؟",
    'A copy of your passport identity page is required. A passport-size photo, your travel booking or itinerary, and proof of accommodation or funds are optional unless your destination asks for them. Files can be PDF, JPG or PNG.':"نسخة من صفحة بيانات الهوية في جواز السفر مطلوبة. أما الصورة الشخصية وحجز السفر أو برنامج الرحلة وإثبات الإقامة أو الأموال فهي اختيارية ما لم تطلبها وجهتك. يمكن أن تكون الملفات بصيغة PDF أو JPG أو PNG.",
    'How long must my passport be valid?':"ما المدة التي يجب أن يبقى فيها جواز سفري ساريًا؟",
    'It must not be expired and must stay valid until your intended departure date. Some countries ask for more (for example, six months after arrival), so also check the embassy or consulate website.':"يجب ألا يكون منتهي الصلاحية، وأن يبقى ساريًا حتى تاريخ مغادرتك المقصود. تشترط بعض الدول مدة أطول (مثل ستة أشهر بعد الوصول)، لذا راجع أيضًا موقع السفارة أو القنصلية.",
    'Who can apply?':"من يمكنه التقديم؟",
    'The applicant must be at least 18 years old. Children or other people included on your passport can be added as travellers in the Travel plans step.':"يجب أن يكون عمر مقدّم الطلب 18 عامًا على الأقل. يمكن إضافة الأطفال أو غيرهم ممن هم مُدرجون في جواز سفرك كمسافرين في خطوة «خطط السفر».",
    'Can I change my answers before finishing?':"هل يمكنني تعديل إجاباتي قبل الإنهاء؟",
    'Yes. Use the Back button to return to any step. The last step shows a full summary so you can check everything first.':"نعم. استخدم زر «رجوع» للعودة إلى أي خطوة. تعرض الخطوة الأخيرة ملخصًا كاملًا لتراجع كل شيء أولًا.",
    'Is my progress saved?':"هل يتم حفظ تقدّمي؟",
    'Your entries are kept in this browser while the tab stays open, so a refresh will not erase them. For privacy, uploaded files are not kept, so you will need to add them again.':"تبقى بياناتك محفوظة في هذا المتصفح ما دامت علامة التبويب مفتوحة، فلا يمحوها تحديث الصفحة. حفاظًا على الخصوصية لا تُحفظ الملفات المرفوعة، لذا ستحتاج إلى إضافتها من جديد.",
    'What is the reference number?':"ما هو رقم المرجع؟",
    'After you finish, you receive a unique reference number that starts with GFT. Keep it: you will need it whenever you contact us about your application.':"بعد الإنهاء تحصل على رقم مرجع فريد يبدأ بـ GFT. احتفظ به، فستحتاج إليه كلما تواصلت معنا بشأن طلبك.",
    'How do I switch to Arabic or English?':"كيف أبدّل بين العربية والإنجليزية؟",
    'Use the language button at the top of any page. The whole portal, including the form and messages, switches instantly.':"استخدم زر اللغة في أعلى أي صفحة. تتبدّل البوابة بالكامل، بما في ذلك النموذج والرسائل، فورًا.",
    'Date rules at a glance':"قواعد التواريخ باختصار",
    'Date of birth cannot be in the future, and you must be 18 or older.':"لا يمكن أن يكون تاريخ الميلاد في المستقبل، ويجب أن يكون عمرك 18 عامًا فأكثر.",
    'Passport issue date cannot be in the future.':"لا يمكن أن يكون تاريخ إصدار الجواز في المستقبل.",
    'Arrival and departure dates cannot be in the past.':"لا يمكن أن يكون تاريخا الوصول والمغادرة في الماضي.",
    'Departure must be on or after arrival.':"يجب أن تكون المغادرة في يوم الوصول أو بعده.",
    'Your passport must remain valid through your departure date.':"يجب أن يبقى جواز سفرك ساريًا حتى تاريخ مغادرتك.",
    'Still need help?':"ما زلت بحاجة إلى مساعدة؟",
    'Write to our team and include your reference number if you have one.':"راسل فريقنا واذكر رقم المرجع إن كان لديك.",
    'Email support':"راسل الدعم",
    'help@example.com · Support · Always online':"help@example.com · الدعم · متاح دائمًا",
    'Have these ready':"جهّز هذه الأمور",
    'A valid passport (and its number)':"جواز سفر ساري (ورقمه)",
    'Your travel dates and destination':"تواريخ سفرك ووجهتك",
    'A copy of your passport identity page':"نسخة من صفحة بيانات الهوية في جواز السفر",
    'An email address you can access':"بريد إلكتروني يمكنك الوصول إليه",
    'Back to my application':"العودة إلى طلبي",
    'We restored the details you entered earlier in this session. Please add your files again.':"استعدنا البيانات التي أدخلتها سابقًا في هذه الجلسة. يرجى إضافة ملفاتك من جديد.",
    'Clear and start over':"مسح والبدء من جديد",
    'Reference number copied':'تم نسخ رقم المرجع','Keep it somewhere safe.':'احتفظ به في مكان آمن.','Could not copy':'تعذّر النسخ','Please copy the number manually.':'يرجى نسخ الرقم يدويًا.'
  };
  const norm = s => String(s).replace(/[’‘]/g,"'").replace(/[“”]/g,'"').replace(/\s+/g,' ').trim();
  const isAr = () => lang === 'ar';
  function t(en, ...args) {
    const k = norm(en);
    const s = isAr() && AR[k] ? AR[k] : k;
    return s.replace(/\{(\d+)\}/g, (_, i) => args[i]);
  }

  /* Walks a DOM subtree and swaps every known text / placeholder / aria-label for its Arabic version. */
  const origText = new WeakMap(), origAttr = new WeakMap(), ATTRS = ['placeholder', 'aria-label', 'title'];
  function localize(rootEl) {
    const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, { acceptNode(n) {
      const p = n.parentElement;
      if (!p || /^(SCRIPT|STYLE)$/.test(p.tagName) || p.closest('[data-dyn]') || !n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }});
    const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(n => {
      if (!origText.has(n)) origText.set(n, n.nodeValue);
      const o = origText.get(n), k = norm(o);
      n.nodeValue = isAr() && AR[k] ? o.match(/^\s*/)[0] + AR[k] + o.match(/\s*$/)[0] : o;
    });
    const els = rootEl.nodeType === 1 ? [rootEl, ...rootEl.querySelectorAll('[placeholder],[aria-label],[title]')] : [...rootEl.querySelectorAll('[placeholder],[aria-label],[title]')];
    els.forEach(el => ATTRS.forEach(a => {
      if (!el.hasAttribute(a)) return;
      let store = origAttr.get(el); if (!store) origAttr.set(el, store = {});
      if (!(a in store)) store[a] = el.getAttribute(a);
      const k = norm(store[a]);
      el.setAttribute(a, isAr() && AR[k] ? AR[k] : store[a]);
    }));
  }
  ['progressTitle','stepCount','stepEyebrow','formTitle','formDescription','reviewContent','formError','nextBtn','languageLabel','successLead','refNumber','successSummary','toastTitle','toastText','crumb']
    .forEach(id => $(id).setAttribute('data-dyn', ''));

  /* <option> elements keep their English text as the stored value, whatever language is showing */
  const fixOptionValues = scope => scope.querySelectorAll('option:not([value])').forEach(o => { o.value = o.textContent.trim(); });
  fixOptionValues(document);

  /* ------------------------------------------------------------------ *
   *  Date helpers
   * ------------------------------------------------------------------ */
  const pad = n => String(n).padStart(2, '0');
  const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const today = () => ymd(new Date());
  const addYears = (s, n) => { const [y, m, d] = s.split('-').map(Number); return `${y + n}-${pad(m)}-${pad(d)}`; };
  function fmtDate(s) {
    if (!s) return '—';
    const [y, m, d] = s.split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString(isAr() ? 'ar-DZ-u-nu-latn' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  }
  function fmtDateTime(dt) {
    return dt.toLocaleString(isAr() ? 'ar-DZ-u-nu-latn' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  }
  function daysLabel(n) {
    if (!isAr()) return `${n} day${n === 1 ? '' : 's'}`;
    if (n === 1) return 'يوم واحد'; if (n === 2) return 'يومان';
    return n <= 10 ? `${n} أيام` : `${n} يومًا`;
  }
  const el = {
    birth: $('birthDate'), issue: $('passportIssue'), expiry: $('passportExpiry'),
    arrive: $('departure'), leave: $('returnDate')
  };
  /* Date pickers only offer sensible dates (the checks below still apply if a date is typed in by hand) */
  function setDateLimits() {
    const T = today();
    el.birth.max = addYears(T, -18);
    el.issue.max = T;
    el.arrive.min = T;
    el.leave.min = el.arrive.value && el.arrive.value > T ? el.arrive.value : T;
    document.querySelectorAll('.dep-dob').forEach(i => { i.max = T; });
  }

  /* ------------------------------------------------------------------ *
   *  Steps, titles and progress
   * ------------------------------------------------------------------ */
  const titles = [
    ['STEP 01 · ABOUT YOU', 'Personal information', "Let's start with the basics. Enter your details exactly as they appear on your passport.", "Let's get you started"],
    ['STEP 02 · YOUR JOURNEY', 'Travel plans', "Tell us where you're going and a little about your stay.", 'Your trip, your way'],
    ['STEP 03 · GET PREPARED', 'Supporting documents', 'Choose the files you have ready.', "You're making progress"],
    ['STEP 04 · FINAL CHECK', 'Review your application', 'Take a moment to check your answers before finishing.', 'Almost there']
  ];
  const arrow = back => isAr() ? (back ? '→' : '←') : (back ? '←' : '→');
  function renderButtons() {
    if (submitting) { nextBtn.innerHTML = `<span class="spinner" aria-hidden="true"></span> ${t('Submitting…')}`; return; }
    nextBtn.innerHTML = current === 3 ? `${t('Finish')} <span>✓</span>` : `${t('Continue')} <span>${arrow(false)}</span>`;
  }
  function renderProgress() {
    const done = !!submission;
    labels.forEach((l, i) => { l.classList.toggle('current', !done && i === current); l.classList.toggle('done', done || i < current); });
    $('stepEyebrow').textContent = t(titles[current][0]);
    $('formTitle').textContent = t(titles[current][1]);
    $('formDescription').textContent = t(titles[current][2]);
    progressTitle.textContent = t(done ? 'Application submitted' : titles[current][3]);
    stepCount.textContent = done ? t('COMPLETE') : t('STEP {0} OF 4', current + 1);
    progressFill.style.width = done ? '100%' : `${((current + 1) / 4) * 100}%`;
    renderButtons();
  }
  function showStep(n, noScroll) {
    current = n;
    steps.forEach((s, i) => s.classList.toggle('active', i === n));
    backBtn.hidden = n === 0;
    lastError = null; renderError(); clearMarks();
    renderProgress();
    if (n === 3) buildReview();
    saveDraft();
    if (!noScroll) document.querySelector('.progress-panel').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  /* ------------------------------------------------------------------ *
   *  Validation
   * ------------------------------------------------------------------ */
  function renderError() { error.textContent = lastError ? t(...lastError) : ''; }
  function clearMarks() {
    form.querySelectorAll('.has-error').forEach(h => h.classList.remove('has-error'));
    form.querySelectorAll('[aria-invalid]').forEach(i => i.removeAttribute('aria-invalid'));
  }
  const problem = (field, ...msg) => ({ field, msg });
  function fieldLabel(f) {
    const l = f.closest('.field') && f.closest('.field').querySelector('label');
    return l ? l.textContent.replace('*', '').trim() : '';
  }
  function validate(n) {
    const T = today();
    for (const f of steps[n].querySelectorAll('[required]')) {
      if (f.type === 'file') { if (!f.files.length) return problem(f, 'Please add the required passport copy before continuing.'); continue; }
      if (!f.value.trim()) return problem(f, 'Please fill in "{0}".', fieldLabel(f));
      if (f.type === 'email' && !f.checkValidity()) return problem(f, 'Please enter a valid email address.');
    }
    if (n === 0) {
      const bd = el.birth.value, iss = el.issue.value, exp = el.expiry.value;
      if (bd > T) return problem(el.birth, 'Your date of birth cannot be in the future.');
      if (bd > addYears(T, -18)) return problem(el.birth, 'You must be at least 18 years old to submit an application.');
      if (iss > T) return problem(el.issue, 'The passport issue date cannot be in the future.');
      if (exp <= iss) return problem(el.expiry, 'Your passport expiry date should be after its issue date.');
      if (exp < T) return problem(el.expiry, 'Your passport has expired. Please enter a valid passport.');
    }
    if (n === 1) {
      const a = el.arrive.value, r = el.leave.value, exp = el.expiry.value;
      if (a < T) return problem(el.arrive, 'Your arrival date cannot be in the past.');
      if (r < T) return problem(el.leave, 'Your departure date cannot be in the past.');
      if (r < a) return problem(el.leave, 'Your departure date should be the same as or later than your arrival date.');
      if (exp < r) return problem(el.leave, 'Your passport expires on {0}, before your departure date ({1}). It must remain valid for your entire trip.', fmtDate(exp), fmtDate(r));
      const rows = [...document.querySelectorAll('#dependents .dep-row')];
      for (let i = 0; i < rows.length; i++) {
        const dob = rows[i].querySelector('.dep-dob');
        if (dob.value && dob.value > T) return problem(dob, 'The date of birth of traveller {0} cannot be in the future.', i + 1);
      }
    }
    return null;
  }
  function fail(p) {
    lastError = p.msg; renderError();
    const host = p.field.closest('.field') || p.field.closest('.upload-row') || p.field.closest('.dep-cell') || p.field.closest('.consent-check');
    if (host) { host.classList.add('has-error'); host.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    p.field.setAttribute('aria-invalid', 'true');
    p.field.focus({ preventScroll: true });
  }
  form.addEventListener('input', clearFieldMark); form.addEventListener('change', clearFieldMark);
  function clearFieldMark(e) {
    const host = e.target.closest('.has-error'); if (host) host.classList.remove('has-error');
    e.target.removeAttribute('aria-invalid');
  }

  /* ------------------------------------------------------------------ *
   *  Review screen
   * ------------------------------------------------------------------ */
  const escapeHtml = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  function value(id, kind) {
    const f = $(id); if (!f) return '—';
    if (f.type === 'file') return f.files.length ? f.files[0].name : t('Not added');
    if (kind === 'date') return fmtDate(f.value);
    if (f.tagName === 'SELECT') return f.value ? f.options[f.selectedIndex].text.trim() : '—';
    return f.value.trim() || '—';
  }
  const reviewGroup = (title, entries) => `<section class="review-section"><h3>${escapeHtml(t(title))}</h3><div class="review-items">${entries.map(([l, v]) => `<div class="review-item"><small>${escapeHtml(t(l))}</small><strong dir="auto">${escapeHtml(v)}</strong></div>`).join('')}</div></section>`;
  function dependentsSummary() {
    return [...document.querySelectorAll('#dependents .dep-row')].map(r => {
      const g = c => r.querySelector(c).value.trim(), sex = r.querySelector('.dep-sex');
      return [g('.dep-name'), sex.value ? sex.options[sex.selectedIndex].text.trim() : '', fmtDate(g('.dep-dob')) === '—' ? '' : fmtDate(g('.dep-dob')), g('.dep-rel')].filter(Boolean).join(' · ');
    }).filter(Boolean);
  }
  function buildReview() {
    const days = value('duration'), deps = dependentsSummary();
    const payment = $('payment').value === 'Cheque' ? `${value('payment')} · ${value('chequeNo')} · ${value('chequeDate', 'date')}` : value('payment');
    $('reviewContent').innerHTML =
      reviewGroup('Personal information', [['Full name', value('fullName')], ["Mother's name", value('motherName')], ['Date of birth', value('birthDate', 'date')], ['Place of birth', value('birthPlace')], ['Sex', value('sex')], ['Marital status', value('maritalStatus')], ['Present nationality', value('nationality')], ['Previous nationality', value('prevNationality')], ['Religion', value('religion')], ['Qualification', value('qualification')], ['Profession', value('profession')]]) +
      reviewGroup('Passport', [['Passport number', value('passport')], ['Place of issue', value('passportPlace')], ['Date of issue', value('passportIssue', 'date')], ['Date of expiry', value('passportExpiry', 'date')]]) +
      reviewGroup('Contact & address', [['Email address', value('email')], ['Phone number', value('phone')], ['Home address', value('homeAddress')], ['Business address and telephone', value('businessAddress')]]) +
      reviewGroup('Travel plans', [['Destination', value('destination')], ['Purpose of travel', value('visaType')], ['Arrival date', value('departure', 'date')], ['Departure date', value('returnDate', 'date')], ['Length of stay', days === '—' ? t('Not calculated') : days], ['Carrier', value('carrier')], ['Accommodation', value('accommodation')], ['Accommodation address', value('address')], ['Company or individual at destination', value('hostName')], ['Accompanying person', value('companionName')], ['Relationship', value('companionRelation')], ['Mode of payment', payment]]) +
      (deps.length ? reviewGroup('Dependents on the same passport', deps.map((d, i) => [t('Traveller {0}', i + 1), d])) : '') +
      reviewGroup('Documents', [['Passport copy', value('passportFile')], ['Passport-size photo', value('photoFile')], ['Travel itinerary', value('bookingFile')], ['Accommodation / funds', value('proofFile')]]);
  }

  /* ------------------------------------------------------------------ *
   *  Length of stay, file names, cheque fields, dependents
   * ------------------------------------------------------------------ */
  function updateDuration() {
    const a = el.arrive.value, b = el.leave.value, d = $('duration');
    if (a && b && b >= a) d.value = daysLabel(Math.round((new Date(b + 'T00:00:00') - new Date(a + 'T00:00:00')) / 86400000));
    else d.value = '';
  }
  ['departure', 'returnDate'].forEach(id => $(id).addEventListener('change', () => { setDateLimits(); updateDuration(); }));
  function setText(node, en) { node.textContent = en; localize(node); }
  const fileMap = [['passportFile', 'passportFileName', 'Choose a file'], ['photoFile', 'photoFileName', 'Optional'], ['bookingFile', 'bookingFileName', 'Optional'], ['proofFile', 'proofFileName', 'Optional']];
  fileMap.forEach(([id, label, fallback]) => $(id).addEventListener('change', e => {
    const n = $(label); if (e.target.files.length) n.textContent = e.target.files[0].name; else setText(n, fallback);
  }));
  $('payment').addEventListener('change', e => {
    const on = e.target.value === 'Cheque';
    $('chequeNoField').hidden = !on; $('chequeDateField').hidden = !on;
  });

  const depList = $('dependents'), addDep = $('addDependent'), MAX_DEP = 6;
  const updateAddState = () => { addDep.disabled = depList.children.length >= MAX_DEP; };
  function addDependentRow(silent) {
    if (depList.children.length >= MAX_DEP) return null;
    const row = document.createElement('div'); row.className = 'dep-row';
    row.innerHTML = '<div class="dep-cell"><small>Full name</small><input class="dep-name" autocomplete="off"></div>' +
      '<div class="dep-cell"><small>Sex</small><select class="dep-sex"><option value=""></option><option>Female</option><option>Male</option></select></div>' +
      '<div class="dep-cell"><small>Date of birth</small><input class="dep-dob" type="date"></div>' +
      '<div class="dep-cell"><small>Relationship</small><input class="dep-rel" autocomplete="off"></div>' +
      '<button type="button" class="dep-remove" aria-label="Remove this traveller">×</button>';
    fixOptionValues(row); localize(row);
    row.querySelector('.dep-remove').addEventListener('click', () => { row.remove(); updateAddState(); addDep.focus(); saveDraft(); });
    depList.appendChild(row); setDateLimits(); updateAddState();
    if (!silent) { row.querySelector('.dep-name').focus(); saveDraft(); }
    return row;
  }
  addDep.addEventListener('click', () => addDependentRow());

  /* ------------------------------------------------------------------ *
   *  Submission (front-end simulation)
   * ------------------------------------------------------------------ */
  const DRAFT_KEY = 'gft-draft';
  const REF_CHARS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // no 0/O/1/I/L to avoid misreading
  function randomChars(n) {
    const a = new Uint32Array(n);
    if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(a); else for (let i = 0; i < n; i++) a[i] = Math.floor(Math.random() * 4294967296);
    return [...a].map(v => REF_CHARS[v % REF_CHARS.length]).join('');
  }
  const loadRefs = () => { try { return JSON.parse(localStorage.getItem('gft-refs') || '[]'); } catch (e) { return []; } };
  function makeReference() {
    const used = new Set(loadRefs().map(r => r.ref)), d = new Date();
    const stamp = `${String(d.getFullYear()).slice(2)}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
    let ref; do { ref = `GFT-${stamp}-${randomChars(6)}`; } while (used.has(ref));
    try { const list = loadRefs(); list.push({ ref, at: d.toISOString() }); localStorage.setItem('gft-refs', JSON.stringify(list.slice(-200))); } catch (e) { /* storage unavailable: reference is still random */ }
    return ref;
  }
  function complete() {
    const get = id => $(id).value.trim();
    submission = {
      ref: makeReference(), at: new Date(), name: get('fullName'), email: get('email'), destination: $('destination').value, purpose: $('visaType').value,
      arrive: get('departure'), leave: get('returnDate'), duration: $('duration').value
    };
    submitting = false; nextBtn.disabled = false; backBtn.disabled = false;
    try { sessionStorage.removeItem(DRAFT_KEY); } catch (e) { /* ignore */ } $('draftNote').hidden = true;
    formCard.hidden = true; successCard.hidden = false;
    renderProgress(); renderSuccess();
    document.querySelector('.progress-panel').scrollIntoView({ behavior: 'smooth', block: 'start' });
    $('successTitle').focus({ preventScroll: true });
  }
  function renderSuccess() {
    if (!submission) return;
    const s = submission;
    $('successLead').textContent = t('Thank you, {0}. Keep your reference number safe.', s.name);
    $('refNumber').textContent = s.ref;
    $('successSummary').innerHTML = [
      ['Applicant', s.name], ['Email address', s.email], ['Destination', t(s.destination)], ['Purpose of travel', t(s.purpose)],
      ['Travel dates', t('From {0} to {1}', fmtDate(s.arrive), fmtDate(s.leave))], ['Submitted on', fmtDateTime(s.at)]
    ].map(([l, v]) => `<div class="review-item"><small>${escapeHtml(t(l))}</small><strong dir="auto">${escapeHtml(v)}</strong></div>`).join('');
  }
  function resetApplication() {
    form.reset(); depList.innerHTML = ''; updateAddState();
    fileMap.forEach(([, label, fallback]) => setText($(label), fallback));
    $('chequeNoField').hidden = true; $('chequeDateField').hidden = true;
    $('duration').value = ''; $('signDate').value = today();
    submission = null; submitting = false;
    try { sessionStorage.removeItem(DRAFT_KEY); } catch (e) { /* ignore */ } $('draftNote').hidden = true;
    successCard.hidden = true; formCard.hidden = false;
    setDateLimits(); showStep(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  nextBtn.addEventListener('click', () => {
    if (submitting) return;
    if (current < 3) { const p = validate(current); if (p) return fail(p); showStep(current + 1); return; }
    for (let i = 0; i < 3; i++) { const p = validate(i); if (p) { showStep(i, true); return fail(p); } } // re-check everything
    const ok = $('confirmAccuracy');
    if (!ok.checked) { lastError = ['Please confirm that your information is accurate before finishing.']; renderError(); ok.focus(); return; }
    const sig = $('signName');
    if (!sig.value.trim()) { fail(problem(sig, 'Please type your name as your signature before finishing.')); return; }
    lastError = null; renderError();
    submitting = true; nextBtn.disabled = true; backBtn.disabled = true; renderButtons();
    setTimeout(complete, 1800); // simulated network delay
  });
  backBtn.addEventListener('click', () => showStep(Math.max(0, current - 1)));

  function showToast(titleEn, textEn) {
    $('toastTitle').textContent = t(titleEn); $('toastText').textContent = textEn ? t(textEn) : '';
    toast.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 3500);
  }
  $('closeToast').addEventListener('click', () => toast.classList.remove('show'));
  $('copyRef').addEventListener('click', async () => {
    if (!submission) return;
    try { await navigator.clipboard.writeText(submission.ref); }
    catch (e) {
      const ta = document.createElement('textarea'); ta.value = submission.ref; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select();
      let ok = false; try { ok = document.execCommand('copy'); } catch (err) { ok = false; } ta.remove();
      if (!ok) return showToast('Could not copy', 'Please copy the number manually.');
    }
    showToast('Reference number copied', 'Keep it somewhere safe.');
  });
  $('printBtn').addEventListener('click', () => window.print());
  $('newAppBtn').addEventListener('click', resetApplication);

  /* ------------------------------------------------------------------ *
   *  Language
   * ------------------------------------------------------------------ */
  function setLang(l) {
    lang = l;
    try { localStorage.setItem('gft-lang', l); } catch (e) { /* ignore */ }
    root.lang = l; root.dir = l === 'ar' ? 'rtl' : 'ltr';
    $('languageLabel').textContent = l === 'ar' ? 'العربية' : 'English';
    document.title = l === 'ar' ? 'Go Fly Travel — بوابة طلب التأشيرة' : 'Go Fly Travel — Visa Application Portal';
    localize(appShell); localize(toast);
    renderProgress(); renderError(); updateDuration();
    if (!submission && current === 3) buildReview();
    renderSuccess(); renderView();
  }
  $('languageToggle').addEventListener('click', () => setLang(isAr() ? 'en' : 'ar'));


  /* ------------------------------------------------------------------ *
   *  Help center view (#help) and normal application view (#application)
   * ------------------------------------------------------------------ */
  const helpView = $('help'), navLinks = [...document.querySelectorAll('.side-nav .nav-link')];
  const hiddenInHelp = [document.querySelector('.welcome'), document.querySelector('.progress-panel'), document.querySelector('.content-grid')];
  let helpOn = false;
  function renderView() {
    helpView.hidden = !helpOn; hiddenInHelp.forEach(e => { e.hidden = helpOn; });
    navLinks[0].classList.toggle('active', !helpOn); navLinks[1].classList.toggle('active', helpOn);
    $('crumb').textContent = t(helpOn ? 'Help & guidance' : 'New application');
  }
  function route() {
    const on = location.hash === '#help';
    if (on === helpOn) return;
    helpOn = on; renderView(); window.scrollTo({ top: 0, behavior: 'instant' });
  }
  window.addEventListener('hashchange', route);

  /* ------------------------------------------------------------------ *
   *  Saved progress (kept in this browser tab only; files are never stored)
   * ------------------------------------------------------------------ */
  const SKIP_DRAFT = new Set(['confirmAccuracy', 'signName', 'signDate']);
  let draftTimer = null;
  function saveDraft() {
    clearTimeout(draftTimer);
    draftTimer = setTimeout(() => {
      if (submission || submitting) return;
      try {
        const data = {};
        form.querySelectorAll('input,select,textarea').forEach(f => {
          if (!f.id || f.type === 'file' || f.type === 'checkbox' || f.readOnly || SKIP_DRAFT.has(f.id) || f.closest('.dep-row')) return;
          data[f.id] = f.value;
        });
        const deps = [...document.querySelectorAll('#dependents .dep-row')].map(r => ({ name: r.querySelector('.dep-name').value, sex: r.querySelector('.dep-sex').value, dob: r.querySelector('.dep-dob').value, rel: r.querySelector('.dep-rel').value }));
        if (!deps.length && !Object.values(data).some(Boolean)) { sessionStorage.removeItem(DRAFT_KEY); return; }
        sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ data, deps, step: Math.min(current, 2) }));
      } catch (e) { /* storage unavailable: progress simply is not saved */ }
    }, 250);
  }
  form.addEventListener('input', saveDraft); form.addEventListener('change', saveDraft);
  function restoreDraft() {
    let d = null; try { d = JSON.parse(sessionStorage.getItem(DRAFT_KEY) || 'null'); } catch (e) { d = null; }
    if (!d || !d.data) return;
    Object.entries(d.data).forEach(([id, v]) => { const f = $(id); if (f && typeof v === 'string') f.value = v; });
    (d.deps || []).slice(0, MAX_DEP).forEach(r => {
      const row = addDependentRow(true); if (!row) return;
      row.querySelector('.dep-name').value = r.name || ''; row.querySelector('.dep-sex').value = r.sex || '';
      row.querySelector('.dep-dob').value = r.dob || ''; row.querySelector('.dep-rel').value = r.rel || '';
    });
    const cheque = $('payment').value === 'Cheque'; $('chequeNoField').hidden = !cheque; $('chequeDateField').hidden = !cheque;
    setDateLimits(); updateDuration(); showStep(Number(d.step) || 0, true);
    $('draftNote').hidden = false;
  }
  $('clearDraft').addEventListener('click', resetApplication);

  /* signature date defaults to today */
  $('signDate').value = today();
  setDateLimits();
  showStep(0, true);
  restoreDraft(); route();
  let saved = null; try { saved = localStorage.getItem('gft-lang'); } catch (e) { /* ignore */ }
  if (saved === 'ar') setLang('ar');
})();
