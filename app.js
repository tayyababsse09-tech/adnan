let currentLanguage = localStorage.getItem("adnan_language") || "en";
let translations = {};

function t(key, values = {}) {
  let value = translations[key];
  if (typeof value !== "string") return key;
  return value.replace(/\{(\w+)\}/g, (_, name) => values[name] ?? "");
}

function applyTranslations() {
  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = ["ur", "ar"].includes(currentLanguage) ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const value = t(element.dataset.i18n);
    if (value === element.dataset.i18n) return;
    if (element.querySelector(".dot")) {
      const dot = element.querySelector(".dot");
      element.textContent = "";
      element.append(dot, ` ${value}`);
    } else {
      element.textContent = value;
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach(element => {
    element.setAttribute("aria-label", t(element.dataset.i18nAriaLabel));
  });

  document.querySelectorAll("[data-i18n-alt]").forEach(element => {
    element.alt = t(element.dataset.i18nAlt);
  });

  document.querySelectorAll("option[data-i18n]").forEach(option => {
    option.textContent = t(option.dataset.i18n);
  });

  document.title = t("pageTitle");
  document.getElementById("languageSelect").value = currentLanguage;
  const themeToggle = document.getElementById("themeToggle");
  const isDark = document.documentElement.dataset.theme === "dark";
  themeToggle.setAttribute("aria-label", t(isDark ? "switchToLight" : "switchToDark"));
  themeToggle.title = t(isDark ? "lightTheme" : "darkTheme");
}

async function loadLanguage(language) {
  const supportedLanguages = ["en", "ur", "ar"];
  if (!supportedLanguages.includes(language)) language = "en";

  try {
    const response = await fetch(`${language}.json`);
    if (!response.ok) throw new Error(`Could not load ${language} translations (${response.status}).`);
    const selectedTranslations = await response.json();
    if (language === "en") {
      translations = selectedTranslations;
    } else {
      const englishResponse = await fetch("en.json");
      if (!englishResponse.ok) throw new Error(`Could not load English fallback translations (${englishResponse.status}).`);
      translations = { ...await englishResponse.json(), ...selectedTranslations };
    }
  } catch (error) {
    console.error("Language loading failed:", error);
    if (language !== "en") {
      language = "en";
      const response = await fetch("en.json");
      if (!response.ok) throw new Error(`Could not load English translations (${response.status}).`);
      translations = await response.json();
    } else {
      throw error;
    }
  }

  currentLanguage = language;
  localStorage.setItem("adnan_language", language);
  applyTranslations();
  renderCategories();
  renderProducts();
  renderCart();
}

// Replace this value with your WhatsApp number in international format, without "+".
    const WHATSAPP_PHONE = "923002999077";

    function getWhatsAppProductUrl(product) {
      const message = t("whatsAppProductMessage", { product: product.title });
      return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
    }

    document.documentElement.dataset.theme =
      localStorage.getItem("adnan_theme_v2") || "light";

const CATEGORIES = [
      {
        name: "Sofas",
        label: "Sofas & Lounges",
        labelKey: "categorySofas",
        count: "10 Designs",
        img: "white-set.jpeg"
      },
      {
        name: "Beds",
        label: "Bedroom & Beds",
        labelKey: "categoryBeds",
        count: "17 Designs",
        img: "Mehhob-bed.jpeg"
      },
      {
        name: "Dining",
        label: "Dining Sets",
        labelKey: "categoryDining",
        count: "4 Designs",
        img: "chanyot-dining.jpeg"
      },
      {
        name: "Chairs",
        label: "Chairs",
        labelKey: "categoryChairs",
        count: "12 Designs",
        img: "highbig-chair.jpeg"
      },
      {
        name: "Tables",
        label: "Tables",
        labelKey: "categoryTables",
        count: "17 Designs",
        img: "center-table.jpeg"
      },
      {
        name: "Jhola",
        label: "Jhola",
        labelKey: "categoryJhola",
        count: "2 Designs",
        img: "chanyoti-jhola.jpeg"
      },
      {
        name: "Other",
        label: "Other Furniture",
        labelKey: "categoryOtherFull",
        count: "28 Designs",
        img: "corner-caige.jpeg"
      }
    ];

    const EXTRA_PRODUCT_IMAGES = {
      "Sofas": [
        "7black-sofa.jpeg","7seater-sofa.jpeg","7seatergoll-sofa.jpeg","anda-sofa.jpeg",
        "bazuphati-sofa.jpeg","belly-sofa.jpeg","brownkashti-sofa.jpeg","bubble-sofa.jpeg",
        "bukly-sofa.jpeg","bukly-side.jpeg","choti-hawkiL-sofa.jpeg","devan.jpeg",
        "doubleD.jpeg","golbazu-sofa.jpeg","goobary-sofa.jpeg","hawki-sofa.jpeg",
        "kashti-sofa.jpeg","laam-l-sofa.jpeg","laam-sofa.jpeg","L-tachure-sofa.jpeg",
        "muchtaaj-sofa.jpeg","seti-sofa.jpeg","sidebox-sofa.jpeg","sidedaddy-sofa.jpeg",
        "sidespace-sofa.jpeg","sofa-cumbed.jpeg","jin.jpeg","tikii.jpeg","titli.jpeg"
      ],
      "Beds": [
        "bed-fullgolden.jpeg","bras-bed.jpeg","dressing-bed.jpeg","golden-naqashibed.jpeg",
        "bras.jpeg","brown-fiber.jpeg","choori.jpeg","ghazi.jpeg","gormy.jpeg","mode.jpeg",
        "mraod.jpeg","pattang.jpeg","puff.jpeg","ring.jpeg","takoor.jpeg","turkish.jpeg","zewar.jpeg"
      ],
      "Dining": [
        "4chairs-dining.jpeg","6chair-dinig.jpeg","8chair-fiberdining.jpeg",
        "8chanyoti-dining.jpeg","akhroot-dining.jpeg","chanyot-dining.jpeg","round-tableset.jpeg"
      ],
      "Chairs": [
        "blackmotif-chair.jpeg","fiber-chir.jpeg","goldenfiber-chair.jpeg",
        "goldenmotif-chair.jpeg","highbig-chair.jpeg","mooda-chairs.jpeg","round-chair.jpeg"
      ],
      "Tables": [
        "35-table.jpeg","brown-table.jpeg","center-table.jpeg","netset-table.jpeg",
        "table1.jpeg","table2.jpeg","table3.jpeg","table4.jpeg","table5.jpeg",
        "table6.jpeg","table7.jpeg","table8.jpeg","table9.jpeg","tea-troli.jpeg"
      ],
      "Jhola": [
        "chanyoti-jhola.jpeg","single-jhola.jpeg"
      ],
      "Other": [
        "2door-almari.jpeg","2door-cupboard.jpeg","2door-golden-cupboard.jpeg",
        "2doorpolish-cupboard.jpeg","2door-white-showcase.jpeg","3door white.jpeg",
        "3doorpolish-cupboard.jpeg","3door-showcase.jpeg","baby-cupboard.jpeg",
        "blackshow-case.jpeg","corner-caige.jpeg","fiber-cupboard.jpeg","fiber-seti.jpeg",
        "golgen-ironstand.jpeg","iron-stand.jpeg","selfie-mirror.jpeg","side-bras.jpeg"
      ]
    };

    function makeExtraProducts() {
      let id = 100;
      return Object.entries(EXTRA_PRODUCT_IMAGES).flatMap(([category, images]) =>
        images.map((img, index) => {
          const nameSets = {
            "Sofas": ["Signature Five-Seater Sofa Set","Royal Seven-Seater Sofa Set","Luxury L-Shape Sofa","Designer Corner Sofa","Classic Three-Seater Sofa","Premium Lounge Sofa","Executive Sofa Set","Modern Living Room Sofa","Traditional Wooden Sofa","Artisan Upholstered Sofa","Contemporary Arm Sofa","Signature Corner Lounge","Royal Solid Wood Sofa","Classic Gold Sofa","Luxury Cream Sofa","Modern Recliner-Style Sofa","Elegant Cushion Sofa","Comfort Lounge Set","Diamond-Tufted Sofa","Handcrafted Double-Sofa","Imperial Sofa Collection","Classic Devan Sofa","Designer Sofa Cumbed","Ivory Lounge Sofa","Crescent Sofa Set","Premium Carved Sofa","Modern Blue Sofa","Heritage Sofa Suite","Classic Lounge Sofa"],
            "Beds": ["Royal Walnut Bed","Premium Master Bed","Designer Bedroom Set","Signature Golden Bed","Luxury King Size Bed","Classic Brown Bed","Heritage Wood Bed","Imperial Bedroom Set","Modern Walnut Bed","Contemporary King Bed","Antique Carved Bed","Designer Upholstered Bed","Royal High-Headboard Bed","Walnut Carved Bed","Classic Polished Bed","Turkish Style Bed","Elegant Gold Bedroom"],
            "Dining": ["Classic Four-Seater Dining Set","Luxury Six-Seater Dining Set","Modern Eight-Seater Dining Set","Traditional Chanyoti Dining Set","Royal Walnut Dining Set","Signature Sheesham Dining Set","Round Family Dining Set"],
            "Chairs": ["Premium Carved Chair","Modern Accent Chair","Golden Upholstered Chair","Royal Motif Chair","Luxury Highback Chair","Designer Lounge Chair","Classic Round Chair"],
            "Tables": ["Designer Center Table","Classic Wood Table","Modern Side Table","Premium Tea Table","Luxury Console Table","Signature Coffee Table","Traditional Dining Table","Contemporary Table Set","Royal Center Table","Handcrafted Side Table","Modern Net Set Table","Classic Tea Trolley","Designer Round Table","Luxury Accent Table"],
            "Jhola": ["Traditional Chanyoti Jhola","Classic Wooden Jhola"],
            "Other": ["Two-Door Wooden Almari","Classic Cupboard","Golden Carved Cupboard","Polished Two-Door Cupboard","Two-Door White Showcase","Three-Door Wooden Almari","Polished Three-Door Cupboard","Three-Door Showcase","Baby Wooden Cupboard","Designer Black Showcase","Corner Display Cabinet","Fiber Storage Cupboard","Classic Fiber Seti","Gold Iron Stand","Traditional Iron Stand","Designer Wall Mirror","Elegant Side Cabinet"]
          };
          const title = nameSets[category][index] || `Premium ${category === "Sofas" ? "Sofa Set" : category === "Beds" ? "Bedroom Set" : category === "Dining" ? "Dining Set" : category === "Chairs" ? "Chair" : category === "Tables" ? "Table" : category === "Jhola" ? "Jhola" : "Furniture"}`;
          id += 1;
          return {
            id,
            title,
            category,
            finish: "Solid Wood • Custom Polish",
            price: category === "Beds" ? 217600 + (index * 8000)
              : category === "Sofas" ? 96000 + (index * 5000)
              : category === "Dining" ? 118000 + (index * 9000)
              : 24000 + (index * 3500),
            oldPrice: null,
            badge: index === 0 ? "New" : null,
            dims: "Custom Size Available",
            desc: `Handcrafted ${category === "Sofas" ? "sofa set" : category === "Beds" ? "bedroom set" : category === "Dining" ? "dining set" : category === "Chairs" ? "chair" : category === "Tables" ? "table" : category === "Jhola" ? "jhola" : "wooden furniture"} with solid wood construction and custom finish options.`,
            img
          };
        })
      );
    }

    const EXTRA_PRODUCTS = makeExtraProducts();

    const PRODUCTS = [
      {
        id: 1,
        title: "Heritage 3-Seater Solid Wood Sofa",
        category: "Sofas",
        finish: "Solid Sheesham • Warm Oatmeal Fabric",
        price: 118000,
        oldPrice: 135000,
        badge: "Best Seller",
        dims: "84\" L × 35\" D × 32\" H",
        desc: "Generously proportioned solid wood frame paired with high-resilience cushions and removable seat covers.",
        img: "white-set.jpeg"
      },
      {
        id: 2,
        title: "Mehhob Royal Bed",
        category: "Beds",
        finish: "Seasoned Wood • Rich Walnut Finish",
        price: 96000,
        oldPrice: 112000,
        badge: "Save 14%",
        badgeType: "sale",
        dims: "78\" L × 72\" W × 44\" Headboard H",
        desc: "Royal carved bed set with a statement headboard, bedside tables, and matching dresser.",
        img: "Mehhob-bed.jpeg"
      },
      {
        id: 3,
        title: "6-Seater Classic Solid Wood Dining Set",
        category: "Dining",
        finish: "Solid Timber • Hand-Rubbed Teak Tone",
        price: 208000,
        oldPrice: 260000,
        badge: "New Arrival",
        dims: "72\" L × 38\" W × 30\" H (Table + 6 Chairs)",
        desc: "Tapered legs and smooth beveled table edges make this six-seater ideal for family dinners and gatherings.",
        img: "chanyot-dining.jpeg"
      },
      {
        id: 27,
        title: "Modern 4-Seater Dining Set",
        category: "Dining",
        finish: "Solid Wood • Natural Oak Polish",
        price: 96000,
        oldPrice: 120000,
        badge: "New",
        dims: "48\" L × 30\" W × 30\" H",
        desc: "Compact modern dining set with a natural wood finish and four comfortable chairs.",
        img: "4chairs-dining.jpeg"
      },
      {
        id: 28,
        title: "Luxury 8-Seater Dining Set",
        category: "Dining",
        finish: "Walnut Wood • High-Gloss Polish",
        price: 88000,
        oldPrice: 110000,
        badge: "Luxury",
        dims: "96\" L × 42\" W × 30\" H",
        desc: "Statement dining set with a broad tabletop, carved legs and eight matching chairs.",
        img: "6chair-dinig.jpeg"
      },
      {
        id: 29,
        title: "Classic Round Dining Set",
        category: "Dining",
        finish: "Solid Timber • Dark Walnut Finish",
        price: 24000,
        oldPrice: 30000,
        badge: null,
        dims: "60\" Diameter × 30\" H",
        desc: "Round dining set designed for close family meals and a warm traditional interior.",
        img: "round-tableset.jpeg"
      },
      {
        id: 4,
        title: "Adnan Signature Lounge Armchair",
        category: "Sofas",
        finish: "Solid Wood Frame • Woven Ivory Weave",
        price: 104000,
        oldPrice: 130000,
        badge: "Signature",
        dims: "28\" L × 30\" D × 31\" H",
        desc: "Inspired by classic wood joinery with supportive angled backrest and plush seat cushion.",
        img: "double-bazu.jpeg"
      },
      {
        id: 24,
        title: "Modern 3-Seater Sofa",
        category: "Sofas",
        finish: "Solid Wood Frame • Grey Upholstery",
        price: 96000,
        oldPrice: 120000,
        badge: "New",
        dims: "78\" L × 34\" D × 31\" H",
        desc: "Modern solid wood sofa with deep cushions and a clean, spacious silhouette.",
        img: "L-shape.jpeg"
      },
      {
        id: 25,
        title: "Classic Wooden Lounge Sofa",
        category: "Sofas",
        finish: "Walnut Frame • Beige Fabric",
        price: 96000,
        oldPrice: 120000,
        badge: null,
        dims: "82\" L × 36\" D × 33\" H",
        desc: "Classic lounge sofa combining a warm wood frame with soft high-resilience cushions.",
        img: "titli.jpeg"
      },
      {
        id: 26,
        title: "Premium Luxury Sofa Set",
        category: "Sofas",
        finish: "Solid Wood • Ivory Upholstery",
        price: 52800,
        oldPrice: 66000,
        badge: "Premium",
        dims: "Available in 5 / 7-Seater Layout",
        desc: "Premium sofa set with handcrafted detailing and elegant high-back comfort.",
        img: "gody.jpeg"
      },
      {
        id: 30,
        title: "Premium Blue Sofa Set",
        category: "Sofas",
        finish: "Velvet Upholstery • Designer Finish",
        price: 44800,
        oldPrice: 56000,
        badge: "Premium",
        dims: "5-Seater Sofa Set",
        desc: "Elegant premium sofa set with patterned upholstery and matching armchairs.",
        img: "jin.jpeg"
      },
      {
        id: 31,
        title: "Classic Gold Sofa Set",
        category: "Sofas",
        finish: "Gold Upholstery • Carved Frame",
        price: 96000,
        oldPrice: 120000,
        badge: "Luxury",
        dims: "5-Seater Sofa Set",
        desc: "Classic luxury sofa set with detailed golden carving and matching chairs.",
        img: "titli.jpeg"
      },
      {
        id: 32,
        title: "Modern Grey Sofa Set",
        category: "Sofas",
        finish: "Grey Fabric • Contemporary Frame",
        price: 124800,
        oldPrice: 156000,
        badge: null,
        dims: "5-Seater Sofa Set",
        desc: "Comfortable modern sofa set with grey upholstery and spacious seating.",
        img: "tikii.jpeg"
      },
      {
        id: 33,
        title: "Royal Ivory Sofa Set",
        category: "Sofas",
        finish: "Ivory Upholstery • Gold Details",
        price: 112000,
        oldPrice: 140000,
        badge: "Royal",
        dims: "5-Seater Sofa Set",
        desc: "Royal ivory sofa set with ornate detailing and coordinated cushions.",
        img: "side-bras.jpeg"
      },
      {
        id: 34,
        title: "Cream Designer Sofa Set",
        category: "Sofas",
        finish: "Cream Fabric • Designer Frame",
        price: 108800,
        oldPrice: 136000,
        badge: "Designer",
        dims: "7-Seater Sofa Set",
        desc: "Designer cream sofa set with matching chairs and rich layered cushions.",
        img: "bukly-side.jpeg"
      },
      {
        id: 8,
        title: "Apple Bed Set",
        category: "Beds",
        finish: "Solid Sheesham • Honey Walnut",
        price: 333200,
        oldPrice: 416500,
        badge: "Save 12%",
        badgeType: "sale",
        dims: "20\" L × 16\" D × 22\" H (Set of 2)",
        desc: "Elegant carved bed set with upholstered headboard and coordinated bedroom furniture.",
        img: "apple-bed.jpeg"
      },
      {
        id: 9,
        title: "Bay Bedroom Bed",
        category: "Beds",
        finish: "Solid Wood • Antique Gold Finish",
        price: 21760000,
        oldPrice: 272000,
        badge: null,
        dims: "King Size Bed Set",
        desc: "Classic carved bedroom set with coordinated bedside cabinets and dresser.",
        img: "bay.jpeg"
      },
      {
        id: 10,
        title: "Blackberry Bedroom Set",
        category: "Beds",
        finish: "Solid Wood • Gold and Black Finish",
        price: 326400,
        oldPrice: 408000,
        badge: "Premium",
        dims: "King Size Bed Set",
        desc: "Premium bedroom set featuring detailed carving and a large upholstered headboard.",
        img: "blackberry.jpeg"
      },
      {
        id: 11,
        title: "Bras Classic Bed",
        category: "Beds",
        finish: "Solid Wood • Grey Polished Finish",
        price: 2176000,
        oldPrice: 272000,
        badge: null,
        dims: "King Size Bed Set",
        desc: "Traditional carved bed set with matching mirrors and bedside units.",
        img: "bras.jpeg"
      },
      {
        id: 12,
        title: "Brown Fiber Bed Set",
        category: "Beds",
        finish: "Solid Wood • Brown Finish",
        price: 192000,
        oldPrice: 240000,
        badge: null,
        dims: "King Size Bed Set",
        desc: "Comfortable upholstered bed set with stylish storage furniture.",
        img: "brown-fiber.jpeg"
      },
      {
        id: 13,
        title: "Choori Royal Bed",
        category: "Beds",
        finish: "Solid Wood • Walnut Finish",
        price: 244800,
        oldPrice: 306000,
        badge: null,
        dims: "Double Size Bed Set",
        desc: "Warm wooden bed set with a modern headboard and matching bedroom storage.",
        img: "choori.jpeg"
      },
      {
        id: 14,
        title: "Ghazi Royal Bed Set",
        category: "Beds",
        finish: "Solid Wood • Gold and Ivory Finish",
        price: 217600,
        oldPrice: 272000,
        badge: "Signature",
        dims: "King Size Bed Set",
        desc: "Signature gold and ivory bed set with carved mirrors and bedside cabinets.",
        img: "ghazi.jpeg"
      },
      {
        id: 15,
        title: "Gormy Luxury Bed",
        category: "Beds",
        finish: "Solid Wood • Silver and Gold Finish",
        price: 217600,
        oldPrice: 272000,
        badge: "Luxury",
        dims: "King Size Bed Set",
        desc: "Luxury carved bed set with a complete matching bedroom collection.",
        img: "gormy.jpeg"
      },
      {
        id: 16,
        title: "Mode Modern Bed",
        category: "Beds",
        finish: "Solid Wood • Walnut Finish",
        price: 306000,
        oldPrice: 382500,
        badge: null,
        dims: "King Size Bed Set",
        desc: "Modern wood bed set with upholstered details and coordinated bedside tables.",
        img: "mode.jpeg"
      },
      {
        id: 17,
        title: "Mraod Bedroom Set",
        category: "Beds",
        finish: "Solid Wood • Antique Brown Finish",
        price: 367200,
        oldPrice: 459000,
        badge: null,
        dims: "King Size Bed Set",
        desc: "Antique-style bed set with detailed carving and a spacious headboard.",
        img: "mraod.jpeg"
      },
      {
        id: 18,
        title: "Pattang Designer Bed",
        category: "Beds",
        finish: "Solid Wood • Blue and Gold Finish",
        price: 244800,
        oldPrice: 306000,
        badge: "Designer",
        dims: "King Size Bed Set",
        desc: "Designer bedroom set with blue upholstery and an ornate carved frame.",
        img: "pattang.jpeg"
      },
      {
        id: 19,
        title: "Puff Royal Bed",
        category: "Beds",
        finish: "Solid Wood • Gold and Red Finish",
        price: 224400,
        oldPrice: 280500,
        badge: null,
        dims: "King Size Bed Set",
        desc: "Royal upholstered bed set with decorative mirrors and bedside cabinets.",
        img: "puff.jpeg"
      },
      {
        id: 20,
        title: "Ring Walnut Bed",
        category: "Beds",
        finish: "Solid Wood • Walnut Finish",
        price: 312800,
        oldPrice: 391000,
        badge: null,
        dims: "King Size Bed Set",
        desc: "Carved walnut bed set with matching dresser and bedside units.",
        img: "ring.jpeg"
      },
      {
        id: 21,
        title: "Takoor Classic Bed",
        category: "Beds",
        finish: "Solid Wood • Gold and Ivory Finish",
        price: 251600,
        oldPrice: 314500,
        badge: null,
        dims: "King Size Bed Set",
        desc: "Classic carved bed set with upholstered headboard and elegant finishing.",
        img: "takoor.jpeg"
      },
      {
        id: 22,
        title: "Turkish Luxury Bed",
        category: "Beds",
        finish: "Solid Wood • Black and Gold Finish",
        price: 217600,
        oldPrice: 272000,
        badge: "Luxury",
        dims: "King Size Bed Set",
        desc: "Luxury Turkish-inspired bed set with dramatic high headboard and carving.",
        img: "turkish.jpeg"
      },
      {
        id: 23,
        title: "Zewar Royal Bedroom",
        category: "Beds",
        finish: "Solid Wood • Blue and Gold Finish",
        price: 340000,
        oldPrice: 425000,
        badge: "Premium",
        dims: "King Size Bed Set",
        desc: "Royal bedroom set with carved frame, blue upholstery, and matching furniture.",
        img: "zewar.jpeg"
      }
    ].concat(EXTRA_PRODUCTS);

    let state = {
      category: "All",
      search: "",
      sort: "featured",
      cart: JSON.parse(localStorage.getItem("adnan_wood_cart") || "[]"),
      activeQuickViewId: null
    };

    const FREE_SHIPPING_THRESHOLD = 75000;

    function formatPKR(amount) {
      const locale = currentLanguage === "ur" ? "ur-PK" : currentLanguage === "ar" ? "ar-PK" : "en-US";
      return "PKR " + Number(amount).toLocaleString(locale);
    }

    function showToast(msg) {
      const toast = document.getElementById("toast");
      toast.textContent = msg;
      toast.classList.add("show");
      clearTimeout(window._toastTimer);
      window._toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
    }

    function saveCart() {
      localStorage.setItem("adnan_wood_cart", JSON.stringify(state.cart));
      renderCart();
    }

    function renderCategories() {
      const grid = document.getElementById("categoryGrid");
      grid.innerHTML = CATEGORIES.map(cat => `
        <div class="category-card" onclick="selectCategory('${cat.name}')">
          <div class="category-img-wrap">
            <img src="${cat.img}" alt="${t(cat.labelKey)}" width="800" height="600" loading="lazy" decoding="async" />
          </div>
          <div class="category-title">${t(cat.labelKey)}</div>
          <div class="category-count">${t(`designCount_${cat.name}`, { count: Number.parseInt(cat.count, 10) })}</div>
        </div>
      `).join("");
    }

    function getFilteredProducts() {
      let list = PRODUCTS.filter(item => {
        const matchesCat = state.category === "All" || item.category === state.category;
        const q = state.search.trim().toLowerCase();
        const matchesSearch = !q ||
          item.title.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.finish.toLowerCase().includes(q) ||
          item.desc.toLowerCase().includes(q) ||
          item.dims.toLowerCase().includes(q);
        return matchesCat && matchesSearch;
      });

      if (state.sort === "price-asc") list.sort((a, b) => a.price - b.price);
      if (state.sort === "price-desc") list.sort((a, b) => b.price - a.price);
      if (state.sort === "name-asc") list.sort((a, b) => a.title.localeCompare(b.title));

      return list;
    }

    function renderProducts() {
      const grid = document.getElementById("productsGrid");
      const countEl = document.getElementById("resultCount");
      const headingEl = document.getElementById("catalogHeading");

      headingEl.textContent = state.category === "All"
        ? t("allSolidWoodFurniture")
        : t("categoryCollection", { category: t(`categoryName_${state.category}`) });

      const filtered = getFilteredProducts();
      countEl.textContent = t("showingPieces", { count: filtered.length });

      if (filtered.length === 0) {
        grid.innerHTML = `
          <div style="grid-column: 1 / -1; text-align: center; padding: 48px 16px; background: var(--bg-surface); border: 1px solid var(--border); border-radius: var(--radius-md);">
            <p style="font-size: 16px; font-weight: 600; margin-bottom: 8px;">${t("noFurnitureMatches")}</p>
            <p style="color: var(--text-muted); font-size: 13.5px; margin-bottom: 16px;">${t("tryOtherFilters")}</p>
            <button class="btn-primary" onclick="resetFilters()">${t("resetFilters")}</button>
          </div>
        `;
        return;
      }

      grid.innerHTML = filtered.map(item => `
        <article class="product-card">
          ${item.badge ? `<span class="product-badge ${item.badgeType || ""}">${item.badge}</span>` : ""}
          <div class="product-img">
            <img src="${item.img}" alt="${item.title}" width="800" height="600" loading="lazy" decoding="async" />
          </div>
          <div class="product-body">
            <div class="product-meta">${t(`categoryName_${item.category}`)}</div>
            <h3 class="product-title">${item.title}</h3>
            <div class="product-finish">${item.finish}</div>
            <div class="product-price-row">
              <span class="price-current">${formatPKR(item.price)}</span>
              ${item.oldPrice ? `<span class="price-old">${formatPKR(item.oldPrice)}</span>` : ""}
            </div>
            <div class="product-actions">
              <button class="add-cart-btn" onclick="addToCart(${item.id})">${t("addToCart")}</button>
              <button class="quick-view-btn" onclick="openQuickView(${item.id})" title="${t("quickView")}">${t("view")}</button>
              <a class="whatsapp-btn" href="${getWhatsAppProductUrl(item)}" target="_blank" rel="noopener noreferrer" aria-label="${t("askAboutProduct", { product: item.title })}">
                ${t("whatsApp")}
              </a>
            </div>
          </div>
        </article>
      `).join("");
    }

    function selectCategory(cat) {
      state.category = cat;
      document.querySelectorAll("#filterPills .pill-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.category === cat);
      });
      document.querySelectorAll("#navCategoryList .nav-link").forEach(link => {
        if (link.dataset.category) {
          link.classList.toggle("active", link.dataset.category === cat);
        }
      });
      renderProducts();
    }

    function resetFilters() {
      state.category = "All";
      state.search = "";
      state.sort = "featured";
      document.getElementById("sortSelect").value = "featured";
      selectCategory("All");
    }

    function addToCart(productId) {
      const product = PRODUCTS.find(p => p.id === productId);
      if (!product) return;
      const existing = state.cart.find(c => c.id === productId);
      if (existing) {
        existing.qty += 1;
      } else {
        state.cart.push({ ...product, qty: 1 });
      }
      saveCart();
      showToast(t("addedToCart", { product: product.title }));
    }

    function updateQty(productId, delta) {
      const item = state.cart.find(c => c.id === productId);
      if (!item) return;
      item.qty += delta;
      if (item.qty <= 0) {
        state.cart = state.cart.filter(c => c.id !== productId);
      }
      saveCart();
    }

    function renderCart() {
      const container = document.getElementById("cartItemsContainer");
      const subtotalEl = document.getElementById("cartSubtotal");
      const countEl = document.getElementById("cartCount");
      const shipEl = document.getElementById("shippingProgress");

      const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
      const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);

      countEl.textContent = totalQty;
      subtotalEl.textContent = formatPKR(subtotal);

      if (subtotal >= FREE_SHIPPING_THRESHOLD) {
        shipEl.innerHTML = `🎉 ${t("unlockedDelivery")}`;
      } else {
        const remaining = FREE_SHIPPING_THRESHOLD - subtotal;
        shipEl.innerHTML = `${t("addMoreForDelivery", { amount: formatPKR(remaining) })}`;
      }

      if (state.cart.length === 0) {
        container.innerHTML = `
          <div style="text-align:center; padding: 48px 12px; color: var(--text-muted);">
            <p style="font-size: 15px; font-weight: 600; color: var(--text-main); margin-bottom: 6px;">${t("cartEmpty")}</p>
            <p style="font-size: 13px;">${t("cartEmptyDescription")}</p>
          </div>
        `;
        return;
      }

      container.innerHTML = state.cart.map(item => `
        <div class="cart-item">
          <img src="${item.img}" alt="${item.title}" width="72" height="72" loading="lazy" decoding="async" />
          <div>
            <div style="font-weight: 700; font-size: 14px; color: var(--text-main);">${item.title}</div>
            <div style="font-size: 12px; color: var(--text-muted);">${formatPKR(item.price)} each</div>
            <div style="display:flex; align-items:center; justify-content:space-between; margin-top:4px;">
              <div class="qty-controls">
                <button onclick="updateQty(${item.id}, -1)">−</button>
                <span>${item.qty}</span>
                <button onclick="updateQty(${item.id}, 1)">+</button>
              </div>
              <span style="font-weight: 700; font-size: 13.5px; margin-top: 8px;">${formatPKR(item.price * item.qty)}</span>
            </div>
          </div>
        </div>
      `).join("");
    }

    // Drawer & Modal Controls
    const backdrop = document.getElementById("backdrop");
    const cartDrawer = document.getElementById("cartDrawer");
    const qvModal = document.getElementById("quickViewModal");

    function openCart() {
      backdrop.classList.add("open");
      cartDrawer.classList.add("open");
    }

    function closeAllOverlays() {
      backdrop.classList.remove("open");
      cartDrawer.classList.remove("open");
      qvModal.classList.remove("open");
      document.getElementById("articleModal").classList.remove("open");
    }

    function openQuickView(id) {
      const p = PRODUCTS.find(item => item.id === id);
      if (!p) return;
      state.activeQuickViewId = p.id;
      document.getElementById("qvImg").src = p.img;
      document.getElementById("qvImg").alt = p.title;
      document.getElementById("qvCategory").textContent = t(`categoryName_${p.category}`);
      document.getElementById("qvTitle").textContent = p.title;
      document.getElementById("qvFinish").textContent = p.finish;
      document.getElementById("qvPrice").textContent = formatPKR(p.price);
      document.getElementById("qvOldPrice").textContent = p.oldPrice ? formatPKR(p.oldPrice) : "";
      document.getElementById("qvDesc").textContent = p.desc;
      document.getElementById("qvDims").textContent = t("dimensions", { dimensions: p.dims });
      document.getElementById("qvWhatsApp").href = getWhatsAppProductUrl(p);

      backdrop.classList.add("open");
      qvModal.classList.add("open");
    }

    document.getElementById("openCartBtn").addEventListener("click", openCart);
    document.getElementById("closeCartBtn").addEventListener("click", closeAllOverlays);
    document.getElementById("closeQvBtn").addEventListener("click", closeAllOverlays);
    backdrop.addEventListener("click", closeAllOverlays);

    const articles = {
      "bed-guide": { kicker: "bedroomGuide", title: "bedGuideTitle", content: "bedGuideContent" },
      "dining-guide": { kicker: "diningGuide", title: "diningGuideTitle", content: "diningGuideContent" },
      "care-guide": { kicker: "woodCare", title: "careGuideTitle", content: "careGuideContent" }
    };

    document.querySelectorAll("[data-article]").forEach(button => {
      button.addEventListener("click", () => {
        const article = articles[button.dataset.article];
        if (!article) return;
        document.getElementById("articleModalKicker").textContent = t(article.kicker);
        document.getElementById("articleModalTitle").textContent = t(article.title);
        document.getElementById("articleModalContent").textContent = t(article.content);
        backdrop.classList.add("open");
        document.getElementById("articleModal").classList.add("open");
      });
    });

    document.getElementById("closeArticleModal").addEventListener("click", closeAllOverlays);

    document.getElementById("qvAddBtn").addEventListener("click", () => {
      if (state.activeQuickViewId) {
        addToCart(state.activeQuickViewId);
        closeAllOverlays();
      }
    });

    document.getElementById("checkoutBtn").addEventListener("click", () => {
      if (state.cart.length === 0) {
        showToast(t("cartAddFirst"));
        return;
      }
      const total = state.cart.reduce((sum, i) => sum + i.price * i.qty, 0);
      closeAllOverlays();
      const lines = state.cart.map(i => `- ${i.title} x${i.qty} (${formatPKR(i.price * i.qty)})`);
      const message = t("orderWhatsAppMessage", { items: lines.join("\n"), total: formatPKR(total) });
      window.open(`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`, "_blank");
    });

    document.getElementById("sortSelect").addEventListener("change", (e) => {
      state.sort = e.target.value;
      renderProducts();
    });

    document.querySelectorAll("#filterPills .pill-btn").forEach(btn => {
      btn.addEventListener("click", () => selectCategory(btn.dataset.category));
    });

    document.querySelectorAll("#navCategoryList .nav-link[data-category]").forEach(link => {
      link.addEventListener("click", () => selectCategory(link.dataset.category));
    });

    // Forms
    document.getElementById("customOrderForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("custName").value.trim();
      const phone = document.getElementById("custPhone").value.trim();
      const category = document.getElementById("custCategory").value;
      const wood = document.getElementById("custWood").value;
      const notes = document.getElementById("custNotes").value.trim() || t("noAdditionalNotes");
      const message = t("customWhatsAppMessage", { name, phone, category, wood, notes });
      document.getElementById("customFormStatus").textContent = t("customFormSuccess", { name });
      window.open(`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`, "_blank");
      e.target.reset();
    });

    document.getElementById("newsletterForm").addEventListener("submit", (e) => {
      e.preventDefault();
      showToast(t("newsletterSuccess"));
      e.target.reset();
    });

    document.getElementById("reviewForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("reviewName").value.trim();
      const rating = Number(document.getElementById("reviewRating").value);
      const text = document.getElementById("reviewText").value.trim();
      const stars = "★".repeat(rating) + "☆".repeat(5 - rating);

      const card = document.createElement("div");
      card.className = "review-card";
      card.innerHTML = `
        <div>
          <div class="stars">${stars}</div>
          <p class="review-text">“${text.replace(/[<>&"]/g, "")}”</p>
        </div>
        <div class="reviewer">
          <strong>${name.replace(/[<>&"]/g, "")}</strong>
          <span>${t("websiteCustomer")}</span>
        </div>
      `;
      document.getElementById("reviewsGrid").prepend(card);
      showToast(t("reviewSuccess"));
      e.target.reset();
    });

    document.getElementById("yearNow").textContent = new Date().getFullYear();

    document.querySelectorAll(".collection-slider").forEach(slider => {
      const slides = Array.from(slider.querySelectorAll(".collection-slide"));
      const dots = slider.querySelector(".collection-dots");
      let current = 0;

      const showSlide = index => {
        current = (index + slides.length) % slides.length;
        slides.forEach((slide, i) => slide.classList.toggle("active", i === current));
        dots.querySelectorAll("button").forEach((item, i) => item.classList.toggle("active", i === current));
      };

      slides.forEach((_, index) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.setAttribute("aria-label", t("showSlide", { number: index + 1 }));
        dot.classList.toggle("active", index === 0);
        dot.addEventListener("click", (event) => {
          event.stopPropagation();
          showSlide(index);
        });
        dots.appendChild(dot);
      });

      [
        { direction: "previous", labelKey: "previousSlide", offset: -1, symbol: "‹" },
        { direction: "next", labelKey: "nextSlide", offset: 1, symbol: "›" }
      ].forEach(control => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = `collection-arrow collection-arrow-${control.direction}`;
        button.dataset.i18nAriaLabel = control.labelKey;
        button.setAttribute("aria-label", t(control.labelKey));
        button.textContent = control.symbol;
        button.addEventListener("click", event => {
          event.stopPropagation();
          showSlide(current + control.offset);
        });
        slider.appendChild(button);
      });

      slider.addEventListener("click", () => {
        selectCategory(slider.dataset.category);
        document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
      });

      setInterval(() => {
        showSlide(current + 1);
      }, 3500);
    });

    const themeToggle = document.getElementById("themeToggle");

    function applyTheme(theme) {
      document.documentElement.dataset.theme = theme;
      localStorage.setItem("adnan_theme_v2", theme);
      themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
      themeToggle.setAttribute("aria-label", t(theme === "dark" ? "switchToLight" : "switchToDark"));
      themeToggle.title = t(theme === "dark" ? "lightTheme" : "darkTheme");
      document.getElementById("themeColorMeta").setAttribute("content", theme === "dark" ? "#15110A" : "#FBF7EC");
    }

    applyTheme(document.documentElement.dataset.theme || "light");
    themeToggle.addEventListener("click", () => {
      applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
    });
    document.getElementById("languageSelect").addEventListener("change", event => {
      loadLanguage(event.target.value).catch(error => {
        console.error("Could not change language:", error);
        showToast(t("languageLoadError"));
      });
    });

    const mobileNavToggle = document.getElementById("mobileNavToggle");
    const siteHeader = document.querySelector("header");

    function setMobileNavOpen(isOpen) {
      siteHeader.classList.toggle("mobile-nav-open", isOpen);
      mobileNavToggle.setAttribute("aria-expanded", String(isOpen));
      mobileNavToggle.dataset.i18nAriaLabel = isOpen ? "closeMenu" : "openMenu";
      mobileNavToggle.setAttribute("aria-label", t(mobileNavToggle.dataset.i18nAriaLabel));
    }

    mobileNavToggle.addEventListener("click", () => {
      setMobileNavOpen(mobileNavToggle.getAttribute("aria-expanded") !== "true");
    });

    document.querySelectorAll("#navCategoryList a").forEach(link => {
      link.addEventListener("click", () => setMobileNavOpen(false));
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && mobileNavToggle.getAttribute("aria-expanded") === "true") {
        setMobileNavOpen(false);
        mobileNavToggle.focus();
      }
    });

    // Initial Render
    renderCategories();
    renderProducts();
    renderCart();
    loadLanguage(currentLanguage).catch(error => {
      console.error("Could not initialize translations:", error);
      showToast(t("translationsLoadError"));
    });

    function setupGlassSpotlights() {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const targets = document.querySelectorAll(
        ".category-card, .product-card, .icon-btn, .pill-btn, .filter-toolbar, " +
        ".custom-card, .review-card, .trust-item, .collection-slider"
      );

      targets.forEach(target => target.classList.add("glass-spotlight"));

      function trackSpotlight(target) {
        if (target.dataset.spotlightReady) return;
        target.dataset.spotlightReady = "true";
        let frame = 0;

        target.addEventListener("pointermove", event => {
          if (frame) cancelAnimationFrame(frame);
          frame = requestAnimationFrame(() => {
            const rect = target.getBoundingClientRect();
            target.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
            target.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
            frame = 0;
          });
        });

        target.addEventListener("pointerleave", () => {
          target.style.setProperty("--spot-x", "50%");
          target.style.setProperty("--spot-y", "50%");
        });
      }

      const observer = new MutationObserver(() => {
        document.querySelectorAll(".category-card, .product-card")
          .forEach(target => {
            target.classList.add("glass-spotlight");
            trackSpotlight(target);
          });
      });
      observer.observe(document.getElementById("productsGrid"), { childList: true });
      observer.observe(document.getElementById("categoryGrid"), { childList: true });

      document.querySelectorAll(".glass-spotlight").forEach(target => {
        trackSpotlight(target);
      });
    }

    setupGlassSpotlights();

    const revealElements = document.querySelectorAll("section, .article-card");
    revealElements.forEach(element => element.classList.add("reveal"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      revealElements.forEach(element => element.classList.add("visible"));
    } else {
      const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      revealElements.forEach(element => revealObserver.observe(element));
    }
