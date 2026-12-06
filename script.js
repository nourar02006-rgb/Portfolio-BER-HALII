// ==========================================
// إعدادات روابط التواصل الرسمية لجمعية البر الأهلية بوادي حلي
// ==========================================
const CONTACT_CONFIG = {
  phoneDisplay: '050 081 1262',
  phoneTel: 'tel:+966500811262',
  whatsappUrl: 'https://wa.me/966500811262',
  email: 'brhaly2015@gmail.com',
  emailMailto: 'mailto:brhaly2015@gmail.com',
  twitterUrl: 'https://x.com/brhaly1423?s=11',
  instagramUrl: 'https://www.instagram.com/brhaly1423?hvrq=aGI3aDdla3RyazZs',
  facebookUrl: 'https://www.facebook.com/brhaly2015/',
  tiktokUrl: 'https://www.tiktok.com/@brhaly1423?_r=1&_t=ZS-9BnvJnAv7Wp',
  snapchatUrl: 'https://snapchat.com/t/ncVHIed9'
};

document.addEventListener('DOMContentLoaded', function () {
  // تفعيل جميع روابط التواصل والاتصال والبريد تلقائياً في كامل الموقع
  document.querySelectorAll('.direct-phone-link').forEach(function (link) {
    link.href = CONTACT_CONFIG.phoneTel;
    if (link.dataset.showNumber === 'true') {
      link.textContent = '📞 ' + CONTACT_CONFIG.phoneDisplay;
    }
  });

  document.querySelectorAll('.direct-whatsapp-link').forEach(function (link) {
    link.href = CONTACT_CONFIG.whatsappUrl;
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noopener');
  });

  document.querySelectorAll('.direct-email-link').forEach(function (link) {
    link.href = CONTACT_CONFIG.emailMailto;
    if (link.dataset.showEmail === 'true') {
      link.textContent = '✉️ ' + CONTACT_CONFIG.email;
    }
  });

  document.querySelectorAll('.twitter-official-link, a[title="تويتر (X)"]').forEach(function (link) {
    link.href = CONTACT_CONFIG.twitterUrl;
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noopener');
  });

  document.querySelectorAll('.instagram-official-link, a[title="انستقرام"]').forEach(function (link) {
    link.href = CONTACT_CONFIG.instagramUrl;
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noopener');
  });

  document.querySelectorAll('.facebook-official-link, a[title="فيسبوك"]').forEach(function (link) {
    link.href = CONTACT_CONFIG.facebookUrl;
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noopener');
  });

  document.querySelectorAll('.tiktok-official-link, a[title="تيك توك"]').forEach(function (link) {
    link.href = CONTACT_CONFIG.tiktokUrl;
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noopener');
  });

  document.querySelectorAll('.snapchat-official-link, a[title="سناب شات"]').forEach(function (link) {
    link.href = CONTACT_CONFIG.snapchatUrl;
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noopener');
  });

  // 1. القائمة الجانبية في الجوال
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', function (e) {
      e.stopPropagation();
      const isOpen = mobileDrawer.classList.toggle('open');
      menuToggle.textContent = isOpen ? '✕' : '☰';
      menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    mobileDrawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileDrawer.classList.remove('open');
        menuToggle.textContent = '☰';
      });
    });
  }

  // 2. قائمة البحث الحقيقية الفورية
  const searchInput = document.getElementById('siteSearchInput');
  const searchResults = document.getElementById('siteSearchResults');

  const siteIndex = [
    { title: 'المستندات الأساسية للتسجيل (الهوية، كرت العائلة، الدخل، الآيبان)', url: 'documents.html#basic-docs', keywords: 'مستندات وثائق هوية كرت عائلة ايبان جوال تسجيل' },
    { title: 'ضوابط الأفراد (رجال ونساء - يعول نفسه)', url: 'documents.html#cat-1', keywords: 'افراد فرد رجل امرأة يعول نفسه 33 2000' },
    { title: 'ضوابط العائلة (رب الأسرة والتابعين)', url: 'documents.html#cat-2', keywords: 'عائلة رب الاسرة تابعين 25 سنه' },
    { title: 'ضوابط ومستندات الأرملة', url: 'documents.html#cat-3', keywords: 'ارملة أرملة وفاة زوج' },
    { title: 'ضوابط ومستندات المطلقة والحاضنة', url: 'documents.html#cat-4', keywords: 'مطلقة طلاق صك حضانة' },
    { title: 'ضوابط ومستندات المهجورة (المعلقة)', url: 'documents.html#cat-5', keywords: 'مهجورة معلقة هجر نفقة' },
    { title: 'ضوابط أم مواطن (متزوجة من سعودي)', url: 'documents.html#cat-6', keywords: 'ام مواطن سعودي زواج' },
    { title: 'ضوابط زوجة الأجنبي', url: 'documents.html#cat-7', keywords: 'زوجة اجنبي غير سعودي' },
    { title: 'ضوابط أسرة بلا عائل', url: 'documents.html#cat-8', keywords: 'اسرة بلا عائل وفاة الوالدين ايتام' },
    { title: 'ضوابط أسرة المتغيب', url: 'documents.html#cat-9', keywords: 'متغيب مفقود انقطع خبر' },
    { title: 'ضوابط أسرة السجين', url: 'documents.html#cat-10', keywords: 'سجين سجن شهرين' },
    { title: 'ضوابط ومستندات المعاق (ذوي الإعاقة)', url: 'documents.html#cat-11', keywords: 'معاق اعاقة تأهيل شامل تقرير طبي 6 اشهر' },
    { title: 'ضوابط المرضى (الفشل الكلوي، السرطان، العجز الطبي)', url: 'documents.html#cat-12', keywords: 'مرضى مريض فشل كلوي سرطان عجز طبي 5000' },
    { title: 'ضوابط ترميم المساكن والبناء', url: 'documents.html#cat-13', keywords: 'ترميم بناء مساكن منزل سرة' },
    { title: 'إعانة الزواج وشروطها والمستندات المطلوبة', url: 'documents.html#cat-14', keywords: 'زواج اعانة عقد نكاح قاعة 6000' },
    { title: 'طلب الأجهزة الكهربائية وصيانتها (مكيف، ثلاجة، غسالة، فرن)', url: 'documents.html#cat-15', keywords: 'اجهزة كهربائية مكيف ثلاجة غسالة فرن صيانة' },
    { title: 'حاسبة الاستحقاق التقديرية (دخل الفرد والعمر)', url: 'eligibility.html', keywords: 'حاسبة استحقاق اهلية راتب دخل عمر' },
    { title: 'ساعات العمل ورقم الاتصال المباشر والبريد وحسابات التواصل', url: 'contact.html', keywords: 'تواصل استفسار ساعات عمل دوام موقع واتساب رقم هاتف اتصال تويتر فيسبوك انستقرام سناب تيك توك ايميل' },
    { title: 'الأسئلة الشائعة وتحديث البيانات دورياً', url: 'faq.html', keywords: 'اسئلة شائعة تحديث بيانات دوري' }
  ];

  if (searchInput && searchResults) {
    function renderSearch(query) {
      const q = query.trim().toLowerCase();
      if (!q) {
        searchResults.style.display = 'none';
        searchResults.innerHTML = '';
        return;
      }

      const matches = siteIndex.filter(function (item) {
        return item.title.toLowerCase().includes(q) || item.keywords.toLowerCase().includes(q);
      });

      if (matches.length === 0) {
        searchResults.innerHTML = '<div class="search-empty">لا توجد نتائج مطابقة لـ "' + query + '" — يمكنك مراسلتنا عبر <a href="contact.html" style="color:#0b5fa5;font-weight:700;">صفحة التواصل</a></div>';
      } else {
        searchResults.innerHTML = matches.map(function (m) {
          return '<a href="' + m.url + '" class="search-item">🔍 ' + m.title + '</a>';
        }).join('');
      }
      searchResults.style.display = 'block';
    }

    searchInput.addEventListener('input', function () {
      renderSearch(this.value);
    });

    searchInput.addEventListener('focus', function () {
      if (this.value.trim()) renderSearch(this.value);
    });

    document.addEventListener('click', function (e) {
      if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
        searchResults.style.display = 'none';
      }
    });
  }

  // 3. فلترة سريعة داخل صفحة المستندات واللائحة
  const docFilterInput = document.getElementById('docFilterInput');
  if (docFilterInput) {
    docFilterInput.addEventListener('input', function () {
      const term = this.value.trim().toLowerCase();
      document.querySelectorAll('.bylaw-card').forEach(function (card) {
        const text = card.textContent.toLowerCase();
        card.style.display = text.includes(term) ? 'flex' : 'none';
      });
    });
  }

  // 4. حاسبة الاستحقاق
  const eligibilityForm = document.getElementById('eligibilityForm');
  if (eligibilityForm) {
    eligibilityForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const age = parseInt(document.getElementById('applicantAge').value, 10);
      const size = parseInt(document.getElementById('familySize').value, 10);
      const income = parseFloat(document.getElementById('monthlyIncome').value);
      const category = document.getElementById('category').value;
      const resultBox = document.getElementById('result');

      if (!resultBox) return;

      resultBox.style.display = 'block';
      resultBox.classList.add('show');

      const perCapita = income / size;

      if ((category === 'individual' || category === 'family') && (isNaN(age) || age < 33)) {
        resultBox.style.background = '#fef9ec';
        resultBox.style.borderRightColor = '#c98f1d';
        resultBox.innerHTML = 'ℹ️ <strong>غير مطابق لشرط العمر:</strong> يجب أن يكون السن <strong>33 سنة فأكثر</strong> للعائل والفرد من الذكور حسب لائحة المستفيدين.';
        return;
      }

      if (category === 'patient') {
        if (income <= 5000) {
          resultBox.style.background = '#eaf6f2';
          resultBox.style.borderRightColor = '#0d7a5f';
          resultBox.innerHTML = '✅ <strong>مؤهل مبدئياً لفئة المرضى:</strong> إجمالي الدخل (' + income + ' ريال) يطابق حد الاستحقاق لفئة المرضى (5000 ريال فأقل). يرجى إرفاق التقرير الطبي من <a href="documents.html#cat-12" style="text-decoration:underline;color:#0b5fa5;">صفحة المستندات</a>.';
        } else {
          resultBox.style.background = '#fef9ec';
          resultBox.style.borderRightColor = '#c98f1d';
          resultBox.innerHTML = 'ℹ️ <strong>غير مطابق لشرط الدخل:</strong> الحد الأعلى لدخل فئة المرضى هو <strong>5000 ريال فأقل</strong>.';
        }
        return;
      }

      if (!isNaN(perCapita) && perCapita <= 2000 && size >= 1) {
        resultBox.style.background = '#eaf6f2';
        resultBox.style.borderRightColor = '#0d7a5f';
        resultBox.innerHTML = '✅ <strong>مؤهل مبدئياً:</strong> نصيب الفرد الواحد من الدخل هو <strong>' + perCapita.toFixed(0) + ' ريال</strong> (أقل من 2000 ريال للفرد الواحد). يرجى مراجعة مستندات فئتك من <a href="documents.html" style="text-decoration:underline;color:#0b5fa5;">لائحة المستندات</a>.';
      } else {
        resultBox.style.background = '#fef9ec';
        resultBox.style.borderRightColor = '#c98f1d';
        resultBox.innerHTML = 'ℹ️ <strong>غير مطابق لشرط الدخل:</strong> نصيب الفرد الواحد من الدخل الشهري هو <strong>' + perCapita.toFixed(0) + ' ريال</strong>، ويشترط أن يكون دخل الفرد الواحد <strong>أقل من 2000 ريال</strong>.';
      }
    });
  }
});
