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
          accent: "Werk wanneer jij wilt.",
          sub: "Vind flexibele diensten in elke sector in Nederland. Direct contract bij de werkgever en €0,00 kosten voor werknemers."
        },
        company: {
          line1: "Vul je diensten snel.",
          accent: "Zonder uitzendmarge.",
          sub: "Plaats je eerste 5 diensten gratis of onbeperkt gratis met Instant Pay. Geen uurlooncommissie, direct contact en vaste lage platformkosten."
        }
      }
    : {
        worker: {
          line1: "Extra Shift",
          accent: "Work when you want.",
          sub: "Find flexible shifts across every sector in the Netherlands. Direct employer contract and €0.00 cost for workers."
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
