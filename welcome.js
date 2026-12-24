(() => {
  const body = document.body;
  const root = document.documentElement;

  /* ---------- open the portal / go back to the welcome page ---------- */
  function openPortal(targetId) {
    body.classList.remove('is-welcome');
    if (targetId === 'help') { location.hash = '#help'; window.scrollTo({ top: 0, behavior: 'instant' }); return; }
    if (location.hash === '#help') location.hash = '#application';
    const target = targetId ? document.getElementById(targetId) : null;
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }
  function openWelcome() {
    body.classList.add('is-welcome');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  document.querySelectorAll('[data-start]').forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();
      openPortal(el.getAttribute('data-start') || '');
    });
  });

  // The existing logo in the portal sidebar takes people back to the welcome page.
  const portalBrand = document.querySelector('.sidebar .brand');
  if (portalBrand) portalBrand.addEventListener('click', e => { e.preventDefault(); openWelcome(); });

  // Deep links (#application, #checklist, #help) go straight to the portal.
  if (['#application', '#checklist', '#help'].includes(location.hash)) {
    body.classList.remove('is-welcome');
  }

  /* ---------- on-page checklist ---------- */
  const dlg = document.getElementById('lpChecklist');
  function closeChecklist() { if (dlg.open) dlg.close(); }
  document.querySelectorAll('[data-open-checklist]').forEach(el => {
    el.addEventListener('click', e => { e.preventDefault(); dlg.showModal(); });
  });
  document.getElementById('lpChecklistClose').addEventListener('click', closeChecklist);
  document.getElementById('lpChecklistDone').addEventListener('click', closeChecklist);
  // clicking the dark backdrop closes it too
  dlg.addEventListener('click', e => { if (e.target === dlg) closeChecklist(); });
  // starting the application from inside the dialog closes it first
  document.getElementById('lpChecklistStart').addEventListener('click', closeChecklist);

  /* ---------- English / Arabic for the welcome page ---------- */
  const ar = {
    nav_home: 'الرئيسية', nav_services: 'خدماتنا', nav_dest: 'الوجهات', nav_contact: 'تواصل معنا',
    cta_apply: 'قدّم الآن', eyebrow: 'طلبات تأشيرة موجّهة',
    title_a: 'بوابتك إلى العالم', title_b: 'تبدأ من هنا.',
    lead: 'طريقة بسيطة وموجّهة لتحضير طلب التأشيرة. تقدّم خطوة بخطوة وراجع كل شيء قبل الإنهاء.',
    cta_start: 'ابدأ طلبك', cta_start2: 'ابدأ طلبك', cta_discover: 'اكتشف خدماتنا',
    stat1: 'خطوات موجّهة', stat2: 'وجهات', stat3: 'متاح على الإنترنت',
    tile1: 'عمرة', tile1s: 'تأشيرات العمرة', tile2: 'فنادق', tile2s: 'إقامة بكل ثقة',
    tile3: 'طيران', tile3s: 'سافر بسهولة', tile4: 'رحلات', tile4s: 'اكتشف المزيد',
    tr1h: 'واضح وبسيط', tr1p: 'خطوات بلغة مبسّطة من البداية للنهاية',
    tr2h: 'وجهات متعددة', tr2p: 'اختر من وجهات التأشيرة الشائعة',
    tr3h: 'تحقق مدمج', tr3p: 'فحص الحقول والتواريخ أثناء التعبئة',
    tr4h: 'مساعدة في كل خطوة', tr4p: 'تلميحات تحت كل حقل يحتاج إلى شرح',
    sv_kicker: 'خدماتنا', sv_h: 'كل ما تحتاجه لرحلتك',
    sv_p: 'من أول نموذج إلى المراجعة الأخيرة، كل التفاصيل منظّمة في مكان واحد.',
    s1h: 'طلب تأشيرة عبر الإنترنت', s1p: 'طلب موجّه من أربع خطوات يمكنك إكماله بالسرعة التي تناسبك.',
    s1a: 'إرشاد خطوة بخطوة', s1b: 'مراجعة قبل الإنهاء', s1c: 'مؤشر تقدّم واضح',
    s2h: 'تحضير الوثائق', s2p: 'اعرف بالضبط الملفات الداعمة التي يجب تجهيزها.',
    s2a: 'قائمة الوثائق', s2b: 'إرشادات الجواز والصورة', s2c: 'صيغ الملفات المقبولة',
    s3h: 'نصائح السفر', s3p: 'توصيات ودّية حول أين تقيم وإلى أين تذهب.',
    s3a: 'توصيات الفنادق', s3b: 'أفكار للوجهات', s3c: 'نصائح لإقامة مريحة',
    btn_start: 'ابدأ', btn_checklist: 'عرض القائمة', btn_help: 'احصل على مساعدة', btn_explore: 'استكشف',
    b1h: 'عملية بسيطة', b1p: '٤ خطوات واضحة', b2h: 'نصائح السفر', b2p: 'فنادق ووجهات',
    b3h: 'متاح للجميع', b3p: 'يدعم لوحة المفاتيح وقارئات الشاشة', b4h: 'متاح دائماً', b4p: 'افتحه في أي وقت',
    d_kicker: 'الوجهات', d_h: 'اختر وجهتك', d_p: 'اختر وجهة لتبدأ طلبك.',
    c_fr: 'فرنسا', c_fr_c: 'باريس', c_es: 'إسبانيا', c_es_c: 'برشلونة', c_it: 'إيطاليا', c_it_c: 'روما',
    c_de: 'ألمانيا', c_de_c: 'برلين', c_ca: 'كندا', c_ca_c: 'مونتريال', c_uk: 'المملكة المتحدة', c_uk_c: 'لندن',
    c_us: 'الولايات المتحدة', c_us_c: 'نيويورك', c_tr: 'تركيا', c_tr_c: 'إسطنبول',
    ck_kicker: 'قائمة الوثائق', ck_h: 'ما تحتاجه للتقديم',
    ck_p: 'جهّز هذه الأشياء قبل البدء ليستغرق طلبك دقائق قليلة فقط.',
    ck1h: 'جواز سفر ساري', ck1p: 'تأكد من صلاحيته طوال رحلتك ودوّن رقم الجواز.',
    ck2h: 'تواريخ السفر والوجهة', ck2p: 'تاريخا الوصول والمغادرة المقصودان والبلد الذي ستزوره.',
    ck3h: 'الوثائق الداعمة', ck3p: 'نسخة الجواز (إلزامية)، صورة شخصية، حجز السفر أو برنامج الرحلة، وإثبات الإقامة أو الأموال. بصيغة PDF أو JPG أو PNG.',
    ck4h: 'عنوان بريد إلكتروني', ck4p: 'بريد يمكنك الوصول إليه لتلقي تحديثات الطلب.',
    ck_note: 'تختلف المتطلبات حسب الوجهة ونوع التأشيرة. راجع موقع السفارة أو القنصلية المعنية قبل التقديم.',
    ck_close: 'إغلاق',
    f_h: 'جاهز لرحلتك القادمة؟', f_p: 'ابدأ طلبك الآن وراجع كل التفاصيل قبل الإنهاء.', f_help: 'تحتاج مساعدة؟',
    ft_about: 'رحلتك أبسط. طريقة أوضح لتحضير طلب التأشيرة.', ft_links: 'روابط سريعة', ft_contact: 'تواصل معنا',
    ft_hours: 'الدعم · متاح دائماً'
  };

  const nodes = [...document.querySelectorAll('#welcomePage [data-i18n], #lpChecklist [data-i18n]')];
  const en = new Map(nodes.map(n => [n, n.textContent]));
  const label = document.getElementById('lpLangLabel');

  function apply() {
    const isAr = root.lang === 'ar';
    nodes.forEach(n => {
      const k = n.getAttribute('data-i18n');
      n.textContent = isAr && ar[k] ? ar[k] : en.get(n);
    });
    if (label) label.textContent = isAr ? 'العربية' : 'English';
  }

  // Reuse the portal's own language toggle so both screens always stay in sync.
  document.getElementById('lpLang').addEventListener('click', () => {
    document.getElementById('languageToggle').click();
  });
  new MutationObserver(apply).observe(root, { attributes: true, attributeFilter: ['lang'] });
  apply();
})();
