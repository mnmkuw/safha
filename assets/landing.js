// Landing page: texts + the 13.5s loop (read → done → rest) shared by the phone,
// the sky arc and the three step cards (design «Safha Landing»).
window.SAFHA_T = {
  ar: { title: 'صفحة — Safha', brand: 'صَـفْحَة', langBtn: 'EN', dl: 'حمّل التطبيق', badge: 'وِردك اليومي من القرآن الكريم', h1a: 'صفحةٌ واحدة', h1b: 'كل يوم.',
    lead: 'تطبيق هادئ يفتح لك كل يوم صفحة من المصحف، يحفظ موضعك، ويذكّرك بلطف. خطوة صغيرة ثابتة تصنع ختمة كاملة.',
    appTop: 'حمّله من', playTop: 'احصل عليه من', perks: 'مجاني بالكامل · بلا إعلانات · يعمل دون إنترنت',
    surah: 'سورة الفاتحة', page1: 'صفحة 1', markDone: 'أتممت الصفحة', accept: 'تقبّل الله منك', accepted: 'أتممت وردك لهذا اليوم',
    rest: 'نلقاك غدًا بإذن الله', restSub: 'تُفتح صفحتك التالية عند منتصف الليل',
    how: 'كيف تعمل صفحة', howTitle: 'يومك مع صفحة، من الفجر إلى منتصف الليل',
    steps: [['اقرأ', 'تُفتح لك كل يوم صفحة واحدة من المصحف، بخط واضح وبلا تشتيت.'], ['أتمّ', 'اضغط «أتممت الصفحة» ليُسجَّل وِردك، وتابع تقدّمك نحو الختمة.'], ['استرح', 'تستريح حتى منتصف الليل، ثم تجد صفحة الغد بانتظارك.']],
    cta: 'ابدأ صفحتك الأولى الليلة', quote: '«أحبُّ الأعمال إلى الله أدومها وإن قلّ»', rights: '© 2026 صفحة. جميع الحقوق محفوظة.', version: 'الإصدار 1.0.1', privacy: 'سياسة الخصوصية', terms: 'الشروط والأحكام', contact: 'تواصل معنا' },
  en: { title: 'Safha — One page. Every day.', brand: 'Safha', langBtn: 'ع', dl: 'Get the app', badge: 'Your daily Quran wird', h1a: 'One page.', h1b: 'Every day.',
    lead: 'A calm app that opens one page of the Mushaf for you each day, keeps your place, and gently reminds you. A small, steady step that becomes a complete khatma.',
    appTop: 'Download on the', playTop: 'GET IT ON', perks: 'Completely free · No ads · Works offline',
    surah: 'Al-Fatiha', page1: 'Page 1', markDone: 'Page completed', accept: 'May Allah accept it', accepted: 'You completed today’s wird',
    rest: 'See you tomorrow', restSub: 'Your next page opens at midnight',
    how: 'How Safha works', howTitle: 'Your day with Safha, from dawn to midnight',
    steps: [['Read', 'Each day one page of the Mushaf opens for you — clear, calm and distraction‑free.'], ['Complete', 'Tap “Page completed” to log your wird and follow your progress toward a khatma.'], ['Rest', 'Rest until midnight, then tomorrow’s page will be waiting for you.']],
    cta: 'Start your first page tonight', quote: '“The most beloved deeds to Allah are the most consistent, even if small.”', rights: '© 2026 Safha. All rights reserved.', version: 'Version 1.0.1', privacy: 'Privacy Policy', terms: 'Terms of Use', contact: 'Contact us' }
};

(function () {
  var P = 13500;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var screen = document.getElementById('screen');
  var stepsEl = document.getElementById('steps');
  var sky = document.getElementById('sky'), stars = document.getElementById('skyStars');
  var arc = document.getElementById('arc'), orb = document.getElementById('orb');
  var sun = document.getElementById('sun'), moon = document.getElementById('moon');
  var stations = arc.querySelectorAll('.station');
  var cdH = document.getElementById('cdH'), cdM = document.getElementById('cdM'), cdS = document.getElementById('cdS');
  var SKY = {
    light: [[0, [243, 230, 220]], [.45, [242, 225, 225]], [.68, [169, 84, 99]], [.82, [74, 22, 33]], [1, [46, 13, 20]]],
    dark: [[0, [48, 30, 34]], [.45, [64, 34, 40]], [.68, [92, 27, 41]], [.82, [46, 13, 20]], [1, [23, 14, 16]]]
  };
  var cards = [], step = -1, lastSec = -1;

  function pt(t) { var u = 1 - t; return [u * u * 940 + 2 * u * t * 500 + t * t * 60, u * u * 300 + 2 * u * t * -60 + t * t * 300]; }
  function lerp(a, b, k) { return a + (b - a) * k; }
  function p2(n) { return String(n).padStart(2, '0'); }

  [1 / 6, 1 / 2, 5 / 6].forEach(function (k, i) {
    var p = pt(k / 1.06);
    stations[i].setAttribute('cx', p[0]); stations[i].setAttribute('cy', p[1]);
  });

  function buildCards(T) {
    stepsEl.innerHTML = '';
    cards = T.steps.map(function (s, i) {
      var c = document.createElement('div');
      c.className = 'card';
      c.innerHTML = '<div class="card-head"><span class="card-n">' + (i + 1) + '</span><span class="card-t"></span></div><p></p><div class="card-bar"></div>';
      c.querySelector('.card-t').textContent = s[0];
      c.querySelector('p').textContent = s[1];
      stepsEl.appendChild(c);
      return c;
    });
    var cur = step; step = -1; setStep(cur < 0 ? 0 : cur);
  }

  function setStep(s) {
    if (s === step) return;
    step = s;
    screen.classList.remove('step-0', 'step-1', 'step-2');
    screen.classList.add('step-' + s);
    cards.forEach(function (c, i) { c.classList.toggle('on', i === s); });
    stations.forEach(function (c, i) { c.setAttribute('r', i === s ? 8 : 5); });
  }

  function countdown() {
    var now = new Date(), mid = new Date(now); mid.setHours(24, 0, 0, 0);
    var left = Math.max(0, Math.floor((mid - now) / 1000));
    if (left === lastSec) return; lastSec = left;
    cdH.textContent = p2(Math.floor(left / 3600)); cdM.textContent = p2(Math.floor(left / 60) % 60); cdS.textContent = p2(left % 60);
  }

  function frame(t) {
    setStep(Math.min(2, Math.floor(t * 3)));
    var p = pt(Math.min(1, t * 1.06));
    orb.setAttribute('transform', 'translate(' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + ')');
    var night = Math.max(0, Math.min(1, (t - .62) / .14));
    sun.setAttribute('opacity', 1 - night); moon.setAttribute('opacity', night);
    stars.style.opacity = night;
    var g = SKY[Safha.state.theme], i = 0;
    while (i < g.length - 2 && t > g[i + 1][0]) i++;
    var a = g[i], b = g[i + 1], k = Math.max(0, Math.min(1, (t - a[0]) / (b[0] - a[0])));
    sky.style.background = 'rgb(' + a[1].map(function (c, j) { return Math.round(lerp(c, b[1][j], k)); }).join(',') + ')';
    countdown();
  }

  Safha.onChange(function (state, T) {
    arc.style.transform = 'scaleX(' + (state.lang === 'ar' ? 1 : -1) + ')';
    buildCards(T);
  });
  Safha.apply();

  if (reduce) {
    // Reduce Motion: a still scene (the first step), with only the countdown ticking.
    frame(1 / 6);
    setInterval(countdown, 1000);
    return;
  }
  var t0 = performance.now();
  (function tick() {
    frame(((performance.now() - t0) % P) / P);
    requestAnimationFrame(tick);
  })();
})();
