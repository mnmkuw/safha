// Privacy policy and terms (design «Safha Legal»). The page picks its document
// from <body data-doc="privacy|terms">. The privacy text is the published policy
// (unchanged since 2026-11-28, linked from the App Store and Google Play).
window.SAFHA_T = {
  ar: { brand: 'صَـفْحَة', langBtn: 'EN', back: '→ العودة للرئيسية', privacy: 'سياسة الخصوصية', terms: 'الشروط والأحكام', contactLead: 'لأي استفسار تواصل معنا على',
    privacyTitle: 'صفحة · سياسة الخصوصية', termsTitle: 'صفحة · الشروط والأحكام',
    privacyUpdated: 'آخر تحديث: 28 نوفمبر 2026', termsUpdated: 'آخر تحديث: 11 ديسمبر 2026',
    privacyDoc: [
      ['لا نجمع أي بيانات', 'لا يطلب التطبيق إنشاء حساب، ولا يجمع أي معلومات شخصية، ولا يستخدم أدوات تحليل أو تتبّع أو إعلانات.'],
      ['ما يُحفظ على جهازك فقط', 'موضع قراءتك وتقدّمك في الختمة وإعداداتك (الورد، حجم الخط، المظهر، القارئ، أوقات التذكير) تُحفظ على جهازك وحده، ولا تُرسل إلى أي خادم. وتُحذف بحذف التطبيق.'],
      ['الاستماع للتلاوة', 'عند تشغيل التلاوة يُنزّل التطبيق ملفات الصوت من خوادم التلاوات العامة (everyayah.com و audio-cdn.tarteel.ai). هذا الطلب كأي طلب على الإنترنت يُظهر عنوان IP لجهازك لتلك الخوادم، ولا يرسل التطبيق معه أي معلومات عنك. تُحفظ الملفات على جهازك ويمكنك مسحها من الإعدادات.'],
      ['التذكير اليومي', 'التذكير إشعار محلي يُجدوَل على جهازك، ولا يمر بأي خادم. ويُطلب الإذن فقط إذا فعّلته.']
    ],
    termsDoc: [['قبول الشروط', 'باستخدامك لتطبيق صفحة فإنك توافق على هذه الشروط.'], ['استخدام التطبيق', 'التطبيق مخصص للاستخدام الشخصي في قراءة القرآن الكريم ومتابعة الوِرد اليومي.'], ['المحتوى', 'نص المصحف مأخوذ من مصادر موثوقة، ونبذل جهدنا لضمان دقته. إن لاحظت خطأً فأبلغنا.'], ['حدود المسؤولية', 'يُقدَّم التطبيق كما هو، دون ضمانات من أي نوع.']] },
  en: { brand: 'Safha', langBtn: 'ع', back: '← Back to home', privacy: 'Privacy Policy', terms: 'Terms of Use', contactLead: 'For any questions, contact us at',
    privacyTitle: 'Safha · Privacy Policy', termsTitle: 'Safha · Terms of Use',
    privacyUpdated: 'Last updated: November 28, 2026', termsUpdated: 'Last updated: December 11, 2026',
    privacyDoc: [
      ['We collect no data', 'Safha does not require an account and does not collect any personal information. There are no analytics, tracking or ads.'],
      ['Stored on your device only', 'Your reading position, khatma progress and settings (wird, font size, appearance, reciter, reminder times) are stored only on your device and are never sent to a server. They are deleted when you delete the app.'],
      ['Listening to recitations', 'When you play a recitation, the app downloads the audio files from public recitation servers (everyayah.com and audio-cdn.tarteel.ai). Like any web request, this reveals your device’s IP address to those servers; the app sends no personal information with it. The files are kept on your device and you can clear them in Settings.'],
      ['Daily reminder', 'Reminders are local notifications scheduled on your device and never pass through a server. Permission is only requested if you turn them on.']
    ],
    termsDoc: [['Acceptance', 'By using Safha you agree to these terms.'], ['Use of the app', 'The app is intended for personal use in reading the Holy Quran and following a daily wird.'], ['Content', 'The Mushaf text is sourced from trusted references and we strive for accuracy. If you notice an error, please let us know.'], ['Limitation of liability', 'The app is provided as is, without warranties of any kind.']] }
};

(function () {
  var doc = document.body.getAttribute('data-doc');
  var box = document.getElementById('sections');
  Safha.onChange(function (state, T) {
    document.title = T[doc + 'Title'];
    document.getElementById('docTitle').textContent = T[doc];
    document.getElementById('updated').textContent = T[doc + 'Updated'];
    box.innerHTML = '';
    T[doc + 'Doc'].forEach(function (s) {
      var d = document.createElement('div'), h = document.createElement('h2'), p = document.createElement('p');
      h.textContent = s[0]; p.textContent = s[1];
      d.appendChild(h); d.appendChild(p); box.appendChild(d);
    });
  });
  Safha.apply();
})();
