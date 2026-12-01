// Storefront presentation for existing shop entry pages.
(function(){if(!document.getElementById('catEntry')||!document.getElementById('grid'))return;var D={"h": {"ar": "<header class=\"site-header commerce-header\">\n<div class=\"wrap bar\">\n<a class=\"logo\" href=\"index.html\"><img src=\"logo.svg\" width=\"54\" height=\"53\" alt=\"شعار صيدلية البيداء الطبية\"><span class=\"logo-text\"><strong>صيدلية البيداء الطبية</strong><small>مؤسسة البيداء الطبية</small></span></a>\n<form class=\"header-search\" id=\"headerSearch\" role=\"search\" data-target=\"products.html\"><label class=\"sr-only\" for=\"headerQ\">ابحث في المتجر</label><input type=\"search\" id=\"headerQ\" maxlength=\"60\" autocomplete=\"off\" placeholder=\"ابحث باسم المنتج أو القسم…\"><button type=\"submit\" aria-label=\"بحث\"><svg class=\"ic\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 24 24\"><use href=\"#i-eye\"/></svg></button></form><div class=\"tools-row\">\n<button class=\"icon-btn\" id=\"themeBtn\" type=\"button\" aria-pressed=\"false\" aria-label=\"الوضع الداكن\"><svg class=\"ic\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 24 24\"><use href=\"#i-moon\"/></svg></button>\n<button class=\"icon-btn cart-btn\" id=\"cartBtn\" type=\"button\" aria-haspopup=\"dialog\" aria-label=\"قائمة الطلب 0\"><svg class=\"ic\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 24 24\"><use href=\"#i-cart\"/></svg><span class=\"count\" id=\"cartCount\" aria-hidden=\"true\">0</span></button>\n<button class=\"menu-btn\" id=\"menuBtn\" type=\"button\" aria-expanded=\"false\" aria-controls=\"nav\" aria-label=\"القائمة\"><svg class=\"ic\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 24 24\"><use href=\"#i-menu\"/></svg></button>\n</div>\n<nav id=\"nav\" class=\"nav\" aria-label=\"التنقل الرئيسي\">\n<ul><li><a href=\"index.html\">الرئيسية</a></li><li><a href=\"products.html\" aria-current=\"page\">المنتجات</a></li><li><a href=\"offers.html\">العروض</a></li><li><a href=\"finder.html\">اسأل الصيدلي</a></li><li><a href=\"services.html\">الخدمات</a></li><li><a href=\"branches.html\">الفروع</a></li><li><a href=\"contact.html\">تواصل معنا</a></li></ul>\n<a class=\"lang\" href=\"en-products.html\" hreflang=\"en\" lang=\"en\">English</a>\n</nav>\n</div>\n<div class=\"department-nav\"><div class=\"wrap\"><a class=\"all-depts\" href=\"products.html\"><svg class=\"ic\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 24 24\"><use href=\"#i-menu\"/></svg> كل الأقسام</a><a href=\"products.html#cat=cold-allergy\">البرد والكحة والحساسية</a><a href=\"products.html#cat=analgesics\">مسكنات الألم وخافضات الحرارة</a><a href=\"products.html#cat=skin\">العناية بالبشرة</a><a href=\"products.html#cat=gi-care\">راحة الجهاز الهضمي</a><a href=\"products.html#cat=eye\">العيون</a><a href=\"products.html#cat=kids\">صحة الأطفال</a><a href=\"products.html#cat=mens-health\">صحة الرجل</a><a href=\"products.html#cat=intimate\">العناية الشخصية الحميمة</a><a href=\"products.html#cat=topical-pain\">مسكنات الألم الموضعية</a><a href=\"products.html#cat=smoking\">الإقلاع عن التدخين</a></div></div></header>", "en": "<header class=\"site-header commerce-header\">\n<div class=\"wrap bar\">\n<a class=\"logo\" href=\"en.html\"><img src=\"logo.svg\" width=\"54\" height=\"53\" alt=\"شعار صيدلية البيداء الطبية\"><span class=\"logo-text\"><strong>Al-Baidaa Medical Pharmacy</strong><small>Albaida Medical Est.</small></span></a>\n<form class=\"header-search\" id=\"headerSearch\" role=\"search\" data-target=\"en-products.html\"><label class=\"sr-only\" for=\"headerQ\">Search the shop</label><input type=\"search\" id=\"headerQ\" maxlength=\"60\" autocomplete=\"off\" placeholder=\"Search a product or section…\"><button type=\"submit\" aria-label=\"Search\"><svg class=\"ic\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 24 24\"><use href=\"#i-eye\"/></svg></button></form><div class=\"tools-row\">\n<button class=\"icon-btn\" id=\"themeBtn\" type=\"button\" aria-pressed=\"false\" aria-label=\"Dark mode\"><svg class=\"ic\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 24 24\"><use href=\"#i-moon\"/></svg></button>\n<button class=\"icon-btn cart-btn\" id=\"cartBtn\" type=\"button\" aria-haspopup=\"dialog\" aria-label=\"Request list 0\"><svg class=\"ic\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 24 24\"><use href=\"#i-cart\"/></svg><span class=\"count\" id=\"cartCount\" aria-hidden=\"true\">0</span></button>\n<button class=\"menu-btn\" id=\"menuBtn\" type=\"button\" aria-expanded=\"false\" aria-controls=\"nav\" aria-label=\"Menu\"><svg class=\"ic\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 24 24\"><use href=\"#i-menu\"/></svg></button>\n</div>\n<nav id=\"nav\" class=\"nav\" aria-label=\"Main navigation\">\n<ul><li><a href=\"en.html\">Home</a></li><li><a href=\"en-products.html\" aria-current=\"page\">Products</a></li><li><a href=\"en-offers.html\">Offers</a></li><li><a href=\"en-finder.html\">Pharmacist guide</a></li><li><a href=\"en-services.html\">Services</a></li><li><a href=\"en-branches.html\">Branches</a></li><li><a href=\"en-contact.html\">Contact</a></li></ul>\n<a class=\"lang\" href=\"products.html\" hreflang=\"ar\" lang=\"ar\">العربية</a>\n</nav>\n</div>\n<div class=\"department-nav\"><div class=\"wrap\"><a class=\"all-depts\" href=\"en-products.html\"><svg class=\"ic\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 24 24\"><use href=\"#i-menu\"/></svg> All sections</a><a href=\"en-products.html#cat=cold-allergy\">Cough, cold & allergy</a><a href=\"en-products.html#cat=analgesics\">Pain & fever relief</a><a href=\"en-products.html#cat=skin\">Skin care</a><a href=\"en-products.html#cat=gi-care\">Digestive care</a><a href=\"en-products.html#cat=eye\">Eye care</a><a href=\"en-products.html#cat=kids\">Kids' health</a><a href=\"en-products.html#cat=mens-health\">Men's health</a><a href=\"en-products.html#cat=intimate\">Intimate care</a><a href=\"en-products.html#cat=topical-pain\">Topical pain relief</a><a href=\"en-products.html#cat=smoking\">Stop smoking</a></div></div></header>"}, "f": {"ar": "<footer class=\"site-footer\">\n<div class=\"wrap foot-grid\">\n<div><div class=\"logo foot-logo\"><img src=\"logo.svg\" width=\"56\" height=\"55\" alt=\"شعار صيدلية البيداء الطبية\"><strong>صيدلية البيداء الطبية</strong></div>\n<p>نخدمكم عبر ثلاثة فروع في بريدة: السادة والحزم والسلمان.</p>\n<p class=\"small\">واتساب للطلب والاستفسار: <a href=\"https://wa.me/966559222161\" target=\"_blank\" rel=\"noopener noreferrer\" dir=\"ltr\">055 922 2161</a></p>\n<p class=\"small social\"><a href=\"https://linktr.ee/albaydaa\" target=\"_blank\" rel=\"noopener noreferrer\">Linktree</a> · <a href=\"https://www.instagram.com/albaidaapharmacy/\" target=\"_blank\" rel=\"noopener noreferrer\">Instagram</a> · <a href=\"https://www.tiktok.com/@albaidaapharmacy\" target=\"_blank\" rel=\"noopener noreferrer\">TikTok</a> · <span dir=\"ltr\" style=\"white-space:nowrap\">Snapchat @albaidaa-ph</span></p></div>\n<div><h2>تسوق</h2><ul><li><a href=\"products.html\">المنتجات</a></li><li><a href=\"offers.html\">العروض</a></li><li><a href=\"finder.html\">اسأل الصيدلي</a></li></ul></div>\n<div><h2>المؤسسة</h2><ul><li><a href=\"about.html\">من نحن</a></li><li><a href=\"services.html\">الخدمات</a></li><li><a href=\"branches.html\">الفروع</a></li><li><a href=\"contact.html\">تواصل معنا</a></li></ul></div>\n<div><h2>صحة ومعلومات</h2><ul><li><a href=\"tools.html\">أدوات صحية</a></li><li><a href=\"faq.html\">الأسئلة الشائعة</a></li><li><a href=\"privacy.html\">الخصوصية</a></li></ul></div>\n</div>\n<div class=\"wrap trust\"><p><strong>بيانات المؤسسة الرسمية</strong>: السجل التجاري: <em>يقدمه العميل</em> · الرقم الضريبي: <em>يقدمه العميل</em> · ترخيص المنشأة: <em>يقدمه العميل</em></p></div>\n<div class=\"wrap legal\"><p>تنبيه: المعلومات في هذا الموقع للتوعية العامة ولا تغني عن استشارة الصيدلي أو الطبيب. في الحالات الطارئة اتصل بالإسعاف 997.</p>\n<p>© <span id=\"year\">2026</span> مؤسسة البيداء الطبية. جميع الحقوق محفوظة.</p></div>\n</footer>", "en": "<footer class=\"site-footer\">\n<div class=\"wrap foot-grid\">\n<div><div class=\"logo foot-logo\"><img src=\"logo.svg\" width=\"56\" height=\"55\" alt=\"شعار صيدلية البيداء الطبية\"><strong>Al-Baidaa Medical Pharmacy</strong></div>\n<p>Serving you through three branches in Buraydah: Al-Sadah, Al-Hazm and Al-Salman.</p>\n<p class=\"small\">WhatsApp for orders and inquiries: <a href=\"https://wa.me/966559222161\" target=\"_blank\" rel=\"noopener noreferrer\" dir=\"ltr\">055 922 2161</a></p>\n<p class=\"small social\"><a href=\"https://linktr.ee/albaydaa\" target=\"_blank\" rel=\"noopener noreferrer\">Linktree</a> · <a href=\"https://www.instagram.com/albaidaapharmacy/\" target=\"_blank\" rel=\"noopener noreferrer\">Instagram</a> · <a href=\"https://www.tiktok.com/@albaidaapharmacy\" target=\"_blank\" rel=\"noopener noreferrer\">TikTok</a> · <span dir=\"ltr\" style=\"white-space:nowrap\">Snapchat @albaidaa-ph</span></p></div>\n<div><h2>Shop</h2><ul><li><a href=\"en-products.html\">Products</a></li><li><a href=\"en-offers.html\">Offers</a></li><li><a href=\"en-finder.html\">Pharmacist guide</a></li></ul></div>\n<div><h2>Company</h2><ul><li><a href=\"en-about.html\">About us</a></li><li><a href=\"en-services.html\">Services</a></li><li><a href=\"en-branches.html\">Branches</a></li><li><a href=\"en-contact.html\">Contact</a></li></ul></div>\n<div><h2>Health & info</h2><ul><li><a href=\"en-tools.html\">Health tools</a></li><li><a href=\"en-faq.html\">FAQ</a></li><li><a href=\"en-privacy.html\">Privacy</a></li></ul></div>\n</div>\n<div class=\"wrap trust\"><p><strong>Official details</strong>: Commercial registration: <em>to be provided by client</em> · VAT number: <em>to be provided by client</em> · Facility licence: <em>to be provided by client</em></p></div>\n<div class=\"wrap legal\"><p>Notice: information on this site is for general awareness and does not replace advice from a pharmacist or doctor. In an emergency call 997 (Saudi Red Crescent).</p>\n<p>© <span id=\"year\">2026</span> Albaida Medical Est.. All rights reserved.</p></div>\n</footer>"}, "b": {"ar": {"1": "فرع السادة", "2": "فرع الحزم", "3": "فرع السلمان"}, "en": {"1": "Al-Sadah Branch", "2": "Al-Hazm Branch", "3": "Al-Salman Branch"}}, "n": {"ar": "بيانات الفروع والمواعيد ورسوم التوصيل من المؤسسة. العروض والبيانات الرسمية الأخرى تُضاف بعد اعتمادها من المؤسسة.", "en": "Branch details, hours and delivery fees come from the organisation. Offers, bundles and other details are sample and will be replaced with the organisation's data."}};var g=document.documentElement.lang==='en'?'en':'ar';var l=document.createElement('link');l.rel='stylesheet';l.href='storefront.css?v=24';document.body.appendChild(l);var h=document.querySelector('.site-header');if(h)h.outerHTML=D.h[g];var f=document.querySelector('.site-footer');if(f)f.outerHTML=D.f[g];var bn=document.querySelector('.demo-banner');if(bn)bn.innerHTML='<strong>'+(g==='en'?'Demo version':'نسخة تجريبية')+'</strong> · '+D.n[g];document.querySelectorAll('select option').forEach(function(o){if(D.b[g][o.value]&&/sample|نموذجي/.test(o.textContent))o.textContent=D.b[g][o.value];});var OLD=['صيدليات البيداء','Albaida Pharmacies'],NEW=["صيدلية البيداء الطبية","Al-Baidaa Medical Pharmacy"];function fix(t){return t.split(OLD[0]).join(NEW[0]).split(OLD[1]).join(NEW[1]);}document.title=fix(document.title);var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n,a=[];while(n=w.nextNode())a.push(n);a.forEach(function(n){if(n.nodeValue.indexOf(OLD[0])>-1||n.nodeValue.indexOf(OLD[1])>-1)n.nodeValue=fix(n.nodeValue);});var mp=document.getElementById('maxp');if(mp&&!document.getElementById('minp')){var ml=mp.closest('label'),nm=document.createElement('label');nm.className='field listonly';nm.innerHTML='<span class="sr-only">'+(g==='en'?'Min price':'أدنى سعر')+'</span><select id="minp"><option value="0">'+(g==='en'?'Any minimum':'من أي سعر')+'</option><option value="25">'+(g==='en'?'From 25 SAR':'من 25 ر.س')+'</option><option value="50">'+(g==='en'?'From 50 SAR':'من 50 ر.س')+'</option><option value="100">'+(g==='en'?'From 100 SAR':'من 100 ر.س')+'</option></select>';ml.parentNode.insertBefore(nm,ml);if(!mp.querySelector('option[value="10"]')){var o=document.createElement('option');o.value='10';o.textContent=g==='en'?'Up to 10 SAR':'حتى 10 ر.س';mp.insertBefore(o,mp.options[1]);}}var cb=document.getElementById('cartBranch');if(cb&&!document.getElementById('cartName')){var lb=cb.closest('label'),nl=document.createElement('label');nl.className='field';nl.innerHTML='<span>'+(g==='en'?'Name (optional)':'الاسم (اختياري)')+'</span><input id="cartName" type="text" maxlength="60" autocomplete="name">';if(lb)lb.parentNode.insertBefore(nl,lb);}var nt=document.querySelector('#drawer .notice');if(nt)nt.textContent=g==='en'?'This is not a purchase or payment, and opening WhatsApp does not confirm an order. The branch confirms the final price and availability. Do not include medical data.':'هذه ليست عملية شراء ولا دفع، وفتح واتساب لا يعني تأكيد الطلب. السعر والتوفر النهائيان يؤكدهما الفرع. لا تكتب بيانات طبية.';document.querySelectorAll('#drawer legend,#drawer .recv-card small').forEach(function(e){e.textContent=e.textContent.replace(/ ?\((نموذجي|sample)\)/i,'').replace(/ ?\((نموذجي|Sample)\)/,'');});})();
(function () {
  'use strict';
  // Set the real WhatsApp number (digits, with country code) when the client supplies it. Empty in the demo: nothing is ever sent.
  var WA_NUMBER = '966559222161';
  var isAr = document.documentElement.lang === 'ar';
  var T = isAr ? {
    noNum: 'وضع تجريبي: رقم واتساب غير مُعدّ. تم نسخ الرسالة.', copied: 'تم نسخ القائمة', hello: 'مرحبًا، أود طلب المنتجات التالية:',
    qty: 'الكمية', branch: 'الفرع', recv: 'الاستلام', pickup: 'استلام من الفرع', delivery: 'طلب توصيل', results: function (n) { return n + ' منتج'; }, showing: function (k, n) { return 'عرض ' + k + ' من ' + n + ' منتج'; }, more: 'عرض المزيد',
    remove: 'إزالة', added: 'تمت الإضافة إلى القائمة', cleared: 'تم المسح', sar: 'ر.س', inc: 'زيادة', dec: 'إنقاص',
    bmi: ['نقص في الوزن', 'وزن ضمن النطاق المعتاد', 'زيادة في الوزن', 'سمنة'], bmiN: 'مؤشر تقريبي للمعلومات فقط. اسأل الصيدلي أو الطبيب.',
    water: 'تقدير تقريبي', bad: 'أدخل قيمًا صحيحة', due: 'التاريخ التقريبي', dueN: 'تقدير فقط. راجع طبيبك.', ask: 'مرحبًا، أود سؤال الصيدلي عن: ',
    t1: 'اقتراح: ', save: 'حفظ', unsave: 'إزالة الحفظ', dark: 'الوضع الداكن', light: 'الوضع الفاتح',
    pause: 'إيقاف التبديل التلقائي', resume: 'تشغيل التبديل التلقائي',
    sm: 'سعر القائمة', est: 'الإجمالي التقديري', cname: 'الاسم', final: 'ملاحظة: السعر والتوفر النهائيان يؤكدهما الفرع. هذا طلب للمراجعة وليس طلبًا مؤكدًا.'
  } : {
    noNum: 'Demo mode: WhatsApp number not set. Message copied instead.', copied: 'List copied', hello: 'Hello, I would like to request these products:',
    qty: 'Qty', branch: 'Branch', recv: 'Receiving', pickup: 'Pick up at branch', delivery: 'Delivery request', results: function (n) { return n + (n === 1 ? ' product' : ' products'); }, showing: function (k, n) { return 'Showing ' + k + ' of ' + n + ' products'; }, more: 'Show more',
    remove: 'Remove', added: 'Added to your list', cleared: 'Cleared', sar: 'SAR', inc: 'Increase', dec: 'Decrease',
    bmi: ['Below the usual range', 'Within the usual range', 'Above the usual range', 'Well above the usual range'], bmiN: 'Rough guide for information only. Ask the pharmacist or doctor.',
    water: 'Rough estimate', bad: 'Please enter valid values', due: 'Approximate date', dueN: 'Estimate only. Check with your doctor.', ask: 'Hello, I would like to ask the pharmacist about: ',
    t1: 'Suggestion: ', save: 'Save', unsave: 'Remove from saved', dark: 'Dark mode', light: 'Light mode',
    pause: 'Pause auto-rotation', resume: 'Resume auto-rotation',
    sm: 'list price', est: 'Estimated total', cname: 'Name', final: 'Note: final price and availability are confirmed by the branch. This is a request for review, not a confirmed order.'
  };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  function money(v) { return (Math.round((+v || 0) * 100) / 100).toFixed(2); }
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function lsGet(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function norm(s) { return String(s).toLowerCase().replace(/[\u064B-\u065F\u0670]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه'); }

  var y = $('#year'); if (y) y.textContent = new Date().getFullYear();
  var toastEl = $('#toast'), toastT;
  function toast(msg) { if (!toastEl) return; toastEl.textContent = msg; toastEl.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove('show'); }, 3200); }

  // theme
  var tb = $('#themeBtn');
  function setTheme(d) {
    if (d) document.documentElement.setAttribute('data-theme', 'dark'); else document.documentElement.removeAttribute('data-theme');
    if (tb) { tb.setAttribute('aria-pressed', d ? 'true' : 'false'); }
    paintMeta(d);
    try { localStorage.setItem('albaida_theme', d ? 'dark' : 'light'); } catch (e) {}
  }
  var mcol = document.querySelector('meta[name="theme-color"]');
  function paintMeta(d) { if (mcol) mcol.setAttribute('content', d ? '#10141f' : '#14b8a6'); }
  paintMeta(document.documentElement.getAttribute('data-theme') === 'dark');
  if (tb) {
    tb.setAttribute('aria-pressed', document.documentElement.getAttribute('data-theme') === 'dark' ? 'true' : 'false');
    tb.addEventListener('click', function () { setTheme(document.documentElement.getAttribute('data-theme') !== 'dark'); });
  }

  // mobile menu
  var mb = $('#menuBtn'), nav = $('#nav');
  function setMenu(o) { if (!mb || !nav) return; nav.classList.toggle('open', o); mb.setAttribute('aria-expanded', o ? 'true' : 'false'); }
  if (mb && nav) {
    mb.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a') && nav.classList.contains('open')) setMenu(false); });
    if (window.matchMedia) { var dm = matchMedia('(min-width: 1000px)'); var onDm = function (e) { if (e.matches) setMenu(false); }; if (dm.addEventListener) dm.addEventListener('change', onDm); else if (dm.addListener) dm.addListener(onDm); }
    document.addEventListener('click', function (e) {
      if (!nav.classList.contains('open')) return;
      if (nav.contains(e.target) || mb.contains(e.target)) return;
      setMenu(false);
    });
  }

  // Riyadh open/closed
  function riyadhHour() {
    try {
      var p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Riyadh', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date());
      var h = 0, m = 0; p.forEach(function (x) { if (x.type === 'hour') h = +x.value % 24; if (x.type === 'minute') m = +x.value; });
      return h + m / 60;
    } catch (e) { return null; }
  }
  var rh = riyadhHour();
  $$('.open-status').forEach(function (el) {
    if (rh === null) return;
    var f0 = +el.dataset.openFrom, t0 = +el.dataset.openTo; var on = t0 > f0 ? (rh >= f0 && rh < t0) : (rh >= f0 || rh < t0);
    el.textContent = on ? el.dataset.openLabel : el.dataset.closedLabel; el.classList.add(on ? 'on' : 'off'); el.dataset.on = on ? '1' : '0';
  });
  var oo = $('#onlyOpen');
  if (oo) oo.addEventListener('click', function () {
    var p = oo.getAttribute('aria-pressed') !== 'true'; oo.setAttribute('aria-pressed', p ? 'true' : 'false');
    $$('#branchGrid .branch').forEach(function (b) { var s = $('.open-status', b); b.hidden = p && s && s.dataset.on !== '1'; });
  });

  // WhatsApp helper
  function openWa(text) {
    if (!WA_NUMBER) {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).catch(function () {});
      toast(T.noNum); return;
    }
    if (document.querySelector('.demo-banner')) text = (isAr ? '[نسخة تجريبية] ' : '[Demo] ') + text;
    window.open('https://wa.me/' + encodeURIComponent(WA_NUMBER) + '?text=' + encodeURIComponent(text), '_blank', 'noopener,noreferrer');
  }
  $$('[data-wa]').forEach(function (b) { b.addEventListener('click', function () { openWa(b.dataset.waText || ''); }); });

  // contact form
  var cf = $('#contactForm');
  if (cf) cf.addEventListener('submit', function (e) {
    e.preventDefault();
    var n = $('#cName'), m = $('#cMsg'), ok = true;
    [[n, $('#eName')], [m, $('#eMsg')]].forEach(function (p) { var bad = !p[0].value.trim(); p[1].hidden = !bad; p[0].setAttribute('aria-invalid', bad ? 'true' : 'false'); if (bad) ok = false; });
    if (!ok) { (n.value.trim() ? m : n).focus(); return; }
    var b = $('#cBranch');
    openWa(n.value.trim() + ' (' + T.branch + ': ' + b.options[b.selectedIndex].text + ')\n' + m.value.trim());
  });

  var headerSearch = $('#headerSearch');
  if (headerSearch) headerSearch.addEventListener('submit', function(e) {
    e.preventDefault(); var term = $('#headerQ').value.trim().slice(0,60);
    location.href = headerSearch.dataset.target + (term ? '#q=' + encodeURIComponent(term) : '');
  });

  $$('.department-nav a').forEach(function(a){a.addEventListener('click',function(e){var u=new URL(a.href);if(u.pathname===location.pathname && u.hash.indexOf('#cat=')===0){e.preventDefault();var c=document.querySelector('[data-goto=\"'+u.hash.slice(5)+'\"]');if(c)c.click();}});});

  // home search
  var hs = $('#homeSearch');
  if (hs) hs.addEventListener('submit', function (e) {
    e.preventDefault(); var v = $('#hq').value.trim().slice(0, 60);
    location.href = hs.dataset.target + (v ? '#q=' + encodeURIComponent(v) : '');
  });

  // ---- cart
  var KEY = 'albaida_demo_cart_v2', FKEY = 'albaida_demo_saved_v2', RKEY = 'albaida_demo_recent_v2';
  function cleanCart(o) {
    var out = {}; if (!o || typeof o !== 'object') return out;
    Object.keys(o).forEach(function (id) {
      var v = o[id]; if (!/^P\d{3,4}$/.test(id) || !v) return;
      var q = parseInt(v.q, 10); if (!(q >= 1 && q <= 99)) return;
      out[id] = { q: q, ar: String(v.ar || '').slice(0, 80), en: String(v.en || '').slice(0, 80) };
      var p = parseFloat(v.p); if (isFinite(p) && p >= 0 && p < 100000) out[id].p = p;
      if (/^[a-z-]{2,20}$/.test(v.ic || '')) out[id].ic = v.ic;
    });
    return out;
  }
  var cart = cleanCart(lsGet(KEY, {}));
  var drawer = $('#drawer'), cl = $('#cartList'), ce = $('#cartEmpty'), lastFocus = null;
  function save() { lsSet(KEY, cart); renderCart(); }
  function renderCart() {
    var ids = Object.keys(cart), n = 0, sum = 0, priced = 0;
    ids.forEach(function (i) { n += cart[i].q; if (typeof cart[i].p === 'number') { sum += cart[i].p * cart[i].q; priced++; } });
    var cc = $('#cartCount'); if (cc) cc.textContent = n;
    var cbn = $('#cartBtn'); if (cbn) cbn.setAttribute('aria-label', (isAr ? 'قائمة الطلب ' : 'Request list ') + n);
    var pill = $('#cartPill'); if (pill) { pill.textContent = n; pill.hidden = n === 0; }
    if (!cl) return;
    cl.textContent = ''; if (ce) ce.hidden = ids.length > 0;
    ids.forEach(function (id) {
      var it = cart[id], name = isAr ? it.ar : it.en;
      var li = document.createElement('li');
      var tile = document.createElement('span'); tile.className = 'ci'; tile.setAttribute('aria-hidden', 'true');
      if (it.ic) {
        var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'ic');
        var use = document.createElementNS('http://www.w3.org/2000/svg', 'use'); use.setAttribute('href', '#i-' + it.ic);
        svg.appendChild(use); tile.appendChild(svg);
      }
      var info = document.createElement('span'); info.className = 'cinfo';
      var nm = document.createElement('strong'); nm.textContent = name; info.appendChild(nm);
      if (typeof it.p === 'number') { var up = document.createElement('small'); up.className = 'muted'; up.textContent = money(it.p) + ' ' + T.sar + ' (' + T.sm + ')'; info.appendChild(up); }
      var side = document.createElement('span'); side.className = 'cside';
      if (typeof it.p === 'number') { var lt = document.createElement('strong'); lt.className = 'line-total'; lt.textContent = money(it.p * it.q) + ' ' + T.sar; side.appendChild(lt); }
      var qd = document.createElement('span'); qd.className = 'qty';
      function b(txt, lab, fn) { var x = document.createElement('button'); x.type = 'button'; x.textContent = txt; x.setAttribute('aria-label', lab + ' ' + name); x.addEventListener('click', fn); return x; }
      var num = document.createElement('strong'); num.textContent = it.q;
      qd.appendChild(b('−', T.dec, function () { if (cart[id].q <= 1) delete cart[id]; else cart[id].q--; save(); }));
      qd.appendChild(num);
      qd.appendChild(b('+', T.inc, function () { if (cart[id].q < 99) cart[id].q++; save(); }));
      qd.appendChild(b('×', T.remove, function () { delete cart[id]; save(); }));
      side.appendChild(qd);
      li.appendChild(tile); li.appendChild(info); li.appendChild(side); cl.appendChild(li);
    });
    ['sendWa', 'copyList', 'printList', 'clearCart'].forEach(function (bid) { var bb = $('#' + bid); if (bb) bb.disabled = ids.length === 0; });
    var ct = $('#cartTotal'); if (ct) ct.hidden = !(ids.length && priced === ids.length);
    var cs = $('#cartSum'); if (cs) cs.textContent = money(sum);
  }
  function addItem(id, ar, en, price, icn) {
    if (!/^P\d{3,4}$/.test(id)) return;
    if (cart[id]) { if (cart[id].q < 99) cart[id].q++; }
    else {
      var it = { q: 1, ar: ar.slice(0, 80), en: en.slice(0, 80) };
      var p = parseFloat(price); if (isFinite(p) && p >= 0 && p < 100000) it.p = p;
      if (/^[a-z-]{2,20}$/.test(icn || '')) it.ic = icn;
      cart[id] = it;
    }
    save(); toast(T.added);
  }
  function setPageInert(on) {
    ['header.site-header', 'main', 'footer.site-footer', '.demo-banner', 'a.skip'].forEach(function (s) {
      var el = document.querySelector(s); if (!el) return;
      if (on) el.setAttribute('inert', ''); else el.removeAttribute('inert');
    });
  }
  function openDrawer(el) { lastFocus = document.activeElement; el.hidden = false; document.body.style.overflow = 'hidden'; setPageInert(true); var f = $('button', el); if (f) f.focus(); }
  function closeDrawer(el) { el.hidden = true; document.body.style.overflow = ''; setPageInert(false); if (lastFocus && lastFocus.focus) lastFocus.focus(); }
  var cb = $('#cartBtn');
  if (cb && drawer) {
    cb.addEventListener('click', function () { openDrawer(drawer); });
    $('#closeCart').addEventListener('click', function () { closeDrawer(drawer); });
    drawer.addEventListener('click', function (e) { if (e.target === drawer) closeDrawer(drawer); });
    function listText() {
      var ids = Object.keys(cart), sum = 0, priced = 0, lines = [T.hello];
      var nm = $('#cartName'), nv = nm ? nm.value.trim().slice(0, 60) : '';
      var br = $('#cartBranch'), rv = $('input[name=recv]:checked');
      if (nv) lines.push(T.cname + ': ' + nv);
      lines.push(T.branch + ': ' + br.options[br.selectedIndex].text);
      lines.push(T.recv + ': ' + (rv && rv.value === 'delivery' ? T.delivery : T.pickup));
      lines.push('');
      ids.forEach(function (id, i) {
        var it = cart[id], ln = (i + 1) + '. ' + (isAr ? it.ar : it.en) + ' - ' + T.qty + ': ' + it.q;
        if (typeof it.p === 'number') { sum += it.p * it.q; priced++; ln += ' - ' + money(it.p) + ' ' + T.sar + ' x ' + it.q + ' = ' + money(it.p * it.q) + ' ' + T.sar; }
        lines.push(ln);
      });
      lines.push('');
      if (ids.length && priced === ids.length) lines.push(T.est + ': ' + money(sum) + ' ' + T.sar);
      lines.push(T.final);
      return lines.join('\n');
    }
    $('#sendWa').addEventListener('click', function () { if (Object.keys(cart).length) openWa(listText()); });
    $('#copyList').addEventListener('click', function () {
      if (!Object.keys(cart).length) return;
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(listText()).then(function () { toast(T.copied); }, function () {}); else toast(T.copied);
    });
    $('#printList').addEventListener('click', function () {
      document.body.classList.add('cart-open');
      var done = function () { document.body.classList.remove('cart-open'); window.removeEventListener('afterprint', done); };
      window.addEventListener('afterprint', done); setTimeout(done, 60000);
      setTimeout(function () { window.print(); }, 50);
    });
    $('#clearCart').addEventListener('click', function () { cart = {}; save(); toast(T.cleared); });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    [drawer, $('#pmodal')].forEach(function (d) { if (d && !d.hidden) closeDrawer(d); });
    if (nav && nav.classList.contains('open')) { nav.classList.remove('open'); if (mb) { mb.setAttribute('aria-expanded', 'false'); mb.focus(); } }
  });

  // ---- wishlist
  var saved = lsGet(FKEY, []); if (!Array.isArray(saved)) saved = []; saved = saved.filter(function (x) { return /^P\d{3,4}$/.test(x); });
  function paintFav(c) {
    var on = saved.indexOf(c.dataset.id) > -1, f = $('[data-fav]', c);
    if (f) { f.setAttribute('aria-pressed', on ? 'true' : 'false'); f.classList.toggle('on', on); }
  }
  var cards = $$('.product');
  cards.forEach(function (c) {
    paintFav(c);
    var f = $('[data-fav]', c); if (f) f.addEventListener('click', function () {
      var i = saved.indexOf(c.dataset.id); if (i > -1) saved.splice(i, 1); else saved.push(c.dataset.id);
      lsSet(FKEY, saved); cards.forEach(function (x) { if (x.dataset.id === c.dataset.id) paintFav(x); }); if (typeof applyFilters === 'function') applyFilters();
    });
    var a = $('[data-add]', c); if (a) a.addEventListener('click', function () { addItem(c.dataset.id, c.dataset.tar, c.dataset.ten, c.dataset.price, c.dataset.icon); });
    var v = $('[data-view]', c); if (v) v.addEventListener('click', function () { openProduct(c); });
  });

  // ---- recently viewed + modal
  var pm = $('#pmodal'), cur = null;
  var recent = lsGet(RKEY, []); if (!Array.isArray(recent)) recent = []; recent = recent.filter(function (x) { return /^P\d{3,4}$/.test(x); }).slice(0, 6);
  function renderRecent() {
    var w = $('#recentWrap'), l = $('#recent'); if (!w || !l) return;
    l.textContent = ''; var n = 0;
    recent.forEach(function (id) {
      var c = cards.filter(function (x) { return x.dataset.id === id; })[0]; if (!c) return; n++;
      var li = document.createElement('li'), b = document.createElement('button'); b.type = 'button'; b.textContent = isAr ? c.dataset.tar : c.dataset.ten;
      b.addEventListener('click', function () { openProduct(c); }); li.appendChild(b); l.appendChild(li);
    });
    w.hidden = n === 0;
  }
  function openProduct(c) {
    if (!pm) return; cur = c; var d = c.dataset, name = isAr ? d.tar : d.ten;
    $('#pmTitle').textContent = name; $('#pmCat').textContent = d.catlabel; $('#pmPrice').textContent = d.price;
    $('#pmOld').textContent = (+d.old > 0) ? d.old : ''; $('#pmOld').style.textDecoration = 'line-through';
    $('#pmDesc').textContent = isAr ? 'وصف نموذجي للمنتج في قسم ' + d.catlabel + '. سيُستبدل بالبيانات الحقيقية من العميل.' : 'Sample product description in ' + d.catlabel + '. To be replaced with real data from the client.';
    var im = $('#pmImg'); im.className = 'p-img cat-' + d.cat; im.setAttribute('aria-label', d.catlabel);
    im.textContent = ''; var src = $('.p-img > svg', c); if (src) im.appendChild(src.cloneNode(true));
    recent = [d.id].concat(recent.filter(function (x) { return x !== d.id; })).slice(0, 6); lsSet(RKEY, recent); renderRecent();
    openDrawer(pm);
  }
  function trapTab(e, el) {
    if (e.key !== 'Tab') return;
    var f = el.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])');
    var list = Array.prototype.filter.call(f, function (x) { return x.getClientRects().length > 0; });
    if (!list.length) return;
    var first = list[0], last = list[list.length - 1];
    if (e.shiftKey) { if (document.activeElement === first || !el.contains(document.activeElement)) { e.preventDefault(); last.focus(); } }
    else if (document.activeElement === last || !el.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
  }
  [drawer, pm].forEach(function (d) { if (d) d.addEventListener('keydown', function (e) { trapTab(e, d); }); });
  if (pm) {
    $('#pmClose').addEventListener('click', function () { closeDrawer(pm); });
    pm.addEventListener('click', function (e) { if (e.target === pm) closeDrawer(pm); });
    $('#pmAdd').addEventListener('click', function () { if (cur) addItem(cur.dataset.id, cur.dataset.tar, cur.dataset.ten, cur.dataset.price, cur.dataset.icon); });
    $('#pmAsk').addEventListener('click', function () { if (cur) openWa(T.ask + (isAr ? cur.dataset.tar : cur.dataset.ten)); });
  }
  renderCart(); renderRecent();


  // ---- home slider
  var sld = $('#slider');
  if (sld) {
    var slides = $$('.slide', sld), dots = $$('.dot', sld), idx = 0, timer = null, paused = false;
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    function show(i) {
      idx = (i + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.hidden = k !== idx; });
      dots.forEach(function (d, k) { d.setAttribute('aria-pressed', k === idx ? 'true' : 'false'); });
    }
    function start() { stop(); if (!paused && !reduce) timer = setInterval(function () { show(idx + 1); }, 6000); }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    $('#slPrev').addEventListener('click', function () { show(idx - 1); start(); });
    $('#slNext').addEventListener('click', function () { show(idx + 1); start(); });
    dots.forEach(function (d, k) { d.addEventListener('click', function () { show(k); start(); }); });
    // swipe / drag to flip (touch + mouse) and keyboard arrows
    var track = $('.slides', sld), swiped = false;
    if (track) {
      var px = 0, py = 0, pid = null;
      track.addEventListener('pointerdown', function (e) {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        pid = e.pointerId; px = e.clientX; py = e.clientY; stop();
      });
      track.addEventListener('pointerup', function (e) {
        if (pid === null || e.pointerId !== pid) return;
        pid = null;
        var dx = e.clientX - px, dy = e.clientY - py;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { swiped = true; show(dx < 0 ? idx + 1 : idx - 1); }
        start();
      });
      track.addEventListener('pointercancel', function () { pid = null; start(); });
      track.addEventListener('click', function (e) { if (swiped) { e.preventDefault(); e.stopPropagation(); swiped = false; } }, true);
    }
    sld.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
      e.preventDefault();
      var d = document.documentElement.dir === 'rtl' ? -1 : 1;
      show(e.key === 'ArrowLeft' ? idx - d : idx + d); start();
    });
    var sp = $('#slPause');
    sp.addEventListener('click', function () { paused = !paused; sp.setAttribute('aria-pressed', paused ? 'true' : 'false'); sp.setAttribute('aria-label', paused ? T.resume : T.pause); sp.textContent = paused ? '▶' : '⏸'; if (paused) stop(); else start(); });
    sld.addEventListener('focusin', stop); sld.addEventListener('mouseenter', stop);
    sld.addEventListener('focusout', start); sld.addEventListener('mouseleave', start);
    if (reduce) { paused = true; sp.setAttribute('aria-pressed', 'true'); sp.setAttribute('aria-label', T.resume); sp.textContent = '▶'; }
    start();
  }
  // ---- home tabs
  var tabs = $$('.tab');
  if (tabs.length) {
    function selTab(k, focus) {
      tabs.forEach(function (t, j) { var on = j === k; t.setAttribute('aria-selected', on ? 'true' : 'false'); t.tabIndex = on ? 0 : -1; $('#' + t.getAttribute('aria-controls')).hidden = !on; if (on && focus) t.focus(); });
    }
    tabs.forEach(function (t, k) {
      t.addEventListener('click', function () { selTab(k); });
      t.addEventListener('keydown', function (e) {
        var d = document.documentElement.dir === 'rtl' ? -1 : 1;
        if (e.key === 'ArrowRight') { e.preventDefault(); selTab((k + d + tabs.length) % tabs.length, true); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); selTab((k - d + tabs.length) % tabs.length, true); }
      });
    });
  }

  // ---- products filters
  var grid = $('#grid'), applyFilters;
  if (grid) {
    var q = $('#q'), sort = $('#sort'), maxp = $('#maxp'), minp = $('#minp'), oOff = $('#onlyOffers'), oSav = $('#onlySaved');
    var cat = 'all', need = 'all', list = cards.filter(function (c) { return grid.contains(c); });
    var NEEDS_OK = ['immunity', 'kids', 'hair', 'skin', 'diabetes', 'sports'];
    var CATS_OK = ['cold-allergy', 'analgesics', 'skin', 'gi-care', 'eye', 'kids', 'mens-health', 'intimate', 'topical-pain', 'smoking'];
    var LIMIT = 48, shownLimit = LIMIT;
    function setPressed(sel, key, val) { $$(sel).forEach(function (b) { b.setAttribute('aria-pressed', b.dataset[key] === val ? 'true' : 'false'); }); }
    applyFilters = function () {
      var term = norm(q.value.trim()), mx = +maxp.value, mn = minp ? +minp.value : 0;
      var offOn = !!(oOff && oOff.classList.contains('on')), savOn = !!(oSav && oSav.classList.contains('on'));
      var match = list.filter(function (c) {
        var d = c.dataset;
        return (cat === 'all' || d.cat === cat) && (need === 'all' || (' ' + (d.needs || '') + ' ').indexOf(' ' + need + ' ') > -1) &&
          (!term || norm(d.name).indexOf(term) > -1) && (!mx || +d.price <= mx) && (!mn || +d.price >= mn) && (!offOn || +d.off > 0) && (!savOn || saved.indexOf(d.id) > -1);
      });
      var s = sort.value;
      if (s === 'plh') match.sort(function (a, b) { return a.dataset.price - b.dataset.price; });
      else if (s === 'phl') match.sort(function (a, b) { return b.dataset.price - a.dataset.price; });
      else if (s === 'off') match.sort(function (a, b) { return b.dataset.off - a.dataset.off; });
      else if (s === 'az') match.sort(function (a, b) { return (isAr ? a.dataset.tar : a.dataset.ten).localeCompare(isAr ? b.dataset.tar : b.dataset.ten, isAr ? 'ar' : 'en'); });
      else match.sort(function (a, b) { return list.indexOf(a) - list.indexOf(b); });
      var keep = match.slice(0, shownLimit);
      var seen = {};
      keep.forEach(function (c) { seen[c.dataset.id] = 1; c.hidden = false; grid.appendChild(c); });
      list.forEach(function (c) { if (!seen[c.dataset.id]) c.hidden = true; });
      $('#resultCount').textContent = keep.length < match.length
        ? T.showing(keep.length, match.length)
        : T.results(match.length);
      var more = $('#more');
      if (more) { more.hidden = match.length <= shownLimit; more.textContent = T.more + ' (' + (match.length - keep.length) + ')'; }
      $('#empty').hidden = match.length !== 0;
      var sh = $('#secHead');
      if (sh) {
        if (cat === 'all') { sh.hidden = true; }
        else {
          var chip = document.querySelector('.chip[data-cat="' + cat + '"]');
          sh.hidden = false;
          var hn = $('#secHeadName'); if (hn) hn.textContent = chip ? chip.textContent : '';
          var hm = $('#secHeadMeta'); if (hm) hm.textContent = T.results(match.length);
        }
      }
    };
    [oOff, oSav].forEach(function (b) { if (!b) return; b.addEventListener('click', function () { var on = !b.classList.contains('on'); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); applyFilters(); }); });
    $$('.chip[data-cat]').forEach(function (b) { b.addEventListener('click', function () { cat = b.dataset.cat; setPressed('.chip[data-cat]', 'cat', cat); shownLimit = LIMIT; applyFilters(); }); });
    $$('.chip[data-need]').forEach(function (b) { b.addEventListener('click', function () { need = b.dataset.need; setPressed('.chip[data-need]', 'need', need); shownLimit = LIMIT; applyFilters(); }); });
    var moreBtn = $('#more');
    if (moreBtn) moreBtn.addEventListener('click', function () { shownLimit += LIMIT * 2; applyFilters(); });
    q.addEventListener('input', function () { shownLimit = LIMIT; applyFilters(); });
    sort.addEventListener('change', function () { shownLimit = LIMIT; applyFilters(); });
    maxp.addEventListener('change', function () { shownLimit = LIMIT; applyFilters(); });
    if (minp) minp.addEventListener('change', function () { shownLimit = LIMIT; applyFilters(); });
    // two views: the section cards (entry) and one section's items (list)
    var entryEl = $('#catEntry'), emptyEl = $('#empty'), listEls = $$('.listonly');
    function setView(v) {
      var isList = v === 'list';
      if (entryEl) entryEl.hidden = isList; var srh = document.querySelector('.sr-h2'); if (srh) srh.hidden = isList;
      grid.hidden = !isList;
      listEls.forEach(function (e) { e.hidden = !isList; });
      if (!isList && emptyEl) emptyEl.hidden = true;
      if (isList && $('#more')) $('#more').hidden = true;
      grid.dataset.view = v;
    }
    function goSection(slug) {
      cat = slug || 'all'; setPressed('.chip[data-cat]', 'cat', cat); shownLimit = LIMIT;
      setView('list'); applyFilters();
      if (history.replaceState) history.replaceState(null, '', cat === 'all' ? location.pathname + location.search : '#cat=' + cat);
      var box = document.querySelector('.toolbar'); if (box && box.scrollIntoView) box.scrollIntoView({ block: 'start', behavior: 'smooth' });
    }
    $$('[data-goto]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); goSection(a.dataset.goto); }); });
    var back = $('#backCats');
    if (back) back.addEventListener('click', function () {
      cat = 'all'; setPressed('.chip[data-cat]', 'cat', 'all'); setView('entry');
      if (history.replaceState) history.replaceState(null, '', location.pathname + location.search);
      if (entryEl && entryEl.scrollIntoView) entryEl.scrollIntoView({ block: 'start', behavior: 'smooth' });
    });
    var startView = 'entry';
    var h = location.hash.replace(/^#/, '');
    h.split('&').forEach(function (kv) {
      var i = kv.indexOf('='); if (i < 0) return; var k = kv.slice(0, i), v = decodeURIComponent(kv.slice(i + 1));
      if (k === 'cat' && CATS_OK.indexOf(v) > -1) { cat = v; setPressed('.chip[data-cat]', 'cat', v); startView = 'list'; }
      if (k === 'need' && NEEDS_OK.indexOf(v) > -1) { need = v; setPressed('.chip[data-need]', 'need', v); }
      if (k === 'q') { q.value = v.slice(0, 60); startView = 'list'; }
    });
    q.addEventListener('input', function () {
      if (grid.dataset.view !== 'list' || cat !== 'all') { cat = 'all'; setPressed('.chip[data-cat]', 'cat', 'all'); setView('list'); applyFilters(); }
    });
    setView(startView);
    applyFilters();
    // ---- filter panel: grouped layout, active count and reset
    (function () {
      var tb = document.querySelector('.toolbar'); if (!tb || !q) return;
      var L = isAr ? { sort: 'الترتيب', mn: 'السعر من', mx: 'السعر إلى', none: 'بدون حد', reset: 'مسح الفلاتر', sec: 'الأقسام' } : { sort: 'Sort by', mn: 'Price from', mx: 'Price to', none: 'No limit', reset: 'Clear filters', sec: 'Sections' };
      var panel = document.createElement('div'); panel.className = 'fpanel';
      tb.parentNode.insertBefore(panel, tb); panel.appendChild(tb); tb.classList.add('fbar');
      var qf = q.closest('label'); if (qf) { qf.classList.add('fsearch'); }
      var sels = document.createElement('div'); sels.className = 'fsel';
      [[sort, L.sort], [minp, L.mn], [maxp, L.mx]].forEach(function (a) {
        if (!a[0]) return; var lb = a[0].closest('label'); if (!lb) return;
        var sp = lb.querySelector('.sr-only'); if (sp) { sp.className = 'flab'; sp.textContent = a[1]; }
        lb.classList.add('fsel-' + a[0].id); sels.appendChild(lb);
      });
      [minp, maxp].forEach(function (m) { if (m && m.options[0]) m.options[0].textContent = L.none; });
      tb.appendChild(sels);
      var chipRows = $$('.chips.listonly'), secRow = chipRows[0], actRow = chipRows[1];
      if (secRow) { secRow.classList.add('fsections'); panel.appendChild(secRow); }
      if (actRow) { actRow.classList.add('factions'); panel.appendChild(actRow); }
      var rs = document.createElement('button'); rs.type = 'button'; rs.className = 'chip freset'; rs.hidden = true;
      if (actRow) actRow.appendChild(rs);
      var sh = $('#secHead'); if (sh) panel.parentNode.insertBefore(sh, panel.nextSibling);
      function active() {
        var n = 0;
        if (q.value.trim()) n++;
        if (sort.value !== 'def') n++;
        if (minp && +minp.value) n++;
        if (+maxp.value) n++;
        if (oSav && oSav.classList.contains('on')) n++;
        if (cat !== 'all') n++;
        return n;
      }
      function sync() {
        var n = active(), isList = grid.dataset.view === 'list';
        rs.hidden = !(isList && n); rs.textContent = '✕ ' + L.reset + ' (' + n.toLocaleString(isAr ? 'ar-EG' : 'en-US') + ')';
        panel.classList.toggle('is-entry', !isList);
        panel.classList.toggle('has-active', n > 0);
        var on = secRow && secRow.querySelector('.chip[aria-pressed="true"]');
        if (on && on.scrollIntoView && isList) { var r = secRow.getBoundingClientRect(), c = on.getBoundingClientRect(); if (c.left < r.left || c.right > r.right) secRow.scrollLeft += (c.left + c.width / 2) - (r.left + r.width / 2); }
      }
      rs.addEventListener('click', function () {
        q.value = ''; sort.value = 'def'; maxp.value = '0'; if (minp) minp.value = '0';
        if (oSav && oSav.classList.contains('on')) { oSav.classList.remove('on'); oSav.setAttribute('aria-pressed', 'false'); }
        shownLimit = LIMIT;
        var all = document.querySelector('.chip[data-cat="all"]'); cat = 'all'; setPressed('.chip[data-cat]', 'cat', 'all');
        applyFilters(); sync();
        if (history.replaceState) history.replaceState(null, '', location.pathname + location.search);
      });
      ['input', 'change', 'click'].forEach(function (ev) { panel.addEventListener(ev, function () { setTimeout(sync, 0); }); });
      new MutationObserver(sync).observe(grid, { attributes: true, attributeFilter: ['data-view'] });
      sync();
    })();
  }
  var og = $('#offerGrid'); if (og && !grid) { /* offers page: cards already filtered at build time */ }

  // ---- finder
  var ff = $('#finderForm');
  if (ff) ff.addEventListener('submit', function (e) {
    e.preventDefault();
    var who = $('input[name=who]:checked', ff), goal = $('input[name=goal]:checked', ff);
    $('#fErr').hidden = !!(who && goal); if (!(who && goal)) return;
    var map = { skin: 'cat=skin', kids: 'cat=kids' };
    var label = goal.dataset.label, g = goal.value;
    if (who.value === 'child') { map[g] = 'cat=kids'; }
    $('#fTitle').textContent = T.t1 + label;
    $('#fText').textContent = isAr ? 'نقترح أن تتصفح قسم «' + label + '» ثم تسأل الصيدلي لتأكيد الأنسب لك. لم نحفظ أي إجابة.' : 'We suggest browsing the "' + label + '" shelf, then asking the pharmacist to confirm what suits you. No answers are stored.';
    var a = $('#fLink'); a.href = a.getAttribute('href').split('#')[0] + (map[g] ? '#' + map[g] : '');
    var ask = $('#fAsk'); ask.dataset.waText = T.ask + label;
    var r = $('#finderResult'); r.hidden = false; r.scrollIntoView({ block: 'nearest' });
  });
  // data-wa buttons were bound earlier; fAsk is handled above only once (avoid double): remove earlier binding effect by guarding
  // ---- tools
  function num(el) { var v = parseFloat(el.value); return isFinite(v) ? v : NaN; }
  var bf = $('#bmiForm');
  if (bf) bf.addEventListener('submit', function (e) {
    e.preventDefault(); var w = num($('#bmiW')), h = num($('#bmiH')), o = $('#bmiOut');
    if (!(w >= 20 && w <= 300 && h >= 100 && h <= 250)) { o.textContent = T.bad; return; }
    var b = w / Math.pow(h / 100, 2), i = b < 18.5 ? 0 : b < 25 ? 1 : b < 30 ? 2 : 3;
    o.textContent = 'BMI ' + b.toFixed(1) + ': ' + T.bmi[i] + '. ' + T.bmiN;
  });
  var wf = $('#waterForm');
  if (wf) wf.addEventListener('submit', function (e) {
    e.preventDefault(); var w = num($('#wW')), o = $('#waterOut');
    if (!(w >= 20 && w <= 300)) { o.textContent = T.bad; return; }
    o.textContent = T.water + ': ' + (w * 0.033).toFixed(1) + (isAr ? ' لتر يوميًا تقريبًا.' : ' L per day.');
  });
  var df = $('#dueForm');
  if (df) df.addEventListener('submit', function (e) {
    e.preventDefault(); var v = $('#dueD').value, o = $('#dueOut'), m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v);
    if (!m) { o.textContent = T.bad; return; }
    var d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])), now = Date.now();
    if (isNaN(d) || d.getTime() > now + 86400000 || d.getTime() < now - 300 * 86400000) { o.textContent = T.bad; return; }
    d.setUTCDate(d.getUTCDate() + 280);
    o.textContent = T.due + ': ' + d.toLocaleDateString(isAr ? 'ar-SA-u-nu-latn' : 'en-GB', { timeZone: 'UTC', day: 'numeric', month: 'long', year: 'numeric' }) + '. ' + T.dueN;
  });

  // service worker
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  }
})();
