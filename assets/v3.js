/* Extra Shift v3 — lightweight drawer + Founding Partner modal */
(function () {
  var lang = (document.documentElement.lang || "en").toLowerCase().indexOf("nl") === 0 ? "nl" : "en";

  var copy = {
    en: {
      errCompany: "Please enter your company name.",
      errKvk: "Please enter a valid 8-digit KVK number.",
      errEmail: "Please enter a valid work email address.",
      errBilling: "Please enter a valid billing email address, or leave it blank.",
      subject: "Founding Partner reservation",
      bodyIntro: "Hello Extra Shift team,",
      bodyLine1: "We would like to reserve a Founding Partner annual spot for EUR 247.11 excl. BTW, EUR 299.00 total incl. 21% BTW.",
      lblCompany: "Company name",
      lblKvk: "KVK number",
      lblEmail: "Work email",
      lblBilling: "Billing email",
      sameAsWork: "Same as work email"
    },
    nl: {
      errCompany: "Vul je bedrijfsnaam in.",
      errKvk: "Vul een geldig KVK-nummer van 8 cijfers in.",
      errEmail: "Vul een geldig zakelijk e-mailadres in.",
      errBilling: "Vul een geldig factuur e-mailadres in of laat het veld leeg.",
      subject: "Reservering Founding Partner",
      bodyIntro: "Hallo team Extra Shift,",
      bodyLine1: "Wij willen graag een Founding Partner jaarplek reserveren voor EUR 247,11 excl. btw, EUR 299,00 totaal incl. 21% btw.",
      lblCompany: "Bedrijfsnaam",
      lblKvk: "KVK-nummer",
      lblEmail: "Zakelijk e-mailadres",
      lblBilling: "Factuur e-mailadres",
      sameAsWork: "Zelfde als zakelijk e-mailadres"
    }
  }[lang];

  /* Mobile menu drawer */
  var menuBtn = document.getElementById("menu-toggle");
  var drawer = document.getElementById("mobile-drawer");
  if (menuBtn && drawer) {
    function setDrawer(open) {
      drawer.classList.toggle("is-open", open);
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.style.overflow = open ? "hidden" : "";
    }
    menuBtn.addEventListener("click", function () {
      setDrawer(!drawer.classList.contains("is-open"));
    });
    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setDrawer(false);
      });
    });
  }

  /* Founding Partner modal */
  var modal = document.getElementById("fp-modal");
  var form = document.getElementById("fp-form");
  var errBox = document.getElementById("fp-error");
  var successBox = document.getElementById("fp-success");
  var mailtoBtn = document.getElementById("fp-mailto-link");
  var closeBtns = document.querySelectorAll("[data-close-modal]");
  var openBtns = document.querySelectorAll("[data-open-fp-modal]");

  function openModal() {
    if (!modal) return;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    var firstInput = modal.querySelector("input");
    if (firstInput) firstInput.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  openBtns.forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      openModal();
    });
  });

  closeBtns.forEach(function (btn) {
    btn.addEventListener("click", closeModal);
  });

  if (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeModal();
      if (drawer && drawer.classList.contains("is-open")) {
        drawer.classList.remove("is-open");
        if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      }
    }
  });

  function isValidEmail(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  }

  if (form && errBox && successBox && mailtoBtn) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      errBox.classList.remove("is-visible");
      errBox.textContent = "";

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

  /* Mobile FAQ audience tabs */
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
        g.classList.toggle("is-hidden", g.getAttribute("data-faq-group") !== target);
      });
    });
  });
})();