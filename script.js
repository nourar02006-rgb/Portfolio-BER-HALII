document.addEventListener("DOMContentLoaded", function () {
  unifyLayout();
  enhanceCards();
  setupNavigation();
  setupGlobalSearch();
  setupScrollAnimations();
  setupFaqAccordion();
  setupEligibilityCalculator();
  setupForms();
});

function unifyLayout() {
  <header class="site-header">
  <div class="container header-inner">
    <a href="index.html" class="brand">
      <img src="hero-services.jpg" alt="شعار الجمعية" class="brand-logo" />
      <div class="brand-text-group">
        <span class="brand-title">دليل المستفيد | وادي حلي</span>
        <span class="brand-subtitle">جمعية البر الأهلية بوادي حلي</span>
      </div>
    </a>
    <nav class="main-nav" aria-label="القائمة الرئيسية">
      <a href="index.html">الرئيسية</a>
      <a href="about.html" class="active">عن الجمعية</a>
      <a href="services.html">الخدمات والبرامج</a>
      <a href="beneficiaries.html">الفئات المستفيدة</a>
      <a href="documents.html">المستندات</a>
      <a href="eligibility.html">حاسبة الاستحقاق</a>
      <a href="faq.html">الأسئلة الشائعة</a>
      <a href="contact.html">تواصل معنا</a>
    </nav>
  </div>
</header>

  var headerHTML =
    '<div class="container header-inner">' +
    '<a href="index.html" class="brand">' +
    '<img src="/hero-services.jpg" alt="شعار الجمعية" class="brand-logo" />' +
    '<div class="brand-text-group">' +
    '<span class="brand-title">دليل المستفيد | وادي حلي</span>' +
    '<span class="brand-subtitle">جمعية البر الأهلية بوادي حلي</span>' +
    '</div>' +
    '</a>' +
    '<nav class="main-nav" aria-label="القائمة الرئيسية">' +
    '<a href="index.html">الرئيسية</a>' +
    '<a href="about.html">عن الجمعية</a>' +
    '<a href="services.html">الخدمات والبرامج</a>' +
    '<a href="beneficiaries.html">الفئات المستفيدة</a>' +
    '<a href="documents.html">المستندات</a>' +
    '<a href="eligibility.html">حاسبة الاستحقاق</a>' +
    '<a href="faq.html">الأسئلة الشائعة</a>' +
    '<a href="contact.html">تواصل معنا</a>' +
    '</nav>' +
    '<div class="header-search">' +
    '<input type="search" id="globalSearch" placeholder="ابحث في الدليل..." />' +
    '</div>' +
    '</div>';

  var tickerHTML =
    '<div class="ticker-bar">' +
    '<div class="container ticker-wrapper">' +
    '<span class="ticker-label">تنبيهات الدليل</span>' +
    '<div class="ticker-track">' +
    '<div class="ticker-content">' +
    '<span>• تحديث بوابة استقبال طلبات الأسر المستحقة للعام الحالي</span>' +
    '<span>• يمكنك التحقق من أهليتك المبدئية عبر صفحة حاسبة الاستحقاق</span>' +
    '<span>• يرجى التأكد من إرفاق السجل الأسري وإثبات السكن بصيغة واضحة</span>' +
    '<span>• فريق خدمة المستفيدين متواجد للرد على استفساراتكم</span>' +
    '</div>' +
    '</div>' +
    '</div>' +
    '</div>';

  var footerHTML =
    '<div class="container footer-inner">' +
    '<div class="footer-rights">' +
    '<p>جميع الحقوق محفوظة © جمعية البر الأهلية بوادي حلي</p>' +
    '<p class="developer-credit">تصميم وتطوير: <strong>نوره احمد ضمن مشروع التدريب التعاوني</strong></p>' +
    '</div>' +
    '<div class="footer-links-inline">' +
    '<a href="index.html">الرئيسية</a>' +
    '<a href="about.html">عن الجمعية</a>' +
    '<a href="services.html">الخدمات</a>' +
    '<a href="eligibility.html">حاسبة الاستحقاق</a>' +
    '<a href="contact.html">تواصل معنا</a>' +
    '</div>' +
    '</div>';

  var header = document.querySelector("header");
  if (header) {
    header.className = "site-header";
    header.innerHTML = headerHTML;
  } else {
    header = document.createElement("header");
    header.className = "site-header";
    header.innerHTML = headerHTML;
    document.body.insertBefore(header, document.body.firstChild);
  }

  if (!document.querySelector(".ticker-bar")) {
    header.insertAdjacentHTML("afterend", tickerHTML);
  }

  var allButtons = document.querySelectorAll("a, button");
  for (var i = 0; i < allButtons.length; i++) {
    if (allButtons[i].textContent && allButtons[i].textContent.indexOf("ساهم معنا") !== -1) {
      allButtons[i].remove();
    }
  }

  var footer = document.querySelector("footer");
  if (footer) {
    footer.className = "site-footer";
    footer.innerHTML = footerHTML;
  } else {
    footer = document.createElement("footer");
    footer.className = "site-footer";
    footer.innerHTML = footerHTML;
    document.body.appendChild(footer);
  }
}

function enhanceCards() {
  var icons = {
    vision: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
    mission: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
    values: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    family: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>',
    student: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
    money: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2"/></svg>',
    doc: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>'
  };

  var cards = document.querySelectorAll(".card, .service-card, .doc-card, .info-card");
  for (var i = 0; i < cards.length; i++) {
    var card = cards[i];
    if (card.querySelector(".card-icon")) {
      continue;
    }
    var text = card.textContent || "";
    var svg = icons.doc;
    if (text.indexOf("رؤيتنا") !== -1 || text.indexOf("الرؤية") !== -1) {
      svg = icons.vision;
    } else if (text.indexOf("رسالتنا") !== -1 || text.indexOf("الرسالة") !== -1) {
      svg = icons.mission;
    } else if (text.indexOf("قيمنا") !== -1 || text.indexOf("القيم") !== -1) {
      svg = icons.values;
    } else if (text.indexOf("مالية") !== -1 || text.indexOf("آيبان") !== -1) {
      svg = icons.money;
    } else if (text.indexOf("طالب") !== -1 || text.indexOf("طلاب") !== -1) {
      svg = icons.student;
    } else if (text.indexOf("أسرة") !== -1 || text.indexOf("أسر") !== -1) {
      svg = icons.family;
    }

    var iconBox = document.createElement("div");
    iconBox.className = "card-icon";
    iconBox.innerHTML = svg;
    var img = card.querySelector("img");
    if (img) {
      img.insertAdjacentElement("afterend", iconBox);
    } else {
      card.insertBefore(iconBox, card.firstChild);
    }
  }
}

function setupNavigation() {
  var header = document.querySelector("header.site-header");
  var navList = document.querySelector(".main-nav");
  var toggleBtn = document.querySelector(".menu-toggle");

  if (header && navList && !toggleBtn) {
    toggleBtn = document.createElement("button");
    toggleBtn.className = "menu-toggle";
    toggleBtn.type = "button";
    toggleBtn.textContent = "☰";
    var container = header.querySelector(".container");
    if (container) {
      container.appendChild(toggleBtn);
    }
  }

  if (toggleBtn && navList) {
    toggleBtn.addEventListener("click", function () {
      var isOpen = navList.classList.toggle("open");
      toggleBtn.textContent = isOpen ? "✕" : "☰";
    });
  }

  var currentPage = window.location.pathname.split("/").pop() || "index.html";
  var links = document.querySelectorAll(".main-nav a");
  for (var i = 0; i < links.length; i++) {
    links[i].classList.remove("active");
    if (links[i].getAttribute("href") === currentPage) {
      links[i].classList.add("active");
    }
  }
}

function setupGlobalSearch() {
  var input = document.getElementById("globalSearch");
  if (!input) {
    return;
  }

  var items = [
    { title: "حاسبة الاستحقاق", desc: "التحقق المبدئي من أهلية الدعم", url: "eligibility.html" },
    { title: "المساعدات المالية", desc: "الدعم النقدي الدوري والطارئ", url: "services.html" },
    { title: "السلال الغذائية", desc: "السلال التموينية الشهرية والموسمية", url: "services.html" },
    { title: "دعم وتأهيل الطلاب", desc: "الحقائب والمستلزمات التعليمية", url: "services.html" },
    { title: "الفئات المستفيدة", desc: "الأيتام، الأرامل، وذوي الدخل المحدود", url: "beneficiaries.html" },
    { title: "المستندات المطلوبة", desc: "الهوية، سجل الأسرة، إثبات السكن", url: "documents.html" },
    { title: "عن الجمعية", desc: "الرؤية والرسالة والقيم والأهداف", url: "about.html" },
    { title: "الأسئلة الشائعة", desc: "إجابات حول التسجيل والتقديم", url: "faq.html" },
    { title: "تواصل معنا", desc: "قنوات التواصل الرسمية والموقع", url: "contact.html" }
  ];

  var wrapper = input.parentElement;
  var dropdown = document.createElement("div");
  dropdown.className = "search-results-dropdown";
  wrapper.appendChild(dropdown);

  input.addEventListener("input", function () {
    var q = input.value.trim().toLowerCase();
    if (!q) {
      dropdown.classList.remove("open");
      dropdown.innerHTML = "";
      return;
    }

    var html = "";
    var count = 0;
    for (var i = 0; i < items.length; i++) {
      if (items[i].title.indexOf(q) !== -1 || items[i].desc.indexOf(q) !== -1) {
        html += '<a href="' + items[i].url + '" class="search-result-item"><strong>' + items[i].title + '</strong><span>' + items[i].desc + '</span></a>';
        count++;
      }
    }

    if (count === 0) {
      dropdown.innerHTML = '<div class="search-result-item"><span>لا توجد نتائج مطابقة</span></div>';
    } else {
      dropdown.innerHTML = html;
    }
    dropdown.classList.add("open");
  });

  document.addEventListener("click", function (e) {
    if (!wrapper.contains(e.target)) {
      dropdown.classList.remove("open");
    }
  });
}

function setupScrollAnimations() {
  var elements = document.querySelectorAll(".service-card, .quick-card, .card, .doc-card, .pillar-box, .faq-item");
  for (var i = 0; i < elements.length; i++) {
    elements[i].classList.add("reveal");
  }

  if (!("IntersectionObserver" in window)) {
    for (var j = 0; j < elements.length; j++) {
      elements[j].classList.add("visible");
    }
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    for (var k = 0; k < entries.length; k++) {
      if (entries[k].isIntersecting) {
        entries[k].target.classList.add("visible");
        observer.unobserve(entries[k].target);
      }
    }
  }, { threshold: 0.1 });

  for (var m = 0; m < elements.length; m++) {
    observer.observe(elements[m]);
  }
}

function setupFaqAccordion() {
  var items = document.querySelectorAll(".faq-item");
  for (var i = 0; i < items.length; i++) {
    (function (item) {
      var btn = item.querySelector(".faq-question, button, h3");
      if (!btn) {
        return;
      }
      btn.style.cursor = "pointer";
      btn.addEventListener("click", function () {
        var isOpen = item.classList.contains("open");
        for (var j = 0; j < items.length; j++) {
          items[j].classList.remove("open", "active");
        }
        if (!isOpen) {
          item.classList.add("open", "active");
        }
      });
    })(items[i]);
  }
}

function setupEligibilityCalculator() {
  var form = document.getElementById("eligibilityForm");
  if (!form) {
    return;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var incomeEl = document.getElementById("income");
    var membersEl = document.getElementById("members");
    var housingEl = document.getElementById("housing");
    var resultEl = document.getElementById("eligibilityResult");

    var income = incomeEl ? parseFloat(incomeEl.value) : 0;
    var members = membersEl ? parseInt(membersEl.value, 10) : 1;
    var housing = housingEl ? housingEl.value : "rent";

    if (isNaN(income) || income < 0 || isNaN(members) || members < 1) {
      resultEl.style.display = "block";
      resultEl.style.backgroundColor = "#fdf0ed";
      resultEl.style.color = "#9b2c1b";
      resultEl.textContent = "يرجى إدخال أرقام صحيحة لعدد أفراد الأسرة والدخل الشهري.";
      return;
    }

    var effectiveIncome = housing === "rent" ? Math.max(0, income - 500) : income;
    var perPerson = Math.round(effectiveIncome / members);

    resultEl.style.display = "block";
    if (perPerson <= 1500) {
      resultEl.style.backgroundColor = "rgba(13, 122, 95, 0.12)";
      resultEl.style.color = "#0d7a5f";
      resultEl.innerHTML =
        "<strong>مؤهل مبدئياً للحصول على الدعم:</strong><br>" +
        "متوسط الدخل التقديري للفرد هو <strong>" + perPerson + " ريال</strong> (ضمن الحد المعتمد). " +
        "يرجى مراجعة صفحة <a href='documents.html' style='text-decoration:underline;'>المستندات المطلوبة</a> لتجهيز ملفك.";
    } else {
      resultEl.style.backgroundColor = "rgba(201, 143, 29, 0.14)";
      resultEl.style.color = "#8a5e08";
      resultEl.innerHTML =
        "<strong>غير مؤهل للدعم النقدي المباشر:</strong><br>" +
        "متوسط الدخل التقديري للفرد هو <strong>" + perPerson + " ريال</strong> (يتجاوز حد الدعم الأساسي)، " +
        "ويمكنكم الاستفادة من البرامج الموسمية ومبادرات تأهيل الطلاب.";
    }
  });
}

function setupForms() {
  var forms = document.querySelectorAll("form:not(#eligibilityForm)");
  for (var i = 0; i < forms.length; i++) {
    (function (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var status = form.querySelector(".form-status, #formStatus");
        var msg = "تم استلام طلبك بنجاح.";
        if (status) {
          status.style.display = "block";
          status.textContent = msg;
        } else {
          alert(msg);
        }
        form.reset();
      });
    })(forms[i]);
  }
}