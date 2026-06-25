/* ═══════════════════════════════════════════════════
   DKA HOME BUILDING SOLUTIONS — script.js
   ═══════════════════════════════════════════════════ */

"use strict";

/* ── Utility ───────────────────────────────────── */
const $ = (s, ctx = document) => ctx.querySelector(s);
const $$ = (s, ctx = document) => [...ctx.querySelectorAll(s)];

/* ════════════════════════════════════════════════
   PRODUCT DATA
   ════════════════════════════════════════════════ */
const PRODUCTS = [
  {
    name: "Color Stone Coating Sheet",
    desc: "Color Stone Coating Sheets are premium roofing materials featuring a zinc-aluminum alloy base coated with natural stone chips, delivering the authentic look of clay tiles at a fraction of the weight and cost. Their multi-layer construction provides superior weather protection, UV resistance, and long-lasting colour retention even in harsh Indian climates.",
    images: ["product1.jpg"],
    features: [
      "Zinc-aluminum alloy base for maximum anti-rust performance",
      "Natural stone chip top coat for authentic aesthetic",
      "Excellent UV & heat resistance — stays cool in summer",
      "Lightweight: 5–6 kg/m² vs 50+ kg/m² for traditional tiles",
      "Fire-resistant and wind-resistant up to 200 km/h",
      "Available in 10+ colours and profiles",
    ],
    applications: [
      "Residential homes and villas",
      "Commercial buildings and offices",
      "Industrial sheds and warehouses",
      "Farm houses and resort properties",
      "Renovation and re-roofing projects",
    ],
    specs: [
      ["Base Material", "Zinc-Aluminum Alloy (Zincalume)"],
      ["Coating", "Stone Chips + Acrylic Adhesive"],
      ["Thickness", "0.4 mm – 0.5 mm"],
      ["Weight", "5–6 kg/m²"],
      ["Standard Length", "1200 mm – 3000 mm"],
      ["Width", "1090 mm (effective 1000 mm)"],
      ["Colour Fastness", "50+ years"],
    ],
  },
  {
    name: "Asbestos Cement Sheet",
    desc: "Our Asbestos Cement Sheets are manufactured from a reinforced fibre-cement composition, delivering exceptional compressive strength for roofing and wall cladding applications. These sheets are ideal for industrial, agricultural, and general construction use where durability and affordability are top priorities. Modern chrysotile formulations comply with safety norms.",
    images: ["product2.jpg"],
    features: [
      "High compressive strength — ideal for heavy load areas",
      "Excellent fire and moisture resistance",
      "Low thermal conductivity — keeps interiors cooler",
      "Impact resistant — withstands hail and heavy rain",
      "Easy to cut, drill, and install",
      "Long service life with minimal maintenance",
    ],
    applications: [
      "Industrial factories and plant roofing",
      "Agricultural storage sheds",
      "Boundary and compound walls",
      "Temporary and permanent labour quarters",
      "Poultry and animal shelters",
    ],
    specs: [
      ["Composition", "Cement + Fibre Reinforcement"],
      ["Profile", "AC Corrugated / Plain"],
      ["Thickness", "6 mm, 7 mm, 8 mm"],
      ["Standard Sizes", "1750 × 1050 mm, 2500 × 1050 mm"],
      ["Weight", "13–16 kg/sheet"],
      ["Density", "1400–1600 kg/m³"],
      ["Flexural Strength", "≥ 23 N/mm²"],
    ],
  },
  {
    name: "Polycarbonate Sheet",
    desc: "Polycarbonate Sheets from DKA are engineering-grade transparent roofing and glazing panels that transmit natural light while blocking harmful UV radiation. Available in flat, corrugated, and twin-wall profiles, they are virtually unbreakable — 250× stronger than glass at just 1/6th the weight — making them the ideal choice for skylights, canopies, greenhouses, and walkway covers.",
    images: ["product3.jpg"],
    features: [
      "250× stronger than glass — virtually shatterproof",
      "Up to 90% light transmission for bright, natural interiors",
      "99% UV blocking multilayer co-extrusion coating",
      "Operating range –40°C to +120°C",
      "Lightweight: 1.2–2.8 kg/m²",
      "Available in clear, opal, tinted, and bronze finishes",
    ],
    applications: [
      "Skylights and roof daylighting systems",
      "Parking and carport canopies",
      "Greenhouses and agricultural tunnels",
      "Pool enclosures and pergola covers",
      "Industrial and warehouse natural lighting",
    ],
    specs: [
      ["Material", "Virgin Polycarbonate Resin"],
      ["Profiles", "Twin-wall, Triple-wall, Corrugated, Flat"],
      ["Thickness", "4 mm, 6 mm, 8 mm, 10 mm, 16 mm"],
      ["Width", "2100 mm (standard)"],
      ["Length", "Custom cut up to 6000 mm"],
      ["Light Transmission", "60% – 92%"],
      ["Impact Strength", "60–80 kJ/m² (Izod)"],
    ],
  },
  {
    name: "UPVC Sheet",
    desc: "UPVC (Unplasticised PVC) Sheets are high-performance roofing and wall cladding panels engineered for superior chemical resistance, weatherproofing, and dimensional stability. Unlike standard PVC, UPVC contains no plasticisers, making it harder, more rigid, and fully resistant to UV degradation, acids, alkalis, and coastal salt air.",
    images: ["product4.jpg"],
    features: [
      "Plasticiser-free rigid construction — no warping",
      "Excellent acid, alkali, and chemical resistance",
      "Fully waterproof — suitable for humid coastal zones",
      "Noise reduction properties (STC 28–32)",
      "Self-extinguishing fire classification",
      "Available in profiled and flat sheets in multiple colours",
    ],
    applications: [
      "Chemical plants and pharmaceutical buildings",
      "Cold storage and food processing units",
      "Coastal and high-humidity structures",
      "Residential cladding and facade panels",
      "Drainage channels and gutter systems",
    ],
    specs: [
      ["Material", "Unplasticised PVC (UPVC)"],
      ["Surface", "Smooth / Micro-ribbed"],
      ["Thickness", "0.8 mm – 2.5 mm"],
      ["Width", "1000 mm (effective)"],
      ["Length", "2000 mm – 6000 mm"],
      ["Density", "1400–1500 kg/m³"],
      ["Operating Temp", "–15°C to +60°C"],
    ],
  },
  {
    name: "Fiber Sheet",
    desc: "DKA Fiber Sheets (FRP – Fibre Reinforced Plastic) are translucent and opaque roofing panels manufactured from woven fibreglass mat embedded in weather-grade polyester or vinyl ester resin. Known for their exceptional strength-to-weight ratio, these sheets deliver natural daylighting, corrosion resistance, and long-term durability for industrial and commercial applications.",
    images: ["product5.jpg"],
    features: [
      "High strength fibreglass reinforcement matrix",
      "Translucent options for natural interior daylighting",
      "Superior corrosion resistance to chemicals and humidity",
      "Lightweight at 2–4 kg/m² — reduces structural load",
      "Flame retardant grade available (Class 1 / Class 2)",
      "Thermally stable across wide temperature range",
    ],
    applications: [
      "Industrial factories and chemical sheds",
      "Agricultural greenhouses and nurseries",
      "Skylights and natural light panels",
      "Mining and offshore structure cladding",
      "Swimming pool roofing and enclosures",
    ],
    specs: [
      ["Resin Type", "Ortho / Iso Polyester / Vinyl Ester"],
      ["Reinforcement", "Chopped Strand Mat / Woven Roving"],
      ["Thickness", "1.5 mm – 4 mm"],
      ["Width", "1220 mm, 1525 mm"],
      ["Length", "Custom cut up to 12 m"],
      ["Light Transmission", "20% – 75% (translucent grade)"],
      ["Tensile Strength", "≥ 100 N/mm²"],
    ],
  },
  {
    name: "Sandwich Roof Panel",
    desc: "Sandwich Roof Panels are premium composite structural panels consisting of two high-strength steel skins bonded to a rigid foam insulation core (PUF, PIR, or Rockwool). They deliver an all-in-one roofing solution combining structural performance, thermal insulation, acoustic damping, and a finished aesthetic — eliminating the need for separate purlins, insulation, and ceiling layers.",
    images: ["product6.jpg"],
    features: [
      "Integrated thermal insulation — U-value as low as 0.28 W/m²K",
      "Acoustic STC rating up to 42 dB",
      "Pre-finished PPGI steel skins — no painting required",
      "Quick interlocking installation reduces labour cost",
      "Available in PUF, PIR, and mineral wool (Rockwool) core",
      "Fire-resistant mineral wool core option available (A2/F30)",
    ],
    applications: [
      "Cold chain and refrigerated warehouses",
      "Prefab industrial buildings and factories",
      "Clean rooms and pharmaceutical facilities",
      "Food processing and dairy plants",
      "Sports complexes and large-span auditoriums",
    ],
    specs: [
      ["Skins", "PPGI Steel (0.4–0.6 mm Zincalume)"],
      ["Core Options", "PUF (40 kg/m³), PIR, Rockwool"],
      ["Panel Thickness", "50 mm, 75 mm, 100 mm, 150 mm"],
      ["Effective Width", "1000 mm"],
      ["Max Length", "12 000 mm"],
      ["Thermal Resistance", "R-value 2.5–6.0 m²K/W"],
      ["Fire Rating", "B-s2, d0 (PUF) / A2-s1, d0 (Rockwool)"],
    ],
  },
];
/* ════════════════════════════════════════════════
   NAVBAR: scroll effect + active link + hamburger
   ════════════════════════════════════════════════ */
(function initNavbar() {
  const navbar = $("#navbar");
  const hamburger = $("#hamburger");
  const navLinks = $("#navLinks");
  const links = $$("a", navLinks);

  // Scroll effect
  window.addEventListener(
    "scroll",
    () => {
      navbar.classList.toggle("scrolled", window.scrollY > 60);
      // Back to top
      const btt = $("#backToTop");
      btt.classList.toggle("visible", window.scrollY > 400);
    },
    { passive: true },
  );

  // Hamburger toggle
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("open");
    navLinks.classList.toggle("open");
  });

  // Close mobile menu on link click
  links.forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("open");
      navLinks.classList.remove("open");
    });
  });

  // Active link on scroll
  const sections = $$("section[id], header[id]");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          links.forEach((a) => a.classList.remove("active"));
          const active = links.find(
            (a) => a.getAttribute("href") === "#" + entry.target.id,
          );
          if (active) active.classList.add("active");
        }
      });
    },
    { rootMargin: "-40% 0px -55% 0px" },
  );
  sections.forEach((s) => observer.observe(s));
})();

/* ════════════════════════════════════════════════
   BACK TO TOP
   ════════════════════════════════════════════════ */
$("#backToTop").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ════════════════════════════════════════════════
   SCROLL ANIMATIONS (Intersection Observer)
   ════════════════════════════════════════════════ */
(function initScrollAnim() {
  const areaCards = $$(".area-card");

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const delay = parseInt(el.dataset.delay || "0");
          setTimeout(() => el.classList.add("visible"), delay);
          io.unobserve(el);
        }
      });
    },
    { threshold: 0.15 },
  );

  areaCards.forEach((c) => io.observe(c));

  // Generic fade-up for other elements
  const fadeEls = $$(".about-card, .stat-box, .why-card, .product-card");
  const fadeIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
          fadeIO.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 },
  );

  fadeEls.forEach((el, i) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(28px)";
    el.style.transition = `opacity 0.55s ease ${(i % 6) * 80}ms, transform 0.55s ease ${(i % 6) * 80}ms`;
    fadeIO.observe(el);
  });
})();

/* ════════════════════════════════════════════════
   PRODUCT MODAL
   ════════════════════════════════════════════════ */
(function initModal() {
  const overlay = $("#productModal");
  const closeBtn = $("#modalClose");
  const mainImg = $("#modalMainImg");
  const thumbsEl = $("#modalThumbs");
  const titleEl = $("#modalTitle");
  const descEl = $("#modalDesc");
  const featuresList = $("#modalFeatures");
  const appsList = $("#modalApps");
  const specsTable = $("#modalSpecs");
  const inquiryBtn = $("#modalInquiry");

  function openModal(idx) {
    const p = PRODUCTS[idx];

    // Title & desc
    titleEl.textContent = p.name;
    descEl.textContent = p.desc;

    // Main image
    mainImg.src = p.images[0];
    mainImg.alt = p.name;

    // Thumbs
    thumbsEl.innerHTML = "";
    p.images.forEach((src, i) => {
      const img = document.createElement("img");
      img.src = src;
      img.alt = `${p.name} ${i + 1}`;
      img.className = "modal-thumb" + (i === 0 ? " active" : "");
      img.loading = "lazy";
      img.addEventListener("click", () => {
        mainImg.src = src;
        $$(".modal-thumb", thumbsEl).forEach((t) =>
          t.classList.remove("active"),
        );
        img.classList.add("active");
      });
      thumbsEl.appendChild(img);
    });

    // Features
    featuresList.innerHTML = p.features.map((f) => `<li>${f}</li>`).join("");

    // Applications
    appsList.innerHTML = p.applications.map((a) => `<li>${a}</li>`).join("");

    // Specs
    specsTable.innerHTML = p.specs
      .map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`)
      .join("");

    // Inquiry button
    inquiryBtn.onclick = () => {
      overlay.classList.remove("open");
      document.body.style.overflow = "";
      const contactSection = $("#contact");
      contactSection.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => {
        const msgField = $("#fmessage");
        if (msgField) {
          msgField.value = `Hi, I am interested in your "${p.name}". Please provide more details and pricing.`;
          msgField.focus();
        }
      }, 600);
    };

    overlay.classList.add("open");
    document.body.style.overflow = "hidden";
    overlay.scrollTop = 0;
  }

  function closeModal() {
    overlay.classList.remove("open");
    document.body.style.overflow = "";
  }

  // Open from product cards
  $$(".product-card").forEach((card) => {
    card.addEventListener("click", () => {
      const idx = parseInt(card.dataset.product);
      if (!isNaN(idx)) openModal(idx);
    });
  });

  // Close button
  closeBtn.addEventListener("click", closeModal);

  // Click outside modal box
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeModal();
  });

  // Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && overlay.classList.contains("open")) closeModal();
  });
})();

/* ════════════════════════════════════════════════
   CONTACT FORM VALIDATION
   ════════════════════════════════════════════════ */
(function initForm() {
  const form = $("#contactForm");
  if (!form) return;

  function showErr(id, msg) {
    const el = document.getElementById(id);
    if (el) el.textContent = msg;
  }
  function clearErr(id) {
    const el = document.getElementById(id);
    if (el) el.textContent = "";
  }

  form.addEventListener("submit", async function (e) {
    e.preventDefault();
    let valid = true;

    const name = $("#fname").value.trim();
    const phone = $("#fphone").value.trim();
    const email = $("#femail").value.trim();
    const message = $("#fmessage").value.trim();

    if (name.length < 2) {
      showErr("fnameErr", "Please enter your full name.");
      valid = false;
    } else {
      clearErr("fnameErr");
    }
    if (!/^[+]?[\d\s\-]{8,15}$/.test(phone)) {
      showErr("fphoneErr", "Please enter a valid phone number.");
      valid = false;
    } else {
      clearErr("fphoneErr");
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showErr("femailErr", "Please enter a valid email address.");
      valid = false;
    } else {
      clearErr("femailErr");
    }
    if (message.length < 10) {
      showErr("fmsgErr", "Please write at least a brief message.");
      valid = false;
    } else {
      clearErr("fmsgErr");
    }

    if (!valid) return;

    const btn = form.querySelector(".form-submit");
    btn.textContent = "Sending…";
    btn.disabled = true;

    try {
      const formData = new FormData(form);
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();

      if (data.success) {
        form.reset();
        const success = $("#formSuccess");
        success.style.display = "block";
        setTimeout(() => {
          success.style.display = "none";
        }, 6000);
      } else {
        alert("Submission failed. Please try again.");
      }
    } catch (err) {
      alert("Network error. Please check your connection and try again.");
    } finally {
      btn.innerHTML = 'Send Message <i class="fa-solid fa-paper-plane"></i>';
      btn.disabled = false;
    }
  });
})();

/* ════════════════════════════════════════════════
   SMOOTH SCROLL POLYFILL (for older browsers)
   ════════════════════════════════════════════════ */
$$('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const target = document.getElementById(this.getAttribute("href").slice(1));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

/* ════════════════════════════════════════════════
   STATS COUNTER ANIMATION
   ════════════════════════════════════════════════ */
(function initCounters() {
  const counters = $$(".stat-num");

  function animateCounter(el) {
    const text = el.textContent.trim();
    const numMatch = text.match(/\d+/);
    if (!numMatch) return;
    const target = parseInt(numMatch[0]);
    const suffix = text.replace(/\d+/, "");
    let current = 0;
    const step = Math.ceil(target / 50);
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = current + suffix;
      if (current >= target) clearInterval(timer);
    }, 30);
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 },
  );

  counters.forEach((c) => io.observe(c));
})();
