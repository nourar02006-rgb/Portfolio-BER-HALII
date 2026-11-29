document.addEventListener('DOMContentLoaded', function () {
  // تشغيل القائمة الجانبية في الجوال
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

  // تشغيل حاسبة الاستحقاق (العمر 33+ والراتب 2000 فأقل)
  const eligibilityForm = document.getElementById('eligibilityForm');
  if (eligibilityForm) {
    eligibilityForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const ageInput = document.getElementById('applicantAge');
      const sizeInput = document.getElementById('familySize');
      const incomeInput = document.getElementById('monthlyIncome');
      const resultBox = document.getElementById('result');

      const age = parseInt(ageInput ? ageInput.value : '0', 10);
      const size = parseInt(sizeInput ? sizeInput.value : '1', 10);
      const income = parseFloat(incomeInput ? incomeInput.value : '0');

      if (!resultBox) return;

      resultBox.style.display = 'block';
      resultBox.classList.add('show');

      if (isNaN(age) || age < 33) {
        resultBox.style.background = '#fef9ec';
        resultBox.style.borderRightColor = '#c98f1d';
        resultBox.innerHTML = 'ℹ️ <strong>غير مطابق لشرط العمر:</strong> يجب ألا يقل عمر مقدم الطلب عن <strong>33 سنة</strong> حسب ضوابط الاستحقاق المعتمدة.';
        return;
      }

      if (!isNaN(income) && income <= 2000 && size >= 1) {
        resultBox.style.background = '#eaf6f2';
        resultBox.style.borderRightColor = '#0d7a5f';
        resultBox.innerHTML = '✅ <strong>مؤهل مبدئياً:</strong> بيانات المتقدم والأسرة تنطبق عليها ضوابط الاستحقاق المبدئية (العمر 33 سنة فأكثر والراتب 2000 ريال فأقل). يرجى تجهيز الوثائق المطلوبة من صفحة <a href="documents.html" style="text-decoration:underline;color:#0b5fa5;">المستندات</a> ومراجعة الجمعية.';
      } else {
        resultBox.style.background = '#fef9ec';
        resultBox.style.borderRightColor = '#c98f1d';
        resultBox.innerHTML = 'ℹ️ <strong>غير مطابق لشرط الدخل:</strong> إجمالي الراتب الشهري يتجاوز الحد الأعلى المعتمد للاستحقاق وهو <strong>2000 ريال</strong>.';
      }
    });
  }
});