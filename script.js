/* ==========================================================================
   PT. Tomberto Prima Sentosa (PT. TPS) — Main Interactive Script
   - Applies SITE_CONFIG across main page & all 5 property detail pages
   - Bilingual EN / ID toggle (default EN)
   - WhatsApp, Email, Phone & Copy-to-Clipboard interactions
   - Smooth animations & visual effects (no scroll progress bar, zero forced reflow)
   ========================================================================== */

(function () {
  const cfg = window.SITE_CONFIG || {
    brandShort: "PT. TPS",
    brandName: "PT. Tomberto Prima Sentosa",
    agentName: "Thomas Rudy (Director)",
    whatsappNumber: "628127000868",
    phoneDisplay: "+62 812 7000 868",
    email: "rudy25des@gmail.com",
    address:
      "Jl. Orchard Boulevard, Ruko Tunas 2, Blk C No. 2, Batam Centre, Batam, Indonesia",
    defaultLang: "en"
  };

  let currentLang = cfg.defaultLang || "en";
  let toastTimer = null;

  const translations = {
    en: {
      brandTagline: "PT. TPS • Real Estate Agency Batam",
      navOfferings: "Properties We Market",
      navContact: "Contact",
      navCta: "Contact Us",
      crumbHome: "Home",
      heroEyebrow:
        '<span class="dot" aria-hidden="true"></span> Your Trusted Property Partner in Batam, Indonesia',
      heroTitle:
        'Industrial &amp; Factory Property Agency <span class="highlight">in Batam, Indonesia</span>',
      heroLead:
        "<strong>PT. Tomberto Prima Sentosa (PT. TPS)</strong> connects manufacturers, logistics operators, and corporate investors with <strong>Factory Land, Factories, Warehouses, Shophouses, and Corporate Housing</strong> across Batam's strategic industrial zones.",
      btnWa: "WhatsApp Director",
      btnEmail: "Send Email",
      offerKicker: "MOVE IN THE FIELD",
      offerTitle: "Properties We Market in Batam",
      offerSub:
        "Dedicated B2B & industrial real estate brokerage. Select any property category below to view full details and specifications.",
      badgeIndustrial: "Industrial",
      badgeBoth: "Rent & Sale",
      badgeCommercial: "Commercial",
      badgeCorporate: "Corporate",
      cat1Title: "Factory Land",
      cat1Desc:
        "Zoned industrial land parcels ready for factory construction and custom manufacturing developments in Batam FTZ.",
      cat2Title: "Factory",
      cat2Desc:
        "Ready-to-operate manufacturing plants with high-voltage power, heavy floor load, and container-grade access.",
      cat3Title: "Warehouse",
      cat3Desc:
        "Logistics, bonded, and distribution warehouses near Batam's seaports and industrial hubs with 40ft container access.",
      cat4Title: "Shophouse",
      cat4Desc:
        "Multi-story commercial shophouses (ruko) for corporate branch offices, trading showrooms, and operational HQs.",
      cat5Title: "Corporate Housing",
      cat5Desc:
        "Executive residences, expatriate accommodations, and company staff housing near Batam's industrial estates.",
      viewDetails: "View details →",
      offerNote:
        "* PT. Tomberto Prima Sentosa (PT. TPS) operates as an independent real estate agency. Visuals are original representative illustrations.",
      contactKicker: "GET IN TOUCH",
      contactTitle: "Contact PT. Tomberto Prima Sentosa",
      contactSub:
        "Speak directly with our Director for industrial property listings, site visits, and corporate relocation support in Batam.",
      actionChat: "Chat",
      actionCopy: "Copy",
      actionEmail: "Email",
      actionCall: "Call",
      phoneLabel: "Direct Phone",
      officeLabel: "Batam Office",
      formTitle: "Send a Corporate Inquiry",
      formDesc:
        "Share your company's property requirements in Batam, then send directly via WhatsApp or Email.",
      labelName: "Name / Company",
      phName: "e.g., PT Manufacturing Indonesia",
      labelNeed: "Property Category",
      labelMessage: "Required Area, Size & Notes",
      phMessage:
        "e.g., Need 3,000 sqm factory in Batam Centre / Batu Ampar, container access...",
      submitWa: "Send via WhatsApp",
      submitEmail: "Send via Email",
      footerLegal:
        "Real Estate Agency • Batam, Indonesia. All visuals are original non-exclusive illustrations.",

      // Shared Detail Page Labels
      detailOverviewTitle: "Overview",
      detailWhyTitle: "How We Assist You",
      genPoint1:
        "Curated options across Batam's strategic industrial and business areas.",
      genPoint2:
        "Flexible availability matched to your company's required size and budget.",
      genPoint3:
        "Direct site visit arrangement and transparent communication with property owners.",
      stickySub:
        "Contact our Director directly for current availability, locations, and pricing in Batam.",
      otherKicker: "OTHER CATEGORIES",
      otherTitle: "Explore Other Properties in Batam",

      // Factory Land Detail
      flTitle: "Factory Land in Batam",
      flLead:
        "Industrial land options in Batam for factory development, business expansion, and long-term corporate investment.",
      flOverview1:
        "PT. Tomberto Prima Sentosa (PT. TPS) assists companies and investors in finding suitable industrial land across Batam's designated industrial areas. Available sizes, locations, and terms can be tailored to your project plan.",
      stickyTitle: "Inquire About Factory Land",

      // Factory Detail
      facTitle: "Factory in Batam",
      facLead:
        "Ready-to-use industrial factory buildings for rent or sale in Batam to support manufacturing and production operations.",
      facOverview1:
        "PT. Tomberto Prima Sentosa (PT. TPS) connects industrial operators with available factory buildings across Batam—both for lease and purchase—aligned with your company's operational requirements.",
      facStickyTitle: "Inquire About Factory Units",

      // Warehouse Detail
      whTitle: "Warehouse in Batam",
      whLead:
        "Logistics and storage warehouses for rent or sale across Batam to support distribution, import/export, and industrial supply chains.",
      whOverview1:
        "PT. Tomberto Prima Sentosa (PT. TPS) helps businesses source reliable warehouse facilities in Batam for short-term or long-term lease as well as acquisition, suited to your logistics and storage needs.",
      whStickyTitle: "Inquire About Warehouse Units",

      // Shophouse Detail
      shTitle: "Shophouse in Batam",
      shLead:
        "Commercial shophouse (ruko) units in Batam's business districts for corporate branch offices, showrooms, and B2B operations.",
      shOverview1:
        "PT. Tomberto Prima Sentosa (PT. TPS) provides commercial shophouse options for rent and purchase across Batam's business areas—ideal for companies needing accessible office or representative space.",
      shStickyTitle: "Inquire About Shophouses",

      // Housing Detail
      hsTitle: "Corporate Housing in Batam",
      hsLead:
        "Executive and staff housing options in Batam for management, expatriates, and company teams working near industrial areas.",
      hsOverview1:
        "PT. Tomberto Prima Sentosa (PT. TPS) supports industrial and corporate clients in arranging comfortable housing for company directors, engineers, and staff relocating to Batam.",
      hsStickyTitle: "Inquire About Corporate Housing"
    },
    id: {
      brandTagline: "PT. TPS • Agen Properti Batam",
      navOfferings: "Properti yang Dipasarkan",
      navContact: "Kontak",
      navCta: "Hubungi Kami",
      crumbHome: "Beranda",
      heroEyebrow:
        '<span class="dot" aria-hidden="true"></span> Mitra Properti Terpercaya Anda di Batam, Indonesia',
      heroTitle:
        'Agen Properti Pabrik &amp; Industri <span class="highlight">di Batam, Indonesia</span>',
      heroLead:
        "<strong>PT. Tomberto Prima Sentosa (PT. TPS)</strong> menghubungkan perusahaan manufaktur, operator logistik, dan investor korporat dengan <strong>Lahan Pabrik, Pabrik Siap Pakai, Warehouse, Ruko Komersial, dan Hunian Korporat</strong> di kawasan strategis Batam.",
      btnWa: "WhatsApp Direktur",
      btnEmail: "Kirim Email",
      offerKicker: "BIDANG LAYANAN KAMI",
      offerTitle: "Properti yang Kami Pasarkan di Batam",
      offerSub:
        "Layanan agensi properti khusus B2B & industri. Pilih kategori properti di bawah untuk melihat penjelasan dan spesifikasi lengkapnya.",
      badgeIndustrial: "Industri",
      badgeBoth: "Sewa & Jual",
      badgeCommercial: "Komersial",
      badgeCorporate: "Korporat",
      cat1Title: "Lahan Pabrik (Factory Land)",
      cat1Desc:
        "Kavling lahan zona industri siap bangun untuk pabrik manufaktur dan pengembangan industri di kawasan FTZ Batam.",
      cat2Title: "Pabrik (Factory)",
      cat2Desc:
        "Bangunan pabrik siap operasional dengan daya listrik industri, struktur lantai heavy-duty, dan akses kontainer.",
      cat3Title: "Gudang (Warehouse)",
      cat3Desc:
        "Gudang logistik, berikat, dan distribusi dekat pelabuhan & kawasan industri Batam dengan akses kontainer 40ft.",
      cat4Title: "Ruko Komersial (Shophouse)",
      cat4Desc:
        "Ruko bertingkat untuk kantor cabang perusahaan, showroom supplier industri, dan pusat operasional B2B.",
      cat5Title: "Hunian Korporat (Housing)",
      cat5Desc:
        "Hunian eksekutif, tempat tinggal ekspatriat, dan perumahan staf perusahaan dekat kawasan industri Batam.",
      viewDetails: "Lihat detail →",
      offerNote:
        "* PT. Tomberto Prima Sentosa (PT. TPS) beroperasi sebagai agen properti independen. Seluruh visual adalah ilustrasi orisinal.",
      contactKicker: "HUBUNGI KAMI",
      contactTitle: "Kontak PT. Tomberto Prima Sentosa",
      contactSub:
        "Hubungi langsung Direktur kami untuk daftar properti industri terbaru, jadwal survei lokasi, dan dukungan relokasi perusahaan di Batam.",
      actionChat: "Chat",
      actionCopy: "Salin",
      actionEmail: "Email",
      actionCall: "Telepon",
      phoneLabel: "Telepon Langsung",
      officeLabel: "Kantor Batam",
      formTitle: "Kirim Pertanyaan Perusahaan",
      formDesc:
        "Sampaikan kebutuhan properti perusahaan Anda di Batam, lalu kirim langsung lewat WhatsApp atau Email.",
      labelName: "Nama / Perusahaan",
      phName: "Contoh: PT Manufaktur Indonesia",
      labelNeed: "Kategori Properti",
      labelMessage: "Area Target, Estimasi Luas & Catatan",
      phMessage:
        "Contoh: Butuh pabrik 3.000 m² di Batam Centre / Batu Ampar, akses kontainer...",
      submitWa: "Kirim via WhatsApp",
      submitEmail: "Kirim via Email",
      footerLegal:
        "Agen Properti • Batam, Indonesia. Seluruh visual adalah ilustrasi orisinal non-eksklusif.",

      // Shared Detail Page Labels
      detailOverviewTitle: "Gambaran Umum",
      detailWhyTitle: "Bagaimana Kami Membantu Anda",
      genPoint1:
        "Pilihan properti terkurasi di kawasan industri dan bisnis strategis Batam.",
      genPoint2:
        "Ketersediaan fleksibel menyesuaikan luas, lokasi, dan anggaran perusahaan Anda.",
      genPoint3:
        "Pendampingan survei lokasi langsung dan komunikasi transparan dengan pemilik properti.",
      stickySub:
        "Hubungi langsung Direktur kami untuk info ketersediaan, lokasi, dan harga terbaru di Batam.",
      otherKicker: "KATEGORI LAINNYA",
      otherTitle: "Lihat Properti Lainnya di Batam",

      // Factory Land Detail
      flTitle: "Lahan Pabrik di Batam",
      flLead:
        "Pilihan lahan industri di Batam untuk pembangunan pabrik, ekspansi bisnis, dan investasi perusahaan jangka panjang.",
      flOverview1:
        "PT. Tomberto Prima Sentosa (PT. TPS) membantu perusahaan dan investor menemukan lahan industri yang sesuai di kawasan industri Batam. Luas, lokasi, dan skema dapat disesuaikan dengan rencana proyek Anda.",
      stickyTitle: "Tanya Ketersediaan Lahan Pabrik",

      // Factory Detail
      facTitle: "Pabrik di Batam",
      facLead:
        "Bangunan pabrik industri siap pakai untuk sewa maupun beli di Batam guna mendukung operasional manufaktur dan produksi.",
      facOverview1:
        "PT. Tomberto Prima Sentosa (PT. TPS) menghubungkan pelaku industri dengan pilihan bangunan pabrik yang tersedia di Batam—baik untuk sewa maupun beli—sesuai kebutuhan operasional perusahaan Anda.",
      facStickyTitle: "Tanya Unit Pabrik Tersedia",

      // Warehouse Detail
      whTitle: "Gudang (Warehouse) di Batam",
      whLead:
        "Gudang logistik dan penyimpanan untuk sewa maupun beli di Batam guna mendukung distribusi, ekspor-impor, dan rantai pasok industri.",
      whOverview1:
        "PT. Tomberto Prima Sentosa (PT. TPS) membantu perusahaan mendapatkan fasilitas gudang yang andal di Batam untuk sewa jangka pendek, jangka panjang, maupun pembelian sesuai kebutuhan logistik Anda.",
      whStickyTitle: "Tanya Unit Gudang Tersedia",

      // Shophouse Detail
      shTitle: "Ruko Komersial di Batam",
      shLead:
        "Unit ruko komersial di kawasan bisnis Batam untuk kantor cabang perusahaan, showroom, dan operasional B2B.",
      shOverview1:
        "PT. Tomberto Prima Sentosa (PT. TPS) menyediakan pilihan ruko komersial untuk sewa dan beli di area bisnis Batam—cocok bagi perusahaan yang membutuhkan ruang kantor atau perwakilan yang mudah diakses.",
      shStickyTitle: "Tanya Unit Ruko Tersedia",

      // Housing Detail
      hsTitle: "Hunian Korporat di Batam",
      hsLead:
        "Pilihan hunian eksekutif dan staf perusahaan di Batam bagi manajemen, ekspatriat, dan tim yang bertugas dekat kawasan industri.",
      hsOverview1:
        "PT. Tomberto Prima Sentosa (PT. TPS) membantu klien industri dan perusahaan menyediakan hunian yang nyaman bagi direktur, tenaga ahli, dan staf yang bertugas di Batam.",
      hsStickyTitle: "Tanya Hunian Korporat"
    },
    zh: {
      brandTagline: "PT. TPS • 巴淡島專業房地產代理服務",
      navOfferings: "代理業務項目",
      navContact: "聯絡我們",
      navCta: "立即洽詢",
      btnWa: "WhatsApp 聯絡董事",
      btnEmail: "寄送電子郵件",
      actionCall: "撥打電話",
      badgeIndustrial: "工業用地",
      badgeBoth: "租售皆可",
      badgeCommercial: "商業空間",
      badgeCorporate: "企業配套",
      cat1Title: "工廠樂園（工業用地）",
      cat2Title: "工廠（標準廠房）",
      cat3Title: "倉庫（物流倉儲）",
      cat4Title: "店屋（商業辦公）",
      cat5Title: "住房（企業主管與外派宿舍）",
      footerLegal: "專業房地產代理服務 • 印尼巴淡島。本網站所有視覺圖片皆為原創示意圖。",
      detailOverviewTitle: "項目概覽",
      detailWhyTitle: "我們如何協助貴公司",
      genPoint1: "精選巴淡島核心工業區與商業區之優質物件。",
      genPoint2: "依貴公司所需面積、區位與預算提供彈性選擇。",
      genPoint3: "安排現場勘察並協助與業主透明溝通洽談。",
      stickySub: "歡迎直接聯繫本公司董事，獲取巴淡島最新可選物件、區位與報價。",
      otherKicker: "其他類別",
      otherTitle: "瀏覽巴淡島其他代理物業",

      flTitle: "巴淡島工廠用地",
      flLead: "巴淡島工業用地選擇，適合建廠開發、企業擴張與長期工業投資。",
      flOverview1: "PT. Tomberto Prima Sentosa (PT. TPS) 協助企業與投資者在巴淡島各大工業區尋找合適的工業用地，面積、位置與條件皆可依專案需求規劃。",
      stickyTitle: "洽詢工廠用地",

      facTitle: "巴淡島標準廠房",
      facLead: "巴淡島現成工業廠房租售，滿足企業製造與生產營運需求。",
      facOverview1: "PT. Tomberto Prima Sentosa (PT. TPS) 協助製造企業對接巴淡島可租可售之工業廠房，配合貴公司實際生產營運條件。",
      facStickyTitle: "洽詢標準廠房",

      whTitle: "巴淡島物流倉庫",
      whLead: "巴淡島物流與倉儲空間租售，支援配送、進出口與工業供應鏈需求。",
      whOverview1: "PT. Tomberto Prima Sentosa (PT. TPS) 協助企業在巴淡島尋找可靠倉儲空間，支援短期、長期租賃或購置。",
      whStickyTitle: "洽詢倉庫物件",

      shTitle: "巴淡島商業店屋",
      shLead: "位於巴淡島商圈之商業店屋，適合企業分公司、展廳與 B2B 營運據點。",
      shOverview1: "PT. Tomberto Prima Sentosa (PT. TPS) 提供巴淡島各商業區之店屋租售選擇，滿足企業辦公與代表處空間需求。",
      shStickyTitle: "洽詢商業店屋",

      hsTitle: "巴淡島企業住房",
      hsLead: "專為進駐巴淡島工業區之企業主管、外派人員與團隊規劃的舒適住宅選擇。",
      hsOverview1: "PT. Tomberto Prima Sentosa (PT. TPS) 協助工業與企業客戶為派駐巴淡島之董事、工程師與員工安排合適居所。",
      hsStickyTitle: "洽詢企業住房"
    }
  };

  function showToast(message, variant) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.className = "toast" + (variant ? " toast-" + variant : "");
    requestAnimationFrame(() => toast.classList.add("is-shown"));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-shown"), 2800);
  }

  function cleanPhone() {
    return String(cfg.whatsappNumber || "").replace(/\D/g, "");
  }

  function buildWaUrl(text) {
    return "https://wa.me/" + cleanPhone() + "?text=" + encodeURIComponent(text);
  }

  function buildMailtoUrl(subject, body) {
    return (
      "mailto:" +
      cfg.email +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body)
    );
  }

  function applyConfig() {
    const telHref = "tel:+" + cleanPhone();
    document
      .querySelectorAll("[data-brand-name]")
      .forEach((el) => (el.textContent = cfg.brandName));
    document
      .querySelectorAll("[data-agent-name]")
      .forEach((el) => (el.textContent = cfg.agentName));
    document
      .querySelectorAll("[data-phone-display]")
      .forEach((el) => (el.textContent = cfg.phoneDisplay));
    document
      .querySelectorAll("[data-email-display]")
      .forEach((el) => (el.textContent = cfg.email));
    document
      .querySelectorAll("[data-address-display]")
      .forEach((el) => (el.textContent = cfg.address));
    document
      .querySelectorAll("[data-email-link]")
      .forEach((el) =>
        el.setAttribute(
          "href",
          buildMailtoUrl("Property Inquiry - " + cfg.brandName, "")
        )
      );
    document
      .querySelectorAll("[data-tel-link]")
      .forEach((el) => el.setAttribute("href", telHref));

    document.querySelectorAll("[data-wa-link]").forEach((el) => {
      const topic =
        el.getAttribute("data-wa-topic") || "Industrial Property Inquiry";
      const msg =
        "Hello " + cfg.brandName + ", I would like to inquire about: " + topic;
      el.setAttribute("href", buildWaUrl(msg));
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    });

    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  }

  function setLanguage(lang, notify) {
    const dict = translations[lang] || translations.en;
    currentLang = lang;
    document.documentElement.lang = lang === "zh" ? "zh-Hant" : lang;

    const applyTexts = () => {
      document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (dict[key] !== undefined) {
          if (dict[key].includes("<")) {
            el.innerHTML = dict[key];
          } else {
            el.textContent = dict[key];
          }
        }
      });

      document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
        const key = el.getAttribute("data-i18n-placeholder");
        if (dict[key] !== undefined) {
          el.setAttribute("placeholder", dict[key]);
        }
      });
    };

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const isActive = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    if (notify) {
      document.body.classList.add("is-lang-switching");
      setTimeout(() => {
        applyTexts();
        requestAnimationFrame(() =>
          document.body.classList.remove("is-lang-switching")
        );
      }, 180);
      showToast(
        lang === "en"
          ? "Language: English"
          : lang === "zh"
          ? "語言：繁體中文"
          : "Bahasa: Indonesia"
      );
    } else {
      applyTexts();
    }

    try {
      localStorage.setItem("site_lang", lang);
    } catch (_) {}
  }

  function initLanguage() {
    if (document.body.getAttribute("data-fixed-lang") === "zh") {
      currentLang = "zh";
      document.querySelectorAll(".lang-btn").forEach((btn) => {
        const isZh = btn.getAttribute("data-lang") === "zh";
        btn.classList.toggle("active", isZh);
      });
      try {
        localStorage.setItem("site_lang", "zh");
      } catch (_) {}
      return;
    }

    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get("lang");
    let saved = null;
    try {
      saved = localStorage.getItem("site_lang");
    } catch (_) {}

    const valid = ["en", "id", "zh"];
    const isDetailPage = Boolean(document.body.getAttribute("data-page"));
    const initial = valid.includes(urlLang)
      ? urlLang
      : valid.includes(saved) && (isDetailPage || saved !== "zh")
      ? saved
      : cfg.defaultLang || "en";

    setLanguage(initial, false);

    document.querySelectorAll("button.lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = btn.getAttribute("data-lang");
        if (next !== currentLang) setLanguage(next, true);
      });
    });
  }

  function initMobileMenu() {
    const toggle = document.getElementById("menu-toggle");
    const nav = document.getElementById("main-nav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    nav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function initCopyButtons() {
    document.querySelectorAll("[data-copy-type]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const type = btn.getAttribute("data-copy-type");
        const val = type === "email" ? cfg.email : cfg.phoneDisplay;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(val).catch(() => {});
        }
        showToast(
          currentLang === "en"
            ? (type === "email" ? "Email copied: " : "Phone copied: ") + val
            : (type === "email" ? "Email disalin: " : "Nomor disalin: ") + val,
          "success"
        );
      });
    });
  }

  function initInquiryForm() {
    const form = document.getElementById("inquiry-form");
    const nameInput = document.getElementById("f-name");
    const emailBtn = document.getElementById("btn-send-email");
    if (!form || !nameInput) return;

    const submitWaBtn = form.querySelector('button[type="submit"]');

    nameInput.addEventListener("input", () => {
      nameInput.classList.remove("is-invalid");
      nameInput.classList.toggle("is-valid", nameInput.value.trim().length >= 2);
    });

    const getFormMessage = () => {
      const name = nameInput.value.trim();
      if (!name) {
        nameInput.classList.add("is-invalid");
        nameInput.focus();
        showToast(
          currentLang === "en"
            ? "Please enter your name or company."
            : "Mohon isi nama atau perusahaan Anda.",
          "error"
        );
        return null;
      }

      const need = document.getElementById("f-need").value;
      const notes = document.getElementById("f-message").value.trim() || "-";

      const body =
        currentLang === "en"
          ? [
              "Hello " + cfg.brandName + ",",
              "",
              "Name / Company: " + name,
              "Property Category: " + need,
              "Details: " + notes
            ].join("\n")
          : [
              "Halo " + cfg.brandName + ",",
              "",
              "Nama / Perusahaan: " + name,
              "Kategori Properti: " + need,
              "Detail: " + notes
            ].join("\n");

      return { need, body };
    };

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = getFormMessage();
      if (!data) return;

      const origText = submitWaBtn ? submitWaBtn.textContent : "";
      if (submitWaBtn) {
        submitWaBtn.classList.add("is-sent");
        submitWaBtn.textContent =
          currentLang === "en"
            ? "✓ Opening WhatsApp..."
            : "✓ Membuka WhatsApp...";
      }

      showToast(
        currentLang === "en" ? "Opening WhatsApp..." : "Membuka WhatsApp...",
        "success"
      );

      setTimeout(() => {
        window.open(buildWaUrl(data.body), "_blank", "noopener,noreferrer");
        if (submitWaBtn) {
          setTimeout(() => {
            submitWaBtn.classList.remove("is-sent");
            submitWaBtn.textContent = origText;
          }, 1500);
        }
      }, 300);
    });

    if (emailBtn) {
      emailBtn.addEventListener("click", () => {
        const data = getFormMessage();
        if (!data) return;
        const origText = emailBtn.textContent;
        emailBtn.classList.add("is-sent");
        emailBtn.textContent =
          currentLang === "en" ? "✓ Opening Email..." : "✓ Membuka Email...";

        showToast(
          currentLang === "en"
            ? "Opening Email app..."
            : "Membuka aplikasi Email...",
          "success"
        );

        setTimeout(() => {
          window.location.href = buildMailtoUrl(
            data.need + " Inquiry",
            data.body
          );
          setTimeout(() => {
            emailBtn.classList.remove("is-sent");
            emailBtn.textContent = origText;
          }, 1500);
        }, 250);
      });
    }
  }

  function initVisualEffects() {
    // 1. Button ripple feedback
    document.querySelectorAll(".btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const rect = btn.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const ripple = document.createElement("span");
        ripple.className = "btn-ripple";
        ripple.style.width = ripple.style.height = size + "px";
        ripple.style.left = e.clientX - rect.left - size / 2 + "px";
        ripple.style.top = e.clientY - rect.top - size / 2 + "px";
        btn.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
      });
    });

    // 2. Cursor-tracking warm spotlight on cards
    document.querySelectorAll(".offer-card, .channel-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", e.clientX - rect.left + "px");
        card.style.setProperty("--my", e.clientY - rect.top + "px");
      });
    });

    // 3. Silky inertia-based 3D tilt on Hero Media (desktop mouse only)
    const heroMedia = document.querySelector(".hero-media, .detail-hero-media");
    if (heroMedia && window.matchMedia("(pointer: fine)").matches) {
      let tx = 0;
      let ty = 0;
      let cx = 0;
      let cy = 0;
      let rafId = null;

      const tick = () => {
        cx += (tx - cx) * 0.08;
        cy += (ty - cy) * 0.08;
        heroMedia.style.transform =
          "perspective(900px) rotateX(" +
          cy.toFixed(2) +
          "deg) rotateY(" +
          cx.toFixed(2) +
          "deg)";
        if (Math.abs(tx - cx) > 0.02 || Math.abs(ty - cy) > 0.02) {
          rafId = requestAnimationFrame(tick);
        } else {
          rafId = null;
        }
      };

      heroMedia.addEventListener("mousemove", (e) => {
        const rect = heroMedia.getBoundingClientRect();
        tx = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
        ty = -((e.clientY - rect.top) / rect.height - 0.5) * 5;
        if (!rafId) rafId = requestAnimationFrame(tick);
      });

      heroMedia.addEventListener("mouseleave", () => {
        tx = 0;
        ty = 0;
        if (!rafId) rafId = requestAnimationFrame(tick);
      });
    }

    // 4. Silky eased anchor scrolling for same-page hash links
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        const id = anchor.getAttribute("href");
        if (!id || id === "#") return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();

        const startY = window.scrollY;
        const targetY =
          id === "#top"
            ? 0
            : Math.max(0, target.getBoundingClientRect().top + startY - 78);
        const distance = targetY - startY;
        const duration = Math.min(820, Math.max(420, Math.abs(distance) * 0.45));
        let startTime = null;

        const easeOutQuint = (t) => 1 - Math.pow(1 - t, 5);
        const step = (ts) => {
          if (!startTime) startTime = ts;
          const p = Math.min(1, (ts - startTime) / duration);
          window.scrollTo(0, startY + distance * easeOutQuint(p));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    });
  }

  function initScrollEffects() {
    const header = document.querySelector(".site-header");
    const navLinks = Array.from(
      document.querySelectorAll(".main-nav a[href^='#']")
    );
    let sectionMap = [];
    let ticking = false;

    const measureLayout = () => {
      requestAnimationFrame(() => {
        sectionMap = navLinks
          .map((link) => {
            const el = document.querySelector(link.getAttribute("href"));
            return el ? { link, top: el.offsetTop - 150 } : null;
          })
          .filter(Boolean);
      });
    };

    const updateOnScroll = () => {
      const y = window.scrollY;
      if (header) header.classList.toggle("is-scrolled", y > 12);

      if (sectionMap.length) {
        let activeLink = null;
        for (let i = 0; i < sectionMap.length; i++) {
          if (y >= sectionMap[i].top) activeLink = sectionMap[i].link;
        }
        navLinks.forEach((l) =>
          l.classList.toggle("is-active", l === activeLink)
        );
      }
      ticking = false;
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateOnScroll);
        }
      },
      { passive: true }
    );

    const reveals = document.querySelectorAll(".reveal");
    reveals.forEach((el, idx) => {
      el.style.transitionDelay = (idx % 3) * 75 + "ms";
    });

    if (!("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.classList.add("is-visible"));
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const el = entry.target;
              el.classList.add("is-visible");
              setTimeout(() => {
                el.style.transitionDelay = "";
              }, 850);
              observer.unobserve(el);
            }
          });
        },
        { threshold: 0.1 }
      );
      reveals.forEach((el) => observer.observe(el));
    }

    measureLayout();
    window.addEventListener("resize", measureLayout);
    window.addEventListener("orientationchange", () =>
      setTimeout(measureLayout, 160)
    );
    window.addEventListener("load", measureLayout);
  }

  applyConfig();
  initLanguage();
  initMobileMenu();
  initCopyButtons();
  initInquiryForm();
  initVisualEffects();
  initScrollEffects();
})();
