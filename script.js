/* ==========================================================================
   Simple, Lightweight Interactive Script
   - Applies SITE_CONFIG (brand, WhatsApp, Email, Phone)
   - Bilingual EN / ID toggle (default EN)
   - Quick inquiry via WhatsApp or Email
   - Copy-to-clipboard & toast feedback
   - Smooth scroll-reveal (zero forced reflow)
   ========================================================================== */

(function () {
  const cfg = window.SITE_CONFIG || {
    brandName: "Prima Industrial Property",
    agentName: "Property Marketing Team",
    whatsappNumber: "6281200000000",
    phoneDisplay: "+62 812-0000-0000",
    email: "kontak@domain-anda.com",
    defaultLang: "en"
  };

  let currentLang = cfg.defaultLang || "en";
  let toastTimer = null;

  const translations = {
    en: {
      brandTagline: "Property Marketing Agent",
      navOfferings: "What We Offer",
      navContact: "Contact",
      navCta: "Contact Us",
      heroEyebrow:
        '<span class="dot" aria-hidden="true"></span> Independent Property Marketing Agent • Rent &amp; Sale',
      heroTitle:
        'Warehouse &amp; Industrial Property <span class="highlight">for Rent and Sale</span>',
      heroLead:
        "We help businesses find the right <strong>warehouse, logistics facility, factory, or commercial space</strong> for rent or purchase—connecting you directly with verified property owners across strategic areas.",
      btnWa: "WhatsApp Us",
      btnEmail: "Send Email",
      offerKicker: "WHAT WE OFFER",
      offerTitle: "Properties We Market",
      offerSub:
        "As an independent marketing agent, we source units tailored to your size, location, and budget requirements.",
      badgeRent: "Rent",
      badgeSell: "Sale",
      badgeBoth: "Rent & Sale",
      offer1Title: "Warehouse for Rent",
      offer1Desc:
        "Ready-to-use logistics and storage warehouses with container access, loading docks, and flexible lease terms.",
      offer2Title: "Warehouse for Sale",
      offer2Desc:
        "Commercial and industrial warehouse assets for business expansion or investment with clear documentation.",
      offer3Title: "Factory, Industrial Land & Commercial",
      offer3Desc:
        "Manufacturing plants, zoned industrial land, built-to-suit facilities, shophouses, and custom property requests.",
      inquireLink: "Inquire availability →",
      offerNote:
        "* Looking for another property type or specific area? Contact us directly and we will source matching options for you. Visuals are original representative illustrations.",
      contactKicker: "GET IN TOUCH",
      contactTitle: "Contact Our Property Agent Directly",
      contactSub:
        "Reach out through your preferred channel for current availability, pricing, or to schedule a free site visit.",
      actionChat: "Chat",
      actionCopy: "Copy",
      actionEmail: "Email",
      actionCall: "Call",
      phoneLabel: "Direct Phone",
      agentPrefix: "Marketing Contact:",
      formTitle: "Send a Quick Inquiry",
      formDesc:
        "Tell us briefly what you need, then send directly via WhatsApp or Email.",
      labelName: "Name / Company",
      phName: "e.g., Budi - PT Logistik Maju",
      labelNeed: "Property Need",
      labelMessage: "Location, Size & Notes",
      phMessage: "e.g., Cikarang area, around 2,000 sqm, container access...",
      submitWa: "Send via WhatsApp",
      submitEmail: "Send via Email",
      footerLegal:
        "Independent property marketing agent. All images are original non-exclusive illustrations."
    },
    id: {
      brandTagline: "Agen Pemasaran Properti",
      navOfferings: "Penawaran Kami",
      navContact: "Kontak",
      navCta: "Hubungi Kami",
      heroEyebrow:
        '<span class="dot" aria-hidden="true"></span> Agen Pemasaran Properti Independen • Sewa &amp; Jual',
      heroTitle:
        'Warehouse &amp; Properti Industri <span class="highlight">untuk Sewa dan Jual</span>',
      heroLead:
        "Kami membantu bisnis Anda menemukan <strong>warehouse, gudang logistik, pabrik, atau ruang komersial</strong> untuk disewa maupun dibeli—menghubungkan Anda langsung dengan pemilik properti terverifikasi.",
      btnWa: "Chat WhatsApp",
      btnEmail: "Kirim Email",
      offerKicker: "PENAWARAN KAMI",
      offerTitle: "Properti yang Kami Pasarkan",
      offerSub:
        "Sebagai agen pemasaran independen, kami mencarikan unit sesuai kebutuhan luas, lokasi, dan anggaran bisnis Anda.",
      badgeRent: "Sewa",
      badgeSell: "Jual",
      badgeBoth: "Sewa & Jual",
      offer1Title: "Sewa Warehouse & Gudang",
      offer1Desc:
        "Gudang logistik dan penyimpanan siap pakai dengan akses kontainer, loading dock, dan opsi sewa fleksibel.",
      offer2Title: "Jual Warehouse & Gudang",
      offer2Desc:
        "Aset gudang komersial dan industri untuk ekspansi bisnis maupun investasi dengan dokumen jelas.",
      offer3Title: "Pabrik, Lahan Industri & Komersial",
      offer3Desc:
        "Pabrik manufaktur, lahan zona industri, skema built-to-suit, ruko, serta permintaan spesifikasi khusus.",
      inquireLink: "Tanya ketersediaan →",
      offerNote:
        "* Mencari tipe properti atau area lain? Hubungi kami langsung untuk dicarikan opsi yang sesuai. Visual bersifat ilustrasi orisinal.",
      contactKicker: "HUBUNGI KAMI",
      contactTitle: "Kontak Langsung Agen Properti Kami",
      contactSub:
        "Hubungi melalui jalur komunikasi pilihan Anda untuk info unit tersedia, harga, atau jadwal survei lokasi gratis.",
      actionChat: "Chat",
      actionCopy: "Salin",
      actionEmail: "Email",
      actionCall: "Telepon",
      phoneLabel: "Telepon Langsung",
      agentPrefix: "Kontak Pemasaran:",
      formTitle: "Kirim Pertanyaan Singkat",
      formDesc:
        "Sampaikan singkat kebutuhan Anda, lalu kirim langsung lewat WhatsApp atau Email.",
      labelName: "Nama / Perusahaan",
      phName: "Contoh: Budi - PT Logistik Maju",
      labelNeed: "Kebutuhan Properti",
      labelMessage: "Lokasi, Estimasi Luas & Catatan",
      phMessage: "Contoh: Area Cikarang, ±2.000 m², akses kontainer...",
      submitWa: "Kirim via WhatsApp",
      submitEmail: "Kirim via Email",
      footerLegal:
        "Agen pemasaran properti independen. Seluruh visual adalah aset ilustrasi orisinal."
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
      const topic = el.getAttribute("data-wa-topic") || "Property Inquiry";
      const msg =
        "Hello " + cfg.brandName + ", I would like to inquire about: " + topic;
      el.setAttribute("href", buildWaUrl(msg));
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    });

    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  }

  function syncLangSlider() {
    const wrap = document.querySelector(".lang-switch");
    if (!wrap) return;
    const slider = wrap.querySelector(".pill-slider");
    const active = wrap.querySelector(".lang-btn.active");
    if (!slider || !active) return;

    requestAnimationFrame(() => {
      const width = active.offsetWidth;
      const offset = active.offsetLeft - 3;
      slider.style.width = width + "px";
      slider.style.transform = "translateX(" + offset + "px)";
    });
  }

  function setLanguage(lang, notify) {
    const dict = translations[lang] || translations.en;
    currentLang = lang;
    document.documentElement.lang = lang;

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

    syncLangSlider();

    if (notify) {
      document.body.classList.add("is-lang-switching");
      setTimeout(() => {
        applyTexts();
        requestAnimationFrame(() =>
          document.body.classList.remove("is-lang-switching")
        );
      }, 180);
      showToast(
        lang === "en" ? "Language: English" : "Bahasa: Indonesia"
      );
    } else {
      applyTexts();
    }

    try {
      localStorage.setItem("site_lang", lang);
    } catch (_) {}
  }

  function initLanguage() {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get("lang");
    let saved = null;
    try {
      saved = localStorage.getItem("site_lang");
    } catch (_) {}

    const initial =
      urlLang === "en" || urlLang === "id"
        ? urlLang
        : saved === "en" || saved === "id"
        ? saved
        : cfg.defaultLang || "en";

    setLanguage(initial, false);

    document.querySelectorAll(".lang-btn").forEach((btn) => {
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
              "Property Need: " + need,
              "Details: " + notes
            ].join("\n")
          : [
              "Halo " + cfg.brandName + ",",
              "",
              "Nama / Perusahaan: " + name,
              "Kebutuhan Properti: " + need,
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
          currentLang === "en" ? "✓ Opening WhatsApp..." : "✓ Membuka WhatsApp...";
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
    const heroMedia = document.querySelector(".hero-media");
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

    // 4. Silky eased anchor scrolling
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
    const progressBar = document.getElementById("scroll-progress");
    const navLinks = Array.from(document.querySelectorAll(".main-nav a[href^='#']"));
    let sectionMap = [];
    let maxScroll = 1;
    let ticking = false;

    const measureLayout = () => {
      requestAnimationFrame(() => {
        maxScroll = Math.max(
          1,
          document.documentElement.scrollHeight - window.innerHeight
        );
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
      if (progressBar) {
        progressBar.style.width = Math.min(100, (y / maxScroll) * 100) + "%";
      }

      let activeLink = null;
      for (let i = 0; i < sectionMap.length; i++) {
        if (y >= sectionMap[i].top) activeLink = sectionMap[i].link;
      }
      navLinks.forEach((l) => l.classList.toggle("is-active", l === activeLink));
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
      el.style.transitionDelay = (idx % 3) * 80 + "ms";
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
    window.addEventListener("resize", () => {
      syncLangSlider();
      measureLayout();
    });
    window.addEventListener("orientationchange", () =>
      setTimeout(() => {
        syncLangSlider();
        measureLayout();
      }, 160)
    );
    window.addEventListener("load", () => {
      syncLangSlider();
      measureLayout();
    });
  }

  applyConfig();
  initLanguage();
  initMobileMenu();
  initCopyButtons();
  initInquiryForm();
  initVisualEffects();
  initScrollEffects();
})();
