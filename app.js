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
        count: "39 Designs",
        img: "bed-fullgolden.jpeg"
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
        img: "single-jhola.jpeg"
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
        "anda-sofa.jpeg","bazofitting-sofa.jpeg","bazuphati-sofa.jpeg","brownkashti-sofa.jpeg",
        "bubble-sofa.jpeg","choti-hawkiL-sofa.jpeg","devan.jpeg",
        "hawki-sofa.jpeg","kashti-sofa .jpeg","L-tachure-sofa.jpeg","muchtaj-sofa.jpeg",
        "seti-sofa.jpeg","sidadaba-sofa.jpeg","sidebox-sofa.jpeg","sidespace-sofa.jpeg",
        "sofa-cumbed.jpeg","7black-sofa.jpeg","7seater-sofa.jpeg","7seatergoll-sofa.jpeg",
        "belly-sofa.jpeg","doubleD.jpeg","goobary-sofa.jpeg","laam-l-sofa.jpeg","laam-sofa.jpeg"
      ],
      "Beds": [
        "10polished-bed.jpeg","3polishblack-bed.jpeg","3poshish-bed.jpeg","bed-fullgolden.jpeg",
        "brownchanyoti-bed.jpeg","brownposhish-bed.jpeg","dilljally-bed.jpeg","dillseti-bed.jpeg",
        "dressing-bed.jpeg","egg-bed.jpeg","football-bed.jpeg","footballturkish-bed.jpeg",
        "goldenturkish-bed.jpg","gollturkish-bed.jpeg","kingri-bed.jpeg","shahi-bed.jpeg",
        "turkish-brown-bed.jpeg","turkishdiamond-bed.jpeg",
        "vpolish-bed.jpeg","white-bed.jpeg","whitelite-bed.jpeg","blackpolish-bed.jpeg",
        "bras-bed.jpeg","dillseti-bed (2).jpeg",
        "WhatsApp Image 2026-12-21 at 1.34.37 AM.jpeg",
        "WhatsApp Image 2026-12-21 at 1.34.39 AM.jpeg",
        "WhatsApp Image 2026-12-21 at 1.34.40 AM.jpeg",
        "WhatsApp Image 2026-12-21 at 1.34.41 AM (1).jpeg",
        "WhatsApp Image 2026-12-21 at 1.34.41 AM.jpeg",
        "WhatsApp Image 2026-12-21 at 1.34.42 AM.jpeg",
        "WhatsApp Image 2026-12-21 at 1.34.44 AM.jpeg",
        "WhatsApp Image 2026-12-21 at 1.34.45 AM (1).jpeg",
        "WhatsApp Image 2026-12-21 at 1.34.45 AM.jpeg",
        "WhatsApp Image 2026-12-21 at 1.34.46 AM (1).jpeg",
        "WhatsApp Image 2026-12-21 at 1.34.46 AM.jpeg",
        "WhatsApp Image 2026-12-21 at 1.34.47 AM.jpeg",
        "WhatsApp Image 2026-12-21 at 1.34.50 AM (1).jpeg",
        "WhatsApp Image 2026-12-21 at 1.34.50 AM.jpeg"
      ],
      "Dining": [
        "4chairs-dining.jpeg","6chair-dinig.jpeg","8chair-fiberdining.jpeg",
        "8chanyoti-dining.jpeg","akhroot-dining.jpeg","chanyot-dining.jpeg",
        "WhatsApp Image 2026-12-21 at 1.34.11 AM.jpeg",
        "WhatsApp Image 2026-12-21 at 1.34.12 AM.jpeg",
        "WhatsApp Image 2026-12-21 at 1.34.13 AM (1).jpeg",
        "WhatsApp Image 2026-12-21 at 1.34.13 AM.jpeg",
        "WhatsApp Image 2026-12-21 at 1.34.14 AM.jpeg",
        "WhatsApp Image 2026-12-21 at 1.34.16 AM.jpeg",
        "WhatsApp Image 2026-12-21 at 1.34.17 AM (1).jpeg",
        "WhatsApp Image 2026-12-21 at 1.34.17 AM.jpeg",
        "WhatsApp Image 2026-12-21 at 1.34.20 AM.jpeg",
        "WhatsApp Image 2026-12-21 at 1.34.31 AM.jpeg"
      ],
      "Chairs": [
        "goldenmotif-chair.jpeg","highbig-chair.jpeg","black-mootif-chair.jpeg",
        "chanyotigold-chairs.jpeg","fiber-chir.jpeg","goldenfiber-chair.jpeg",
        "mooda-chairs.jpeg","round-chair.jpeg"
      ],
      "Tables": [
        "center-table.jpeg","table2.jpeg","table3.jpeg","table4.jpeg","table5.jpeg",
        "table6.jpeg","table9.jpeg","brown-table.jpeg","3.5-table.jpeg",
        "goldsquare-table.jpeg","round-tableset.jpeg","square-table.jpeg","tea-troli.jpeg",
        "WhatsApp Image 2026-12-21 at 1.34.05 AM.jpeg",
        "WhatsApp Image 2026-12-21 at 1.34.06 AM.jpeg",
        "WhatsApp Image 2026-12-21 at 1.34.38 AM.jpeg",
        "WhatsApp Image 2026-12-21 at 1.34.39 AM (1).jpeg",
        "WhatsApp Image 2026-12-21 at 1.34.48 AM (1).jpeg",
        "WhatsApp Image 2026-12-21 at 1.34.48 AM (2).jpeg",
        "WhatsApp Image 2026-12-21 at 1.34.48 AM.jpeg",
        "WhatsApp Image 2026-12-21 at 1.34.49 AM (1).jpeg",
        "WhatsApp Image 2026-12-21 at 1.34.49 AM.jpeg"
      ],
      "Jhola": [
        "single-jhola.jpeg","chanyoti-jhola.jpeg"
      ],
      "Other": [
        "2door-almari.jpeg","2door-white-showcase.jpeg","3door white.jpeg",
        "blackshow-case.jpeg","corner-caige.jpeg","selfie-mirror.jpeg","side-bras.jpeg",
        "2door-cupboard.jpeg","2door-golden-cupboard.jpeg","2doorpolish-cupboard.jpeg",
        "3doorpolish-cupboard.jpeg","baby-cupboard.jpeg","fiber-seti.jpeg",
        "golgen-ironstand.jpeg","iron-stand.jpeg"
      ]
    };

    // Set each product's customer-facing price here (PKR).
    const PRODUCT_BASE_PRICES = {
      "7black-sofa.jpeg": 176000,
      "7seater-sofa.jpeg": 181000,
      "7seatergoll-sofa.jpeg": 186000,
      "anda-sofa.jpeg": 96000,
      "bazofitting-sofa.jpeg": 101000,
      "bazuphati-sofa.jpeg": 106000,
      "belly-sofa.jpeg": 191000,
      "brownkashti-sofa.jpeg": 156000,
      "bubble-sofa.jpeg": 121000,
      "bukly-sofa.jpeg": 136000,
      "choti-hawkiL-sofa.jpeg": 126000,
      "devan.jpeg": 131000,
      "double-bazu.jpeg": 130000,
      "doubleD.jpeg": 196000,
      "gody.jpeg": 66000,
      "goobary-sofa.jpeg": 201000,
      "hawki-sofa.jpeg": 136000,
      "jin.jpeg": 56000,
      "kashti-sofa .jpeg": 141000,
      "L-tachure-sofa.jpeg": 120000,
      "laam-l-sofa.jpeg": 206000,
      "laam-sofa.jpeg": 211000,
      "muchtaj-sofa.jpeg": 151000,
      "seti-sofa.jpeg": 156000,
      "sidadaba-sofa.jpeg": 161000,
      "side-bras.jpeg": 140000,
      "sidebox-sofa.jpeg": 166000,
      "sidespace-sofa.jpeg": 171000,
      "sofa-cumbed.jpeg": 176000,
      "titli.jpeg": 120000,
      "white-set.jpeg": 135000,
      "10polished-bed.jpeg": 230000,
      "3polishblack-bed.jpeg": 272000,
      "3poshish-bed.jpeg": 265000,
      "apple-bed.jpeg": 416500,
      "bay.jpeg": 272000,
      "bed-fullgolden.jpeg": 112000,
      "blackberry.jpeg": 408000,
      "blackpolish-bed.jpeg": 393600,
      "bras-bed.jpeg": 401600,
      "bras.jpeg": 272000,
      "brown-fiber.jpeg": 240000,
      "brownchanyoti-bed.jpeg": 459000,
      "brownposhish-bed.jpeg": 280000,
      "choori.jpeg": 306000,
      "dilljally-bed.jpeg": 306000,
      "dillseti-bed (2).jpeg": 409600,
      "dillseti-bed.jpeg": 280500,
      "dressing-bed.jpeg": 235000,
      "egg-bed.jpeg": 345000,
      "football-bed.jpeg": 255000,
      "footballturkish-bed.jpeg": 305000,
      "ghazi.jpeg": 272000,
      "goldenturkish-bed.jpg": 272000,
      "gollturkish-bed.jpeg": 270000,
      "kingri-bed.jpeg": 410000,
      "shahi-bed.jpeg": 290000,
      "turkish-brown-bed.jpeg": 382500,
      "turkishdiamond-bed.jpeg": 314500,
      "vpolish-bed.jpeg": 391000,
      "white-bed.jpeg": 215000,
      "whitelite-bed.jpeg": 225000,
      "zewar.jpeg": 425000,
      "4chairs-dining.jpeg": 120000,
      "6chair-dinig.jpeg": 110000,
      "8chair-fiberdining.jpeg": 136000,
      "8chanyoti-dining.jpeg": 30000,
      "akhroot-dining.jpeg": 154000,
      "chanyot-dining.jpeg": 260000,
      "black-mootif-chair.jpeg": 31000,
      "chanyotigold-chairs.jpeg": 34500,
      "fiber-chir.jpeg": 38000,
      "goldenfiber-chair.jpeg": 41500,
      "goldenmotif-chair.jpeg": 24000,
      "highbig-chair.jpeg": 27500,
      "mooda-chairs.jpeg": 45000,
      "round-chair.jpeg": 48500,
      "3.5-table.jpeg": 52000,
      "brown-table.jpeg": 48500,
      "center-table.jpeg": 24000,
      "goldsquare-table.jpeg": 55500,
      "round-tableset.jpeg": 59000,
      "square-table.jpeg": 62500,
      "table2.jpeg": 27500,
      "table3.jpeg": 31000,
      "table4.jpeg": 34500,
      "table5.jpeg": 38000,
      "table6.jpeg": 41500,
      "table9.jpeg": 45000,
      "tea-troli.jpeg": 66000,
      "chanyoti-jhola.jpeg": 27500,
      "single-jhola.jpeg": 24000,
      "2door-almari.jpeg": 24000,
      "2door-cupboard.jpeg": 48500,
      "2door-golden-cupboard.jpeg": 52000,
      "2door-white-showcase.jpeg": 27500,
      "2doorpolish-cupboard.jpeg": 55500,
      "3door white.jpeg": 31000,
      "3doorpolish-cupboard.jpeg": 59000,
      "baby-cupboard.jpeg": 62500,
      "blackshow-case.jpeg": 34500,
      "corner-caige.jpeg": 38000,
      "fiber-seti.jpeg": 66000,
      "golgen-ironstand.jpeg": 69500,
      "iron-stand.jpeg": 73000,
      "selfie-mirror.jpeg": 41500,
      "WhatsApp Image 2026-12-21 at 1.34.05 AM.jpeg": 24000,
      "WhatsApp Image 2026-12-21 at 1.34.06 AM.jpeg": 27500,
      "WhatsApp Image 2026-12-21 at 1.34.11 AM.jpeg": 260000,
      "WhatsApp Image 2026-12-21 at 1.34.12 AM.jpeg": 260000,
      "WhatsApp Image 2026-12-21 at 1.34.13 AM (1).jpeg": 260000,
      "WhatsApp Image 2026-12-21 at 1.34.13 AM.jpeg": 260000,
      "WhatsApp Image 2026-12-21 at 1.34.14 AM.jpeg": 260000,
      "WhatsApp Image 2026-12-21 at 1.34.16 AM.jpeg": 300000,
      "WhatsApp Image 2026-12-21 at 1.34.17 AM (1).jpeg": 300000,
      "WhatsApp Image 2026-12-21 at 1.34.17 AM.jpeg": 300000,
      "WhatsApp Image 2026-12-21 at 1.34.20 AM.jpeg": 300000,
      "WhatsApp Image 2026-12-21 at 1.34.31 AM.jpeg": 300000,
      "WhatsApp Image 2026-12-21 at 1.34.37 AM.jpeg": 350000,
      "WhatsApp Image 2026-12-21 at 1.34.38 AM.jpeg": 45000,
      "WhatsApp Image 2026-12-21 at 1.34.39 AM (1).jpeg": 65000,
      "WhatsApp Image 2026-12-21 at 1.34.39 AM.jpeg": 350000,
      "WhatsApp Image 2026-12-21 at 1.34.40 AM.jpeg": 390000,
      "WhatsApp Image 2026-12-21 at 1.34.41 AM (1).jpeg": 390000,
      "WhatsApp Image 2026-12-21 at 1.34.41 AM.jpeg": 390000,
      "WhatsApp Image 2026-12-21 at 1.34.42 AM.jpeg": 390000,
      "WhatsApp Image 2026-12-21 at 1.34.44 AM.jpeg": 390000,
      "WhatsApp Image 2026-12-21 at 1.34.45 AM (1).jpeg": 350000,
      "WhatsApp Image 2026-12-21 at 1.34.45 AM.jpeg": 350000,
      "WhatsApp Image 2026-12-21 at 1.34.46 AM (1).jpeg": 350000,
      "WhatsApp Image 2026-12-21 at 1.34.46 AM.jpeg": 350000,
      "WhatsApp Image 2026-12-21 at 1.34.47 AM.jpeg": 350000,
      "WhatsApp Image 2026-12-21 at 1.34.48 AM (1).jpeg": 60000,
      "WhatsApp Image 2026-12-21 at 1.34.48 AM (2).jpeg": 60000,
      "WhatsApp Image 2026-12-21 at 1.34.48 AM.jpeg": 120000,
      "WhatsApp Image 2026-12-21 at 1.34.49 AM (1).jpeg": 60000,
      "WhatsApp Image 2026-12-21 at 1.34.49 AM.jpeg": 120000,
      "WhatsApp Image 2026-12-21 at 1.34.50 AM (1).jpeg": 250000,
      "WhatsApp Image 2026-12-21 at 1.34.50 AM.jpeg": 250000
    };

    function makeExtraProducts(featuredProducts) {
      let id = 100;
      const usedImages = new Set(featuredProducts.map(product => product.img));
      return Object.entries(EXTRA_PRODUCT_IMAGES).flatMap(([category, images]) =>
        images.flatMap((img, index) => {
          if (usedImages.has(img)) return [];
          usedImages.add(img);
          const nameSets = {
            "Sofas": ["Signature Five-Seater Sofa Set","Royal Seven-Seater Sofa Set","Luxury L-Shape Sofa","Designer Corner Sofa","Classic Three-Seater Sofa","Premium Lounge Sofa","Executive Sofa Set","Modern Living Room Sofa","Traditional Wooden Sofa","Artisan Upholstered Sofa","Contemporary Arm Sofa","Signature Corner Lounge","Royal Solid Wood Sofa","Classic Gold Sofa","Luxury Cream Sofa","Modern Recliner-Style Sofa","Elegant Cushion Sofa","Comfort Lounge Set","Diamond-Tufted Sofa","Handcrafted Double-Sofa","Imperial Sofa Collection","Classic Devan Sofa","Designer Sofa Cumbed","Ivory Lounge Sofa","Crescent Sofa Set","Premium Carved Sofa","Modern Blue Sofa","Heritage Sofa Suite","Classic Lounge Sofa"],
            "Beds": ["Royal Walnut Bed","Premium Master Bed","Designer Bedroom Set","Signature Golden Bed","10 Poshish Bed","3 Poshish Bed","Black Polish Bed","Brown Poshish Bed","Chanyoti Bed","Dillseti Bed","Egg Design Bed","Football Bed","Football Turkish Bed","Golden Turkish Bed","Goll Turkish Bed","Kingri Bed","Mumtaz Bed","Shahi Bed","Turkish Bed","Turkish Brown Bed","White Bed","White Lite Bed"],
            "Dining": ["Classic Four-Seater Dining Set","Luxury Six-Seater Dining Set","Modern Eight-Seater Dining Set","Traditional Chanyoti Dining Set","Royal Walnut Dining Set","Signature Sheesham Dining Set","Round Family Dining Set"],
            "Chairs": ["Premium Carved Chair","Modern Accent Chair","Golden Upholstered Chair","Royal Motif Chair","Luxury Highback Chair","Designer Lounge Chair","Classic Round Chair"],
            "Tables": ["Designer Center Table","Classic Wood Table","Modern Side Table","Premium Tea Table","Luxury Console Table","Signature Coffee Table","Traditional Dining Table","Contemporary Table Set","Royal Center Table","Handcrafted Side Table","Modern Net Set Table","Classic Tea Trolley","Designer Round Table","Luxury Accent Table"],
            "Jhola": ["Traditional Chanyoti Jhola","Classic Wooden Jhola"],
            "Other": ["Two-Door Wooden Almari","Classic Cupboard","Golden Carved Cupboard","Polished Two-Door Cupboard","Two-Door White Showcase","Three-Door Wooden Almari","Polished Three-Door Cupboard","Three-Door Showcase","Baby Wooden Cupboard","Designer Black Showcase","Corner Display Cabinet","Fiber Storage Cupboard","Classic Fiber Seti","Gold Iron Stand","Traditional Iron Stand","Designer Wall Mirror","Elegant Side Cabinet"]
          };
          const title = nameSets[category][index] || `Premium ${category} Design ${index + 1}`;
          id += 1;
          return {
            id,
            title,
            category,
            finish: "Solid Wood • Custom Polish",
            price: PRODUCT_BASE_PRICES[img],
            badge: index === 0 ? "New" : null,
            dims: "Custom Size Available",
            desc: `Handcrafted ${category === "Sofas" ? "sofa set" : category === "Beds" ? "bedroom set" : category === "Dining" ? "dining set" : category === "Chairs" ? "chair" : category === "Tables" ? "table" : category === "Jhola" ? "jhola" : "wooden furniture"} with solid wood construction and custom finish options.`,
            img
          };
        })
      );
    }

    // Keep featured product descriptions here; set all prices in PRODUCT_BASE_PRICES above.
    const FEATURED_PRODUCTS = [
      {
        id: 1,
        title: "Heritage 3-Seater Solid Wood Sofa",
        category: "Sofas",
        finish: "Solid Sheesham • Warm Oatmeal Fabric",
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
        badge: "Best Seller",
        dims: "78\" L × 72\" W × 44\" Headboard H",
        desc: "Royal carved bed set with a statement headboard, bedside tables, and matching dresser.",
        img: "bed-fullgolden.jpeg"
      },
      {
        id: 3,
        title: "6-Seater Classic Solid Wood Dining Set",
        category: "Dining",
        finish: "Solid Timber • Hand-Rubbed Teak Tone",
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
        badge: null,
        dims: "60\" Diameter × 30\" H",
        desc: "Round dining set designed for close family meals and a warm traditional interior.",
        img: "8chanyoti-dining.jpeg"
      },
      {
        id: 4,
        title: "Adnan Signature Lounge Armchair",
        category: "Sofas",
        finish: "Solid Wood Frame • Woven Ivory Weave",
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
        badge: "New",
        dims: "78\" L × 34\" D × 31\" H",
        desc: "Modern solid wood sofa with deep cushions and a clean, spacious silhouette.",
        img: "L-tachure-sofa.jpeg"
      },
      {
        id: 25,
        title: "Classic Wooden Lounge Sofa",
        category: "Sofas",
        finish: "Walnut Frame • Beige Fabric",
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
        badge: "Premium",
        dims: "5-Seater Sofa Set",
        desc: "Elegant premium sofa set with patterned upholstery and matching armchairs.",
        img: "jin.jpeg"
      },
      {
        id: 32,
        title: "Modern Grey Sofa Set",
        category: "Sofas",
        finish: "Grey Fabric • Contemporary Frame",
        badge: null,
        dims: "5-Seater Sofa Set",
        desc: "Comfortable modern sofa set with grey upholstery and spacious seating.",
        img: "brownkashti-sofa.jpeg"
      },
      {
        id: 33,
        title: "Royal Ivory Sofa Set",
        category: "Sofas",
        finish: "Ivory Upholstery • Gold Details",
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
        badge: "Designer",
        dims: "7-Seater Sofa Set",
        desc: "Designer cream sofa set with matching chairs and rich layered cushions.",
        img: "bukly-sofa.jpeg"
      },
      {
        id: 8,
        title: "Apple Bed Set",
        category: "Beds",
        finish: "Solid Sheesham • Honey Walnut",
        badge: "Best Seller",
        dims: "20\" L × 16\" D × 22\" H (Set of 2)",
        desc: "Elegant carved bed set with upholstered headboard and coordinated bedroom furniture.",
        img: "apple-bed.jpeg"
      },
      {
        id: 9,
        title: "Bay Bedroom Bed",
        category: "Beds",
        finish: "Solid Wood • Antique Gold Finish",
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
        badge: "Luxury",
        dims: "King Size Bed Set",
        desc: "Luxury carved bed set with a complete matching bedroom collection.",
        img: "3polishblack-bed.jpeg"
      },
      {
        id: 16,
        title: "Mode Modern Bed",
        category: "Beds",
        finish: "Solid Wood • Walnut Finish",
        badge: null,
        dims: "King Size Bed Set",
        desc: "Modern wood bed set with upholstered details and coordinated bedside tables.",
        img: "turkish-brown-bed.jpeg"
      },
      {
        id: 17,
        title: "Mraod Bedroom Set",
        category: "Beds",
        finish: "Solid Wood • Antique Brown Finish",
        badge: null,
        dims: "King Size Bed Set",
        desc: "Antique-style bed set with detailed carving and a spacious headboard.",
        img: "brownchanyoti-bed.jpeg"
      },
      {
        id: 18,
        title: "Pattang Designer Bed",
        category: "Beds",
        finish: "Solid Wood • Blue and Gold Finish",
        badge: "Designer",
        dims: "King Size Bed Set",
        desc: "Designer bedroom set with blue upholstery and an ornate carved frame.",
        img: "dilljally-bed.jpeg"
      },
      {
        id: 19,
        title: "Puff Royal Bed",
        category: "Beds",
        finish: "Solid Wood • Gold and Red Finish",
        badge: null,
        dims: "King Size Bed Set",
        desc: "Royal upholstered bed set with decorative mirrors and bedside cabinets.",
        img: "dillseti-bed.jpeg"
      },
      {
        id: 20,
        title: "Ring Walnut Bed",
        category: "Beds",
        finish: "Solid Wood • Walnut Finish",
        badge: null,
        dims: "King Size Bed Set",
        desc: "Carved walnut bed set with matching dresser and bedside units.",
        img: "vpolish-bed.jpeg"
      },
      {
        id: 21,
        title: "Takoor Classic Bed",
        category: "Beds",
        finish: "Solid Wood • Gold and Ivory Finish",
        badge: null,
        dims: "King Size Bed Set",
        desc: "Classic carved bed set with upholstered headboard and elegant finishing.",
        img: "turkishdiamond-bed.jpeg"
      },
      {
        id: 22,
        title: "Turkish Luxury Bed",
        category: "Beds",
        finish: "Solid Wood • Black and Gold Finish",
        badge: "Luxury",
        dims: "King Size Bed Set",
        desc: "Luxury Turkish-inspired bed set with dramatic high headboard and carving.",
        img: "goldenturkish-bed.jpg"
      },
      {
        id: 23,
        title: "Zewar Royal Bedroom",
        category: "Beds",
        finish: "Solid Wood • Blue and Gold Finish",
        badge: "Premium",
        dims: "King Size Bed Set",
        desc: "Royal bedroom set with carved frame, blue upholstery, and matching furniture.",
        img: "zewar.jpeg"
      }
    ];

    const PRODUCTS = FEATURED_PRODUCTS.concat(makeExtraProducts(FEATURED_PRODUCTS)).map(product => {
      const basePrice = PRODUCT_BASE_PRICES[product.img];
      if (!Number.isFinite(basePrice) || basePrice <= 0) {
        throw new Error(`Missing valid base price for ${product.img}.`);
      }
      return { ...product, price: basePrice };
    });

    let state = {
      category: "All",
      search: "",
      sort: "featured",
      cart: JSON.parse(localStorage.getItem("adnan_wood_cart") || "[]").map(item => {
        const product = PRODUCTS.find(product => product.id === item.id) ||
          PRODUCTS.find(product => product.img === item.img);
        return product ? { ...product, qty: item.qty } : item;
      }),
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

    document.querySelectorAll(".article-card").forEach(card => {
      const image = card.querySelector(".article-image img");
      const removeArticle = () => {
        card.remove();
        if (!document.querySelector(".article-card")) {
          document.getElementById("furniture-guides").hidden = true;
        }
      };

      if (!image || (image.complete && image.naturalWidth === 0)) {
        removeArticle();
      } else {
        image.addEventListener("error", removeArticle, { once: true });
      }
    });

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

    const heroSlides = Array.from(document.querySelectorAll(".hero-slide"));
    const heroDots = document.querySelector(".hero-dots");
    let activeHeroSlide = 0;

    const showHeroSlide = index => {
      activeHeroSlide = (index + heroSlides.length) % heroSlides.length;
      heroSlides.forEach((slide, slideIndex) => {
        slide.classList.toggle("active", slideIndex === activeHeroSlide);
      });
      heroDots.querySelectorAll("button").forEach((dot, dotIndex) => {
        const isActive = dotIndex === activeHeroSlide;
        dot.classList.toggle("active", isActive);
        dot.setAttribute("aria-current", String(isActive));
      });
    };

    heroSlides.forEach((_, index) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", t("showSlide", { number: index + 1 }));
      dot.setAttribute("aria-current", String(index === 0));
      dot.classList.toggle("active", index === 0);
      dot.addEventListener("click", () => showHeroSlide(index));
      heroDots.appendChild(dot);
    });

    document.querySelectorAll("[data-hero-direction]").forEach(button => {
      button.addEventListener("click", () => {
        showHeroSlide(activeHeroSlide + Number(button.dataset.heroDirection));
      });
    });

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const hero = document.querySelector(".hero");
      window.setInterval(() => {
        if (!hero.matches(":hover") && !hero.contains(document.activeElement)) {
          showHeroSlide(activeHeroSlide + 1);
        }
      }, 5000);
    }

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

    const revealElements = document.querySelectorAll("section:not(#furniture-guides)");
    revealElements.forEach(element => element.classList.add("reveal"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      revealElements.forEach(element => element.classList.add("visible"));
    } else {
      const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0, rootMargin: "0px 0px 80px 0px" });
      revealElements.forEach(element => revealObserver.observe(element));
    }