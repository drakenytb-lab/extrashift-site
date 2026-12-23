(function () {
  "use strict";

  var isNL = document.documentElement.lang === "nl";

  /* 1. Mobile navigation drawer */
  var navToggle = document.getElementById("nav-toggle");
  var mobileDrawer = document.getElementById("mobile-drawer");
  if (navToggle && mobileDrawer) {
    navToggle.addEventListener("click", function () {
      var open = mobileDrawer.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    mobileDrawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mobileDrawer.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* 2. Hero mode switcher (Find Shifts <-> Hire Workers) */
  var modeButtons = document.querySelectorAll("[data-hero-mode]");
  var workerBar = document.getElementById("hero-bar-worker");
  var companyBar = document.getElementById("hero-bar-company");
  var heroTitle = document.getElementById("hero-title");
  var heroSub = document.getElementById("hero-sub");

  var heroCopy = isNL
    ? {
        worker: {
          line1: "Kies je eigen diensten.",
          accent: "Werk wanneer jij wilt.",
          sub: "Pak extra diensten in magazijn, EPT, logistiek en horeca door heel Nederland. Direct contract bij de werkgever en €0,00 kosten voor jou."
        },
        company: {
          line1: "Vul je diensten snel.",
          accent: "Zonder uitzendmarge.",
          sub: "Plaats je eerste 5 diensten gratis of onbeperkt gratis met Instant Pay. Geen uurlooncommissie, direct contact en vaste lage platformkosten."
        }
      }
    : {
        worker: {
          line1: "Forget rigid schedules.",
          accent: "Work when you want.",
          sub: "Pick up extra warehouse, EPT, logistics and hospitality shifts across the Netherlands. Direct employer contract and €0.00 cost for workers."
        },
        company: {
          line1: "Fill shifts fast.",
          accent: "Zero agency markup.",
          sub: "Post your first 5 shifts free, or unlimited free with verified Instant Pay. Flat platform pricing, no hourly commission and direct hiring."
        }
      };

  modeButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var mode = btn.getAttribute("data-hero-mode");
      modeButtons.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", active ? "true" : "false");
      });
      if (workerBar && companyBar) {
        workerBar.classList.toggle("is-hidden", mode !== "worker");
        companyBar.classList.toggle("is-hidden", mode !== "company");
      }
      if (heroTitle && heroSub && heroCopy[mode]) {
        heroTitle.innerHTML =
          heroCopy[mode].line1 + ' <span class="accent">' + heroCopy[mode].accent + "</span>";
        heroSub.textContent = heroCopy[mode].sub;
      }
    });
  });

  /* 3. Interactive Hero Search & Employer Bar submissions */
  if (workerBar) {
    workerBar.addEventListener("submit", function (e) {
      e.preventDefault();
      var sector = (document.getElementById("search-sector") || {}).value || "";
      var city = (document.getElementById("search-city") || {}).value || "";
      var params = new URLSearchParams();
      if (sector) params.set("sector", sector);
      if (city) params.set("city", city);
      var qs = params.toString();
      window.location.href = "/app/" + (qs ? "?" + qs : "");
    });
  }

  if (companyBar) {
    companyBar.addEventListener("submit", function (e) {
      e.preventDefault();
      var sector = (document.getElementById("hire-sector") || {}).value || "";
      var spots = (document.getElementById("hire-spots") || {}).value || "";
      var params = new URLSearchParams();
      if (sector) params.set("sector", sector);
      if (spots) params.set("spots", spots);
      var qs = params.toString();
      window.location.href = "/portal/" + (qs ? "?" + qs : "");
    });
  }

  /* 4. Interactive Employer Savings Calculator */
  var slider = document.getElementById("shifts-slider");
  var sliderOut = document.getElementById("shifts-value");
  var agencyOut = document.getElementById("calc-agency-cost");
  var esOut = document.getElementById("calc-es-cost");
  var savingsOut = document.getElementById("calc-savings");

  function fmtEuro(n) {
    var rounded = Math.round(n);
    var str = rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, isNL ? "." : ",");
    return "€" + str;
  }

  function updateCalc() {
    if (!slider) return;
    var shiftsPerMonth = parseInt(slider.value, 10) || 20;
    var hoursPerShift = 8;
    /* Conservative agency markup estimate: ~€7.50/h (~35% on top of ~€21/h direct payroll), net of BTW */
    var agencyMarkupPerYear = shiftsPerMonth * 12 * hoursPerShift * 7.5;
    var fpAnnual = 247.11; /* excl. 21% BTW (€299 incl.) */
    var savings = Math.max(0, agencyMarkupPerYear - fpAnnual);

    if (sliderOut) {
      sliderOut.textContent = shiftsPerMonth + (isNL ? " diensten / mnd" : " shifts / mo");
    }
    if (agencyOut) agencyOut.textContent = fmtEuro(agencyMarkupPerYear) + (isNL ? " / jr" : " / yr");
    if (esOut) esOut.textContent = (isNL ? "€247,11 / jr" : "€247.11 / yr");
    if (savingsOut) savingsOut.textContent = fmtEuro(savings) + (isNL ? " / jaar" : " / year");
  }

  if (slider) {
    slider.addEventListener("input", updateCalc);
    updateCalc();
  }

  /* 5. FAQ Audience Tabs */
  var faqTabs = document.querySelectorAll("[data-faq-tab]");
  var faqGroups = document.querySelectorAll("[data-faq-group]");
  faqTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      var target = tab.getAttribute("data-faq-tab");
      faqTabs.forEach(function (t) {
        var active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", active ? "true" : "false");
      });
      faqGroups.forEach(function (g) {
        var show = target === "all" || g.getAttribute("data-faq-group") === target;
        g.classList.toggle("is-hidden", !show);
      });
    });
  });

  /* 6. Founding Partner Modal */
  var modal = document.getElementById("fp-modal");
  var openers = document.querySelectorAll("[data-open-fp]");
  var closers = document.querySelectorAll("[data-close-modal]");
  var form = document.getElementById("fp-form");
  var errBox = document.getElementById("fp-error");
  var successBox = document.getElementById("fp-success");
  var mailtoBtn = document.getElementById("fp-mailto-link");

  var copy = isNL
    ? {
        errCompany: "Vul je bedrijfsnaam in.",
        errKvk: "Vul een geldig KVK-nummer van 8 cijfers in.",
        errEmail: "Vul een geldig zakelijk e-mailadres in.",
        errBilling: "Vul een geldig factuur e-mailadres in of laat het leeg.",
        subject: "Founding Partner reservering (€299 incl. btw)",
        bodyIntro: "Hallo Extra Shift team,",
        bodyLine1: "Wij willen graag een Founding Partner plek reserveren (€299 incl. 21% btw / €247,11 excl. btw voor 12 maanden).",
        lblCompany: "Bedrijfsnaam",
        lblKvk: "KVK-nummer",
        lblEmail: "Zakelijk e-mailadres",
        lblBilling: "Factuur e-mailadres",
        sameAsWork: "Zelfde als zakelijk e-mailadres"
      }
    : {
        errCompany: "Please enter your company name.",
        errKvk: "Please enter a valid 8-digit KVK number.",
        errEmail: "Please enter a valid work email address.",
        errBilling: "Please enter a valid billing email or leave it blank.",
        subject: "Founding Partner reservation (€299 incl. BTW)",
        bodyIntro: "Hello Extra Shift team,",
        bodyLine1: "We would like to reserve a Founding Partner spot (€299 incl. 21% BTW / €247.11 excl. BTW for 12 months).",
        lblCompany: "Company name",
        lblKvk: "KVK number",
        lblEmail: "Work email",
        lblBilling: "Billing email",
        sameAsWork: "Same as work email"
      };

  function openModal() {
    if (!modal) return;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    if (form) form.style.display = "";
    if (successBox) successBox.classList.remove("is-visible");
    if (errBox) errBox.classList.remove("is-visible");
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
  }

  openers.forEach(function (el) {
    el.addEventListener("click", function (e) {
      e.preventDefault();
      openModal();
    });
  });

  closers.forEach(function (el) {
    el.addEventListener("click", closeModal);
  });

  if (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && modal.classList.contains("is-open")) closeModal();
    });
  }

  function isValidEmail(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (errBox) errBox.classList.remove("is-visible");

      var company = (form.elements.company.value || "").trim();
      var kvkRaw = (form.elements.kvk.value || "").replace(/\s+/g, "");
      var email = (form.elements.email.value || "").trim();
      var billing = (form.elements.billing.value || "").trim();

      if (company.length < 2) {
        errBox.textContent = copy.errCompany;
        errBox.classList.add("is-visible");
        form.elements.company.focus();
        return;
      }
      if (!/^\d{8}$/.test(kvkRaw)) {
        errBox.textContent = copy.errKvk;
        errBox.classList.add("is-visible");
        form.elements.kvk.focus();
        return;
      }
      if (!isValidEmail(email)) {
        errBox.textContent = copy.errEmail;
        errBox.classList.add("is-visible");
        form.elements.email.focus();
        return;
      }
      if (billing && !isValidEmail(billing)) {
        errBox.textContent = copy.errBilling;
        errBox.classList.add("is-visible");
        form.elements.billing.focus();
        return;
      }

      form.elements.kvk.value = kvkRaw;
      var subject = copy.subject + " - " + company;
      var bodyLines = [
        copy.bodyIntro,
        "",
        copy.bodyLine1,
        "",
        copy.lblCompany + ": " + company,
        copy.lblKvk + ": " + kvkRaw,
        copy.lblEmail + ": " + email,
        copy.lblBilling + ": " + (billing || copy.sameAsWork)
      ];
      var mailtoHref =
        "mailto:info@extrashift.nl?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(bodyLines.join("\n"));

      mailtoBtn.setAttribute("href", mailtoHref);
      form.style.display = "none";
      successBox.classList.add("is-visible");
    });
  }
})();

(function(){var b=document.getElementById("mobile-app-banner"),c=document.getElementById("mobile-app-banner-close");if(!b)return;try{if(sessionStorage.getItem("es_app_banner_closed")==="1"){b.classList.add("is-hidden");return;}}catch(e){}if(c){c.addEventListener("click",function(){b.classList.add("is-hidden");try{sessionStorage.setItem("es_app_banner_closed","1");}catch(e){}});}})();

(function(){var dd=document.querySelector("[data-lang-dropdown]");if(!dd)return;var btn=dd.querySelector(".lang-pill-btn");btn.addEventListener("click",function(e){e.stopPropagation();var open=dd.classList.toggle("is-open");btn.setAttribute("aria-expanded",open?"true":"false");});document.addEventListener("click",function(e){if(!dd.contains(e.target)){dd.classList.remove("is-open");btn.setAttribute("aria-expanded","false");}});document.addEventListener("keydown",function(e){if(e.key==="Escape"){dd.classList.remove("is-open");btn.setAttribute("aria-expanded","false");}});})();
