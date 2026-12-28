// التنقل بين الصفحات الثلاث
const navTriggers = document.querySelectorAll(".nav-trigger");
const pages = document.querySelectorAll(".page");
const navItems = document.querySelectorAll(".nav-links a");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

navTriggers.forEach((trigger) => {
  trigger.addEventListener("click", (e) => {
    e.preventDefault();
    const targetId = trigger.getAttribute("data-target");

    pages.forEach((page) => {
      page.classList.toggle("active-page", page.id === targetId);
    });

    navItems.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("data-target") === targetId);
    });

    navLinks.classList.remove("open");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

// قائمة الموبايل
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// أداة اختبر ذوقك
const matcherButtons = document.querySelectorAll(".matcher-btn");
const matcherResult = document.getElementById("matcherResult");
const matcherTitle = document.getElementById("matcherTitle");
const matcherDesc = document.getElementById("matcherDesc");

const scentRecommendations = {
  calm: {
    title: "توليفة الهدوء: عطر سكون + جوري أبيض",
    desc: "مزيج ناعم من المسك الأبيض واللافندر مع باقة جوري أبيض وأوراق يوكالبتوس هادئة."
  },
  luxury: {
    title: "توليفة الفخامة: عود ملاذ + روز خمري",
    desc: "نفحات دافئة من العود والعنبر الملكي مع تنسيق فاخر من الورد الخمري وتغليف مخملي."
  },
  fresh: {
    title: "توليفة الانتعاش: برغموت الفجر + توليب كريمي",
    desc: "رائحة صباحية مشرقة من الحمضيات والياسمين مع زهور التوليب الطبيعية."
  }
};

matcherButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    matcherButtons.forEach((b) => b.classList.remove("selected"));
    btn.classList.add("selected");

    const rec = scentRecommendations[btn.getAttribute("data-mood")];
    if (rec) {
      matcherTitle.textContent = rec.title;
      matcherDesc.textContent = rec.desc;
      matcherResult.style.display = "block";
    }
  });
});

// التصفية والبحث
const filterButtons = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("searchInput");
const productCards = document.querySelectorAll(".product-card");

function filterProducts() {
  const activeBtn = document.querySelector(".filter-btn.active");
  const selectedCategory = activeBtn ? activeBtn.getAttribute("data-category") : "all";
  const searchTerm = searchInput.value.trim().toLowerCase();

  productCards.forEach((card) => {
    const category = card.getAttribute("data-category");
    const title = card.querySelector(".product-title").textContent.toLowerCase();
    const matchesCategory = selectedCategory === "all" || category === selectedCategory;
    const matchesSearch = title.includes(searchTerm);
    card.style.display = matchesCategory && matchesSearch ? "block" : "none";
  });
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    filterProducts();
  });
});

searchInput.addEventListener("input", filterProducts);

// مصمم الهدايا الحي
const perfumeSelect = document.getElementById("perfumeSelect");
const flowerSelect = document.getElementById("flowerSelect");
const wrapSelect = document.getElementById("wrapSelect");
const cardMessage = document.getElementById("cardMessage");
const previewSummary = document.getElementById("previewSummary");
const totalPriceEl = document.getElementById("totalPrice");
const previewNote = document.getElementById("previewNote");

function updateGiftBuilder() {
  const total = Number(perfumeSelect.value) + Number(flowerSelect.value) + Number(wrapSelect.value);
  const perfumeText = perfumeSelect.options[perfumeSelect.selectedIndex].text.split(" (")[0];
  const flowerText = flowerSelect.options[flowerSelect.selectedIndex].text.split(" (")[0];
  const wrapText = wrapSelect.options[wrapSelect.selectedIndex].text.split(" (")[0];

  previewSummary.textContent = `${perfumeText} + ${flowerText} | ${wrapText}`;
  totalPriceEl.textContent = `${total} ₪`;
  previewNote.textContent = cardMessage.value.trim() || "اكتب رسالتك هنا لتظهر على بطاقة الإهداء...";
}

[perfumeSelect, flowerSelect, wrapSelect].forEach((el) => el.addEventListener("change", updateGiftBuilder));
cardMessage.addEventListener("input", updateGiftBuilder);
updateGiftBuilder();

// التحقق من النموذج
const orderForm = document.getElementById("orderForm");
const successMsg = document.getElementById("successMsg");

orderForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const fullName = document.getElementById("fullName");
  const phone = document.getElementById("phone");
  const nameError = document.getElementById("nameError");
  const phoneError = document.getElementById("phoneError");

  let isValid = true;
  if (fullName.value.trim().length < 3) {
    nameError.style.display = "block";
    isValid = false;
  } else {
    nameError.style.display = "none";
  }

  if (phone.value.trim().length < 9) {
    phoneError.style.display = "block";
    isValid = false;
  } else {
    phoneError.style.display = "none";
  }

  if (isValid) {
    successMsg.style.display = "block";
    orderForm.reset();
    updateGiftBuilder();
  } else {
    successMsg.style.display = "none";
  }
});
