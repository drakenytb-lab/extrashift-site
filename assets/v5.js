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
          line1: "Extra Shift",
          accent: "Jouw tijd is meer waard.",
          sub: "Vind flexibele diensten in elke sector in Nederland. Direct contract bij de werkgever en €0,00 kosten voor werknemers."
        },
        company: {
          line1: "Vul je diensten snel.",
          accent: "Geen commissie per uur.",
          sub: "Plaats je eerste 5 diensten gratis of onbeperkt gratis met Instant Pay. Geen uurlooncommissie, direct contact en vaste lage platformkosten."
        }
      }
    : {
        worker: {
          line1: "Extra Shift",
          accent: "Your time is worth more.",
          sub: "Find flexible shifts across every sector in the Netherlands. Direct employer contract and €0.00 cost for workers."
        },
        company: {
          line1: "Fill shifts fast.",
          accent: "Zero hourly commission.",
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


  /* 2b. Custom sleek Extra Shift dropdowns with Other (specify) */
  var allDropdowns = [];
  function closeAllDropdowns(except) {
    allDropdowns.forEach(function (dd) {
      if (dd !== except) dd.classList.remove("is-open");
    });
  }

  document.querySelectorAll(".hero-bar .bar-select").forEach(function (select) {
    select.classList.add("is-enhanced");
    var dd = document.createElement("div");
    dd.className = "es-dd";

    var trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "es-dd-trigger";
    trigger.setAttribute("aria-haspopup", "listbox");
    trigger.setAttribute("aria-expanded", "false");

    var labelSpan = document.createElement("span");
    labelSpan.className = "es-dd-label";
    var initOpt = select.options[select.selectedIndex] || select.options[0];
    labelSpan.textContent = initOpt ? initOpt.textContent : "";

    var chev = document.createElement("span");
    chev.className = "es-dd-chevron";
    chev.innerHTML = "<svg viewBox=\"0 0 20 20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 7.5L10 12.5L15 7.5\"/></svg>";

    trigger.appendChild(labelSpan);
    trigger.appendChild(chev);

    var otherWrap = document.createElement("div");
    otherWrap.className = "es-dd-other-wrap";
    var otherInput = document.createElement("input");
    otherInput.type = "text";
    otherInput.className = "es-dd-other-input";
    otherInput.placeholder = isNL ? "Typ je sector..." : "Type your sector...";
    otherInput.setAttribute("data-other-for", select.id);
    var otherClear = document.createElement("button");
    otherClear.type = "button";
    otherClear.className = "es-dd-other-clear";
    otherClear.setAttribute("aria-label", isNL ? "Terug naar lijst" : "Back to list");
    otherClear.textContent = "×";
    otherWrap.appendChild(otherInput);
    otherWrap.appendChild(otherClear);

    var menu = document.createElement("div");
    menu.className = "es-dd-menu";
    menu.setAttribute("role", "listbox");

    function renderOptions() {
      menu.innerHTML = "";
      Array.prototype.forEach.call(select.options, function (opt) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "es-dd-option" + (opt.value === "other" ? " is-other" : "") + (opt.value === select.value ? " is-selected" : "");
        btn.setAttribute("role", "option");
        btn.setAttribute("aria-selected", opt.value === select.value ? "true" : "false");
        var txt = document.createElement("span");
        txt.textContent = opt.textContent;
        btn.appendChild(txt);
        if (opt.value === select.value && opt.value !== "other") {
          var chk = document.createElement("span");
          chk.className = "es-dd-check";
          chk.textContent = "✓";
          btn.appendChild(chk);
        }
        btn.addEventListener("click", function () {
          select.value = opt.value;
          labelSpan.textContent = opt.textContent;
          dd.classList.remove("is-open");
          trigger.setAttribute("aria-expanded", "false");
          if (opt.value === "other") {
            dd.classList.add("is-other-active");
            setTimeout(function () { otherInput.focus(); }, 20);
          } else {
            dd.classList.remove("is-other-active");
            otherInput.value = "";
          }
          renderOptions();
        });
        menu.appendChild(btn);
      });
    }

    renderOptions();

    trigger.addEventListener("click", function (e) {
      e.stopPropagation();
      var willOpen = !dd.classList.contains("is-open");
      closeAllDropdowns(dd);
      dd.classList.toggle("is-open", willOpen);
      trigger.setAttribute("aria-expanded", willOpen ? "true" : "false");
    });

    otherClear.addEventListener("click", function (e) {
      e.stopPropagation();
      otherInput.value = "";
      select.selectedIndex = 0;
      labelSpan.textContent = select.options[0].textContent;
      dd.classList.remove("is-other-active");
      renderOptions();
      dd.classList.add("is-open");
      trigger.setAttribute("aria-expanded", "true");
    });

    dd.appendChild(trigger);
    dd.appendChild(otherWrap);
    dd.appendChild(menu);
    select.parentNode.appendChild(dd);
    allDropdowns.push(dd);
  });

  document.addEventListener("click", function (e) {
    if (!e.target.closest(".es-dd")) closeAllDropdowns(null);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeAllDropdowns(null);
  });

  function resolveFieldValue(selectId) {
    var sel = document.getElementById(selectId);
    if (!sel) return "";
    if (sel.value === "other") {
      var custom = document.querySelector("[data-other-for=\"" + selectId + "\"]");
      return custom && custom.value.trim() ? custom.value.trim() : "other";
    }
    return sel.value || "";
  }

  /* 3. Interactive Hero Search & Employer Bar submissions */
  if (workerBar) {
    workerBar.addEventListener("submit", function (e) {
      e.preventDefault();
      var sector = resolveFieldValue("search-sector");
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
      var sector = resolveFieldValue("hire-sector");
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

(function(){var isNL=document.documentElement.lang==="nl";
  /* v5.3.5 Download App modal */
  (function () {
    var css = "\n/* v5.3.5 Download App modal + shared download card */\n.esdl-backdrop{position:fixed;inset:0;z-index:9999;background:rgba(21,11,46,.48);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);display:none;align-items:center;justify-content:center;padding:20px;}\n.esdl-backdrop.is-open{display:flex;animation:esdlFade .16s ease-out;}\n@keyframes esdlFade{from{opacity:0}to{opacity:1}}\n.esdl-card{position:relative;width:100%;max-width:560px;background:#FFFFFF;border:1px solid rgba(121,60,228,.16);border-radius:24px;box-shadow:0 30px 70px -20px rgba(21,11,46,.35),0 6px 18px rgba(121,60,228,.10);padding:32px 32px 28px;color:#150B2E;font-family:\"Inter\",-apple-system,BlinkMacSystemFont,sans-serif;text-align:left;}\n.esdl-close{position:absolute;top:14px;right:14px;width:36px;height:36px;border-radius:50%;border:0;background:#F4F0FF;color:#5B21B6;font-size:22px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center;}\n.esdl-close:hover{background:#EDE4FF}.esdl-close:focus-visible,.esdl-store:focus-visible{outline:3px solid #A78BFA;outline-offset:2px;}\n.esdl-brand{display:inline-flex;align-items:center;gap:8px;padding:6px 12px 6px 8px;border-radius:999px;background:#F7F4FF;border:1px solid rgba(121,60,228,.14);font-weight:800;font-size:14px;color:#150B2E;}\n.esdl-brand img{width:28px;height:auto;display:block}\n.esdl-title{margin:16px 0 6px;font-size:26px;line-height:1.2;font-weight:800;letter-spacing:-.02em;color:#150B2E;}\n.esdl-sub{margin:0;font-size:15px;line-height:1.5;color:#5A5470;}\n.esdl-pill{display:inline-flex;align-items:center;gap:6px;margin-top:16px;padding:6px 14px;border-radius:999px;background:#EDE4FF;color:#5B21B6;font-weight:700;font-size:13px;}\n.esdl-pill[hidden]{display:none}\n.esdl-body{display:flex;gap:24px;align-items:center;margin-top:22px;}\n.esdl-stores{display:flex;flex-direction:column;gap:12px;flex:1;min-width:0;}\n.esdl-store{display:flex;align-items:center;gap:12px;height:58px;padding:0 20px;border-radius:14px;background:#0E0A1F;color:#FFFFFF;text-decoration:none;border:1px solid #0E0A1F;transition:transform .15s ease,background .15s ease;}\n.esdl-store:hover{background:#000;transform:translateY(-1px)}\n.esdl-ico{width:26px;height:26px;flex:0 0 26px;display:block}\n.esdl-store span{display:flex;flex-direction:column;line-height:1.1}\n.esdl-store small{font-size:11px;font-weight:500;opacity:.88;letter-spacing:.02em}\n.esdl-store strong{font-size:19px;font-weight:700;letter-spacing:-.01em}\n.esdl-qr{flex:0 0 auto;display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px;border-radius:16px;background:#F7F4FF;border:1px solid rgba(121,60,228,.14);}\n.esdl-qr-svg{width:116px;height:116px;display:block;background:#fff;border-radius:8px;padding:6px}\n.esdl-qr p{margin:0;font-size:12px;font-weight:600;color:#5A5470;max-width:150px;text-align:center;line-height:1.3}\nbody.esdl-lock{overflow:hidden}\n@media (max-width:639px){.esdl-card{padding:28px 20px 22px}.esdl-title{font-size:22px}.esdl-qr{display:none}.esdl-body{margin-top:18px}}\n";
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    var bd = document.createElement("div");
    bd.className = "esdl-backdrop"; bd.id = "esdl-modal";
    bd.innerHTML = '<div class="esdl-card" role="dialog" aria-modal="true" aria-labelledby="esdl-title">' + "__NL__" + '</div>';
    var nlHTML = "<button class=\"esdl-close\" type=\"button\" aria-label=\"Sluiten\" data-esdl-close>&times;</button>\n<div class=\"esdl-brand\"><img src=\"/logo.png\" alt=\"\" width=\"28\" height=\"18\" />Extra Shift</div>\n<h2 class=\"esdl-title\" id=\"esdl-title\">Download de Extra Shift app</h2>\n<p class=\"esdl-sub\" id=\"esdl-sub\">Bekijk en pak diensten in heel Nederland. Gratis voor werknemers.</p>\n<div class=\"esdl-pill\" id=\"esdl-pill\" hidden></div>\n<div class=\"esdl-body\">\n<div class=\"esdl-stores\">\n<a class=\"esdl-store\" href=\"https://apps.apple.com/app/id6850791177\" target=\"_blank\" rel=\"noopener\" aria-label=\"Download in de App Store\"><svg class=\"esdl-ico\" viewBox=\"0 0 24 24\" fill=\"#FFFFFF\" aria-hidden=\"true\"><path d=\"M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.250 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.290.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.78-.96 2.84 1.04.08 2.080-.52 2.72-1.3z\"/></svg><span><small id=\"esdl-ios-small\">Download in de</small><strong>App Store</strong></span></a>\n<a class=\"esdl-store\" href=\"https://play.google.com/store/apps/details?id=nl.extrashift.app\" target=\"_blank\" rel=\"noopener\" aria-label=\"Ontdek het op Google Play\"><svg class=\"esdl-ico\" viewBox=\"0 0 23 25\" aria-hidden=\"true\"><path fill=\"#4285F4\" d=\"M1.2 0.6L13 12.5L1.2 24.4C0.8 24.1 0.6 23.6 0.6 23V2C0.6 1.4 0.8 0.9 1.2 0.6Z\"/><path fill=\"#34A853\" d=\"M1.2 0.6C1.7 0.2 2.4 0.2 3.1 0.6L17 8.5L13 12.5Z\"/><path fill=\"#FBBC05\" d=\"M17 8.5L21.6 11.1C22.6 11.7 22.6 13.3 21.6 13.9L17 16.5L13 12.5Z\"/><path fill=\"#EA4335\" d=\"M1.2 24.4L13 12.5L17 16.5L3.1 24.4C2.4 24.8 1.7 24.8 1.2 24.4Z\"/></svg><span><small id=\"esdl-gp-small\">ONTDEK HET OP</small><strong>Google Play</strong></span></a>\n</div>\n<div class=\"esdl-qr\"><svg class=\"esdl-qr-svg\" aria-label=\"QR code to download Extra Shift\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 27 27\" shape-rendering=\"crispEdges\"><path fill=\"#FFFFFF\" d=\"M0 0h27v27H0z\"/><path stroke=\"#150B2E\" d=\"M1 1.5h7m2 0h1m1 0h2m1 0h1m1 0h1m1 0h7M1 2.5h1m5 0h1m3 0h2m2 0h2m2 0h1m5 0h1M1 3.5h1m1 0h3m1 0h1m1 0h2m6 0h1m1 0h1m1 0h3m1 0h1M1 4.5h1m1 0h3m1 0h1m1 0h1m1 0h1m2 0h1m1 0h1m2 0h1m1 0h3m1 0h1M1 5.5h1m1 0h3m1 0h1m1 0h1m1 0h1m2 0h1m2 0h1m1 0h1m1 0h3m1 0h1M1 6.5h1m5 0h1m1 0h2m1 0h6m1 0h1m5 0h1M1 7.5h7m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h7M9 8.5h4m3 0h1M1 9.5h1m1 0h5m6 0h2m3 0h5M2 10.5h3m1 0h1m1 0h1m1 0h3m1 0h1m2 0h2m1 0h1m3 0h1M1 11.5h1m1 0h1m1 0h3m1 0h3m2 0h3m3 0h1m1 0h1m1 0h2M2 12.5h1m1 0h2m3 0h2m5 0h1m2 0h2m4 0h1M2 13.5h3m2 0h1m2 0h1m2 0h3m2 0h2m1 0h1m1 0h3M1 14.5h1m1 0h1m2 0h1m2 0h2m2 0h2m2 0h2m1 0h1m1 0h1m1 0h1M1 15.5h1m2 0h1m2 0h1m7 0h8m1 0h2M1 16.5h1m4 0h1m4 0h2m6 0h3m3 0h1M1 17.5h1m1 0h1m1 0h1m1 0h4m1 0h3m1 0h6m1 0h1M9 18.5h1m2 0h3m2 0h1m3 0h2M1 19.5h7m2 0h2m1 0h3m1 0h1m1 0h1m1 0h1m1 0h3M1 20.5h1m5 0h1m1 0h3m1 0h1m1 0h1m1 0h1m3 0h2M1 21.5h1m1 0h3m1 0h1m1 0h1m4 0h8m1 0h1M1 22.5h1m1 0h3m1 0h1m1 0h1m2 0h1m5 0h2m1 0h5M1 23.5h1m1 0h3m1 0h1m1 0h3m1 0h1m2 0h1m1 0h1m3 0h2m1 0h1M1 24.5h1m5 0h1m2 0h2m1 0h1m1 0h3m1 0h4m2 0h1M1 25.5h7m1 0h2m3 0h2m4 0h6\"/></svg><p id=\"esdl-qr-cap\">Scan met je telefooncamera</p></div>\n</div>", enHTML = "<button class=\"esdl-close\" type=\"button\" aria-label=\"Close\" data-esdl-close>&times;</button>\n<div class=\"esdl-brand\"><img src=\"/logo.png\" alt=\"\" width=\"28\" height=\"18\" />Extra Shift</div>\n<h2 class=\"esdl-title\" id=\"esdl-title\">Get the Extra Shift app</h2>\n<p class=\"esdl-sub\" id=\"esdl-sub\">Browse and claim shifts across the Netherlands. Free for workers.</p>\n<div class=\"esdl-pill\" id=\"esdl-pill\" hidden></div>\n<div class=\"esdl-body\">\n<div class=\"esdl-stores\">\n<a class=\"esdl-store\" href=\"https://apps.apple.com/app/id6850791177\" target=\"_blank\" rel=\"noopener\" aria-label=\"Download on the App Store\"><svg class=\"esdl-ico\" viewBox=\"0 0 24 24\" fill=\"#FFFFFF\" aria-hidden=\"true\"><path d=\"M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.250 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.290.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.78-.96 2.84 1.04.08 2.080-.52 2.72-1.3z\"/></svg><span><small id=\"esdl-ios-small\">Download on the</small><strong>App Store</strong></span></a>\n<a class=\"esdl-store\" href=\"https://play.google.com/store/apps/details?id=nl.extrashift.app\" target=\"_blank\" rel=\"noopener\" aria-label=\"Get it on Google Play\"><svg class=\"esdl-ico\" viewBox=\"0 0 23 25\" aria-hidden=\"true\"><path fill=\"#4285F4\" d=\"M1.2 0.6L13 12.5L1.2 24.4C0.8 24.1 0.6 23.6 0.6 23V2C0.6 1.4 0.8 0.9 1.2 0.6Z\"/><path fill=\"#34A853\" d=\"M1.2 0.6C1.7 0.2 2.4 0.2 3.1 0.6L17 8.5L13 12.5Z\"/><path fill=\"#FBBC05\" d=\"M17 8.5L21.6 11.1C22.6 11.7 22.6 13.3 21.6 13.9L17 16.5L13 12.5Z\"/><path fill=\"#EA4335\" d=\"M1.2 24.4L13 12.5L17 16.5L3.1 24.4C2.4 24.8 1.7 24.8 1.2 24.4Z\"/></svg><span><small id=\"esdl-gp-small\">GET IT ON</small><strong>Google Play</strong></span></a>\n</div>\n<div class=\"esdl-qr\"><svg class=\"esdl-qr-svg\" aria-label=\"QR code to download Extra Shift\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 27 27\" shape-rendering=\"crispEdges\"><path fill=\"#FFFFFF\" d=\"M0 0h27v27H0z\"/><path stroke=\"#150B2E\" d=\"M1 1.5h7m2 0h1m1 0h2m1 0h1m1 0h1m1 0h7M1 2.5h1m5 0h1m3 0h2m2 0h2m2 0h1m5 0h1M1 3.5h1m1 0h3m1 0h1m1 0h2m6 0h1m1 0h1m1 0h3m1 0h1M1 4.5h1m1 0h3m1 0h1m1 0h1m1 0h1m2 0h1m1 0h1m2 0h1m1 0h3m1 0h1M1 5.5h1m1 0h3m1 0h1m1 0h1m1 0h1m2 0h1m2 0h1m1 0h1m1 0h3m1 0h1M1 6.5h1m5 0h1m1 0h2m1 0h6m1 0h1m5 0h1M1 7.5h7m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h7M9 8.5h4m3 0h1M1 9.5h1m1 0h5m6 0h2m3 0h5M2 10.5h3m1 0h1m1 0h1m1 0h3m1 0h1m2 0h2m1 0h1m3 0h1M1 11.5h1m1 0h1m1 0h3m1 0h3m2 0h3m3 0h1m1 0h1m1 0h2M2 12.5h1m1 0h2m3 0h2m5 0h1m2 0h2m4 0h1M2 13.5h3m2 0h1m2 0h1m2 0h3m2 0h2m1 0h1m1 0h3M1 14.5h1m1 0h1m2 0h1m2 0h2m2 0h2m2 0h2m1 0h1m1 0h1m1 0h1M1 15.5h1m2 0h1m2 0h1m7 0h8m1 0h2M1 16.5h1m4 0h1m4 0h2m6 0h3m3 0h1M1 17.5h1m1 0h1m1 0h1m1 0h4m1 0h3m1 0h6m1 0h1M9 18.5h1m2 0h3m2 0h1m3 0h2M1 19.5h7m2 0h2m1 0h3m1 0h1m1 0h1m1 0h1m1 0h3M1 20.5h1m5 0h1m1 0h3m1 0h1m1 0h1m1 0h1m3 0h2M1 21.5h1m1 0h3m1 0h1m1 0h1m4 0h8m1 0h1M1 22.5h1m1 0h3m1 0h1m1 0h1m2 0h1m5 0h2m1 0h5M1 23.5h1m1 0h3m1 0h1m1 0h3m1 0h1m2 0h1m1 0h1m3 0h2m1 0h1M1 24.5h1m5 0h1m2 0h2m1 0h1m1 0h3m1 0h4m2 0h1M1 25.5h7m1 0h2m3 0h2m4 0h6\"/></svg><p id=\"esdl-qr-cap\">Scan with your phone camera</p></div>\n</div>";
    bd.firstChild.innerHTML = isNL ? nlHTML : enHTML;
    /* App Store pending EU approval: remove this block to restore the link. */
    (function () {
      var path = location.pathname.replace(/index\.html$/, "");
      var pages = ["/", "/nl/", "/nl", "/about/", "/about", "/nl/over-ons/", "/nl/over-ons"];
      if (pages.indexOf(path) === -1) return;
      var ios = bd.querySelector('a.esdl-store[href="https://apps.apple.com/app/id6850791177"]');
      if (!ios) return;
      var label = isNL ? "Binnenkort" : "Coming soon";
      var wrap = document.createElement("div");
      wrap.className = "es-ios-pending";
      var badge = document.createElement("div");
      badge.className = ios.className;
      badge.setAttribute("aria-disabled", "true");
      badge.setAttribute("aria-label", "App Store (" + label + ")");
      while (ios.firstChild) badge.appendChild(ios.firstChild);
      var note = document.createElement("small");
      note.className = "es-ios-soon";
      note.textContent = label;
      wrap.appendChild(badge);
      wrap.appendChild(note);
      ios.parentNode.replaceChild(wrap, ios);
      st.textContent = css + "\n" + ".es-ios-pending{display:inline-flex;flex-direction:column;align-self:flex-start;gap:4px;box-sizing:border-box;cursor:default;}.es-ios-pending > .es-ios-soon{display:block;text-align:center;font-size:12px;font-weight:500;line-height:1.3;opacity:1;margin:0;}div.es-ios-pending > div[aria-disabled=\"true\"],div.es-ios-pending > div[aria-disabled=\"true\"]:hover,div.es-ios-pending > div[aria-disabled=\"true\"]:focus,div.es-ios-pending > div[aria-disabled=\"true\"]:focus-visible,div.es-ios-pending > div[aria-disabled=\"true\"]:focus-within,div.es-ios-pending > div[aria-disabled=\"true\"]:active{box-sizing:border-box;opacity:0.45 !important;cursor:default !important;pointer-events:none !important;transform:none !important;transition:none !important;animation:none !important;outline:none !important;box-shadow:none !important;}.esdl-stores > .es-ios-pending,.stores > .es-ios-pending{display:flex;align-self:stretch;}";
    })();
    document.body.appendChild(bd);
    var pill = bd.querySelector("#esdl-pill"), lastFocus = null;
    function openModal(label) {
      lastFocus = document.activeElement;
      if (label) { pill.textContent = label; pill.hidden = false; } else { pill.textContent = ""; pill.hidden = true; }
      bd.classList.add("is-open"); document.body.classList.add("esdl-lock");
      setTimeout(function () { var c = bd.querySelector(".esdl-close"); if (c) c.focus(); }, 10);
    }
    function closeModal() {
      bd.classList.remove("is-open"); document.body.classList.remove("esdl-lock");
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
    bd.addEventListener("click", function (e) { if (e.target === bd || e.target.closest("[data-esdl-close]")) closeModal(); });
    document.addEventListener("keydown", function (e) {
      if (!bd.classList.contains("is-open")) return;
      if (e.key === "Escape") closeModal();
      if (e.key === "Tab") {
        var f = bd.querySelectorAll("button, a[href]"); var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    function optLabel(id) {
      var sel = document.getElementById(id); if (!sel || !sel.value) return "";
      if (sel.value === "other") { var c = document.querySelector('[data-other-for="' + id + '"]'); return c && c.value.trim() ? c.value.trim() : ""; }
      return sel.options[sel.selectedIndex] ? sel.options[sel.selectedIndex].text : "";
    }
    window.esOpenDownload = openModal;
    var wb = document.getElementById("hero-bar-worker");
    if (wb) wb.addEventListener("submit", function (e) {
      e.preventDefault(); e.stopImmediatePropagation();
      var parts = [optLabel("search-sector"), optLabel("search-city")].filter(Boolean);
      openModal(parts.join(" \u00B7 "));
    }, true);
    document.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest('a[href^="/app"]');
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      var label = "";
      try { var s = new URL(a.href).searchParams.get("sector"); if (s) { var o = document.querySelector('#search-sector option[value="' + s + '"]'); label = o ? o.text : s; } } catch (err) {}
      openModal(label);
    });
  })();
})();

(function () {
  /* Founding Partner remaining spots: single source, wire to Supabase later */
  var FP_SPOTS_LEFT = 27;
  document.querySelectorAll("[data-fp-spots-left]").forEach(function (el) { el.textContent = String(FP_SPOTS_LEFT); });
})();
