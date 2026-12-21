// Optional: Paste your Google Sheet "Publish to web -> Catalog -> CSV" URL here for live auto-sync.
const SHEET_CSV_URL = "";

const FALLBACK_PRODUCTS = [
  {
    Name: "B0 (Pre-Starter Dana)",
    Category: "Broiler Feed",
    Suitable_For: "Broiler Chicks (0–15 days)",
    Details: "Fine crumble pre-starter feed for newborn broiler chicks to boost early growth and survival",
    Price: "9",
    Unit: "per kg",
    Status: "In Stock",
    Image_URL: "photos/b0.jpg"
  },
  {
    Name: "B1 (Starter Dana)",
    Category: "Broiler Feed",
    Suitable_For: "Broiler Chicks (15-30 days)",
    Details: "High-protein starter feed for strong skeletal and muscle development in growing broilers",
    Price: "90",
    Unit: "per kg",
    Status: "In Stock",
    Image_URL: "photos/b1.jpg"
  },
  {
    Name: "B2 (Finisher Dana)",
    Category: "Broiler Feed",
    Suitable_For: "Broiler Chickens (after 30 days)",
    Details: "High-energy finisher feed for rapid weight gain and healthy meat yield before harvest",
    Price: "90",
    Unit: "per kg",
    Status: "In Stock",
    Image_URL: "photos/b2.jpg"
  },
  {
    Name: "G1 (Giriraj Starter)",
    Category: "Giriraj / Local Feed",
    Suitable_For: "Giriraj & Dual-Purpose Chicks (According to size of chicks)",
    Details: "Balanced starter ration formulated for early growth and immunity of Giriraj and local chicks",
    Price: "65",
    Unit: "per kg",
    Status: "In Stock",
    Image_URL: "photos/g1.jpg"
  },
  {
    Name: "G2 (Giriraj Grower/Finisher)",
    Category: "Giriraj / Local Feed",
    Suitable_For: "Giriraj & Dual-Purpose Chickens (for big hens)",
    Details: "Maintenance and growth feed for mature Giriraj and backyard/local poultry",
    Price: "60",
    Unit: "per kg",
    Status: "In Stock",
    Image_URL: "photos/g2.jpg"
  },
  {
    Name: "Chuna (Limestone / Grit)",
    Category: "Feed Supplement",
    Suitable_For: "Layer Hens & Growing Birds",
    Details: "Calcium-rich mineral supplement (agricultural/feed-grade chuna) for strong eggshells and bone health",
    Price: "30",
    Unit: "per kg",
    Status: "In Stock",
    Image_URL: "photos/chuna.jpg"
  },
  {
    Name: "Chhokar (Wheat Bran)",
    Category: "Feed Ingredient",
    Suitable_For: "Poultry, Livestock & Backyard Birds",
    Details: "Nutritious wheat bran (chhokar) rich in fiber for mixing into poultry and farm rations",
    Price: "55",
    Unit: "per kg",
    Status: "In Stock",
    Image_URL: "photos/chhokar.jpg"
  }
];

const I18N = {
  ne: {
    brand: "कपिल पोल्ट्री",
    shopTitle: "दाना पसल",
    addressShort: "भरतपुर-१३, उज्ज्वलनगर",
    addressFull: "📍 भरतपुर-१३, उज्ज्वलनगर, चितवन, नेपाल",
    navHome: "गृहपृष्ठ",
    navDanas: "दानाहरू",
    navBhanda: "भाँडाहरू",
    navChokar: "चोकर र चुना",
    navContact: "सम्पर्क र ठेगाना",
    hubHeading: "उत्पादन सूची",
    hubDesc: "मूल्य र विस्तृत जानकारी हेर्न तलको श्रेणी छान्नुहोस्",
    danaSub: "B0, B1, B2, G1 र G2 दाना",
    bhandaSub: "चल्ला र कुखुराको भाँडाकुँडा",
    chokarSub: "चोकर (५५ रू.) र चुना (३० रू.)",
    contactSub: "नक्सा, फोन नम्बर र QR",
    backHome: "← गृहपृष्ठमा फर्कनुहोस्",
    priceLabel: "मूल्य",
    forLabel: "उपयुक्त:",
    inStock: "उपलब्ध छ",
    outStock: "सकिएको छ",
    currency: "रू.",
    qrTitle: "पसलमा भुक्तानीको लागि Fonepay / PhonePe QR",
    qrDesc: "यो QR कोड केवल पसलमै प्रत्यक्ष सामान खरिद गर्दा सहजताको लागि राखिएको हो।",
    qrDisclaimer: "⚠️ सूचना: यस वेबसाइटबाट अनलाइन पेमेन्ट, अनलाइन अर्डर वा होम डेलिभरी सेवा उपलब्ध छैन। कृपया पसलमै आएर सामान खरिद गर्नुहोस्।",
    contactHeading: "कपिल पोल्ट्री फार्म",
    inStoreNote: "🛍️ पसलमा मात्र उपलब्ध — होम डेलिभरी छैन। मूल्य हरेक १–२ महिनामा परिवर्तन हुन सक्छ।",
    callBtn: "अहिले फोन गर्नुहोस्",
    mapBtn: "गुगल नक्सामा खोल्नुहोस्",
    loading: "सूची लोड हुँदैछ...",
    empty: "यस श्रेणीमा हाल कुनै सामान उपलब्ध छैन।",
    footer: "© २०२६ कपिल पोल्ट्री फार्म • kapilpoultry.com.np",
    toggleLabel: "EN"
  },
  en: {
    brand: "Kapil Poultry",
    shopTitle: "Dana Pasal",
    addressShort: "Bharatpur-13, Ujjwalnagar",
    addressFull: "📍 Bharatpur-13, Ujjwalnagar, Chitwan, Nepal",
    navHome: "Home",
    navDanas: "Feeds (Dana)",
    navBhanda: "Equipment (Bhada)",
    navChokar: "Chhokar & Chuna",
    navContact: "Contact & Location",
    hubHeading: "Product Catalog",
    hubDesc: "Select a category below to view clear pricing and details",
    danaSub: "B0, B1, B2, G1 & G2 Feeds",
    bhandaSub: "Chicks & Chicken Equipment",
    chokarSub: "Wheat Bran (Rs. 55) & Chuna (Rs. 30)",
    contactSub: "Maps, Phone & QR",
    backHome: "← Back to Home",
    priceLabel: "Price",
    forLabel: "Suitable For:",
    inStock: "In Stock",
    outStock: "Out of Stock",
    currency: "Rs.",
    qrTitle: "In-Store Fonepay / PhonePe QR",
    qrDesc: "Displayed solely for your convenience when paying in person at our shop.",
    qrDisclaimer: "⚠️ Note: This website does NOT process online payments, online orders, or home delivery. Please visit Kapil Poultry Farm in person to purchase.",
    contactHeading: "Kapil Poultry Farm",
    inStoreNote: "🛍️ In-store pickup only — no delivery. Prices may fluctuate every 1–2 months.",
    callBtn: "Call Shop Now",
    mapBtn: "Open in Google Maps",
    loading: "Loading catalog...",
    empty: "No items currently listed in this category.",
    footer: "© 2026 Kapil Poultry Farm • kapilpoultry.com.np",
    toggleLabel: "नेपाली"
  }
};

let currentLang = localStorage.getItem("kp_lang") || "ne";
let activePageConfig = null;
let cachedProducts = null;

function applyLanguage() {
  const dict = I18N[currentLang];
  document.documentElement.lang = currentLang;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll(".lang-toggle").forEach(btn => btn.textContent = dict.toggleLabel);
  if (activePageConfig && cachedProducts) {
    renderFilteredProducts(cachedProducts, activePageConfig.filterFn, activePageConfig.containerId);
  }
}

function toggleLanguage() {
  currentLang = currentLang === "ne" ? "en" : "ne";
  localStorage.setItem("kp_lang", currentLang);
  applyLanguage();
}

document.addEventListener("DOMContentLoaded", () => {
  const openBtn = document.getElementById("openMenuBtn");
  const closeBtn = document.getElementById("closeMenuBtn");
  const sideMenu = document.getElementById("sideMenu");
  const overlay = document.getElementById("menuOverlay");

  const openMenu = () => { sideMenu.classList.add("active"); overlay.classList.add("active"); };
  const closeMenu = () => { sideMenu.classList.remove("active"); overlay.classList.remove("active"); };

  if (openBtn) openBtn.addEventListener("click", openMenu);
  if (closeBtn) closeBtn.addEventListener("click", closeMenu);
  if (overlay) overlay.addEventListener("click", closeMenu);
  document.querySelectorAll(".lang-toggle").forEach(b => b.addEventListener("click", toggleLanguage));

  applyLanguage();
});

function parseCSV(text) {
  const rows = [];
  let row = [], cell = "", inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i], next = text[i + 1];
    if (ch === '"' && inQuotes && next === '"') { cell += '"'; i++; }
    else if (ch === '"') { inQuotes = !inQuotes; }
    else if (ch === "," && !inQuotes) { row.push(cell.trim()); cell = ""; }
    else if ((ch === "\n" || ch === "\r") && !inQuotes) {
      if (cell || row.length) { row.push(cell.trim()); rows.push(row); row = []; cell = ""; }
    } else { cell += ch; }
  }
  if (cell || row.length) { row.push(cell.trim()); rows.push(row); }
  const headers = rows.shift().map(h => h.trim());
  return rows.map(r => Object.fromEntries(headers.map((h, i) => [h, r[i] || ""])));
}

function formatUnit(unit) {
  if (currentLang === "en") return unit;
  const u = (unit || "").toLowerCase();
  if (u === "per kg") return "प्रति के.जी.";
  if (u.includes("50 kg")) return "५० के.जी. बोरा";
  return unit;
}

function createCardHTML(p) {
  const dict = I18N[currentLang];
  const rawStatus = (p.Status || "").toLowerCase();
  const inStock = rawStatus.includes("in stock") || rawStatus.includes("उपलब्ध");

  return `
    <article class="product-card">
      <div class="product-img-wrap">
        <img class="product-img" src="${p.Image_URL || ""}" alt="${p.Name}" onerror="this.style.display='none'" />
        <span class="status-badge ${inStock ? "in-stock" : "out-stock"}">
          ${inStock ? dict.inStock : dict.outStock}
        </span>
      </div>
      <div class="product-body">
        <span class="category-chip">${p.Category || ""}</span>
        <h3 class="product-name">${p.Name}</h3>
        <div class="price-box">
          <span class="price-label">${dict.priceLabel}</span>
          <div>
            <span class="price-value">${dict.currency} ${p.Price}</span>
            <span class="price-unit">/ ${formatUnit(p.Unit)}</span>
          </div>
        </div>
        ${p.Suitable_For ? `<div class="spec-box"><strong>${dict.forLabel}</strong> ${p.Suitable_For}</div>` : ""}
        <p class="product-details">${p.Details || ""}</p>
      </div>
    </article>
  `;
}

function renderFilteredProducts(products, filterFn, containerId) {
  const container = document.getElementById(containerId);
  const dict = I18N[currentLang];
  if (!container) return;
  const filtered = products.filter(filterFn);
  container.innerHTML = filtered.length
    ? filtered.map(createCardHTML).join("")
    : `<div class="loading-text">${dict.empty}</div>`;
}

async function loadCatalogPage(filterFn, containerId) {
  activePageConfig = { filterFn, containerId };
  const container = document.getElementById(containerId);
  if (!container) return;

  if (!SHEET_CSV_URL) {
    cachedProducts = FALLBACK_PRODUCTS;
    renderFilteredProducts(cachedProducts, filterFn, containerId);
    return;
  }

  container.innerHTML = `<div class="loading-text">${I18N[currentLang].loading}</div>`;
  try {
    const res = await fetch(SHEET_CSV_URL);
    const csv = await res.text();
    cachedProducts = parseCSV(csv);
    renderFilteredProducts(cachedProducts, filterFn, containerId);
  } catch (err) {
    cachedProducts = FALLBACK_PRODUCTS;
    renderFilteredProducts(cachedProducts, filterFn, containerId);
  }
}
