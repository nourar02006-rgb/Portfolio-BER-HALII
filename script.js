/*=========================================
                MENU
=========================================*/

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("nav");

if (menuToggle) {
    menuToggle.addEventListener("click", () => {
        nav.classList.toggle("show");
        menuToggle.classList.toggle("active");
    });
}

/*=========================================
        CLOSE MENU AFTER CLICK
=========================================*/

document.querySelectorAll("nav a").forEach(link => {

    link.addEventListener("click", () => {

        if (nav.classList.contains("show")) {

            nav.classList.remove("show");

            menuToggle.classList.remove("active");

        }

    });

});

/*=========================================
        ACTIVE PAGE
=========================================*/

const currentPage = location.pathname.split("/").pop();

document.querySelectorAll("nav a").forEach(link => {

    if (link.getAttribute("href") === currentPage) {

        link.classList.add("active");

    }

});

/*=========================================
        HEADER ON SCROLL
=========================================*/

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (!header) return;

    if (window.scrollY > 50) {

        header.classList.add("scroll");

    } else {

        header.classList.remove("scroll");

    }

});

/*=========================================
            SEARCH DATA
=========================================*/

const searchData = [

    { title: "الرئيسية", url: "index.html" },
    { title: "عن الجمعية", url: "about.html" },
    { title: "الخدمات", url: "services.html" },
    { title: "الفئات المستفيدة", url: "beneficiaries.html" },
    { title: "المستندات", url: "documents.html" },
    { title: "حاسبة الاستحقاق", url: "eligibility.html" },
    { title: "الأسئلة الشائعة", url: "faq.html" },
    { title: "تواصل معنا", url: "contact.html" }

];

/*=========================================
            SMART SEARCH
=========================================*/

const searchInput = document.getElementById("searchInput");

function searchSite() {

    if (!searchInput) return;

    const value = searchInput.value.trim().toLowerCase();

    if (value === "") {
        alert("اكتب كلمة للبحث");
        return;
    }

    const result = searchData.find(item =>
        item.title.toLowerCase().includes(value)
    );

    if (result) {

        window.location.href = result.url;

    } else {

        alert("لم يتم العثور على نتائج.");

    }

}

if (searchInput) {

    searchInput.addEventListener("keydown", function (e) {

        if (e.key === "Enter") {

            searchSite();

        }

    });

}

/*=========================================
        SEARCH SUGGESTIONS
=========================================*/

const searchBox = document.querySelector(".search-box");

const suggestions = document.createElement("div");

suggestions.className = "search-results";

if (searchBox) {

    searchBox.appendChild(suggestions);

}

if (searchInput) {

    searchInput.addEventListener("input", () => {

        const value = searchInput.value.trim().toLowerCase();

        suggestions.innerHTML = "";

        if (value === "") {

            suggestions.style.display = "none";

            return;

        }

        const results = searchData.filter(item =>
            item.title.toLowerCase().includes(value)
        );

        if (results.length === 0) {

            suggestions.innerHTML = '<div class="search-item">لا توجد نتائج</div>';

            suggestions.style.display = "block";

            return;

        }

        results.forEach(item => {

            const div = document.createElement("div");

            div.className = "search-item";

            div.textContent = item.title;

            div.onclick = () => {

                window.location.href = item.url;

            };

            suggestions.appendChild(div);

        });

        suggestions.style.display = "block";
        });

}

document.addEventListener("click", (e) => {

    if (!e.target.closest(".search-box")) {

        suggestions.style.display = "none";

    }

});

/*=========================================
        SCROLL ANIMATION
=========================================*/

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.2
});

document.querySelectorAll(
".feature-card,.quick-card,.contact-card,.stat-card"
).forEach(card => {

    observer.observe(card);

});

/*=========================================
        ELIGIBILITY CALCULATOR
=========================================*/

function checkEligibility() {

    const age = parseInt(document.getElementById("age").value);
    const family = parseInt(document.getElementById("family").value);
    const income = parseInt(document.getElementById("income").value);

    const result = document.getElementById("result");

    if (isNaN(age) || isNaN(family) || isNaN(income)) {

        result.innerHTML = "يرجى تعبئة جميع الحقول.";

        result.style.color = "#d32f2f";

        return;

    }

    if (age >= 18 && income <= 8000) {

        result.innerHTML = "✅ مؤهل مبدئياً للاستفادة من خدمات الجمعية.";

        result.style.color = "green";

    } else {

        result.innerHTML = "❌ غير مؤهل مبدئياً حسب البيانات المدخلة.";

        result.style.color = "red";

    }

}

/*=========================================
        FOOTER YEAR
=========================================*/

const year = document.getElementById("year");

if (year) {

    year.textContent = new Date().getFullYear();

}

/*=========================================
        BACK TO TOP
=========================================*/

const topButton = document.createElement("button");

topButton.className = "top-btn";

topButton.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';

document.body.appendChild(topButton);

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topButton.classList.add("show-top");

    } else {

        topButton.classList.remove("show-top");

    }

});

topButton.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

/*=========================================
        PAGE LOADED
=========================================*/

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

    console.log("دليل المستفيد جاهز للعمل ✅");

});

