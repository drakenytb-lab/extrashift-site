/* Extra Shift - EN / NL Language Switcher + Stripe B2B Checkout Modal + Drawer */
(function () {
  const DICT = {
    en: {
      edition_label: "FOUNDING PARTNER",
      edition_text: "<strong>27 spots at €299/yr</strong> · Then the standard annual price",
      edition_cta: "Claim 1 of 27 spots →",
      nav_workers: "For Workers",
      nav_companies: "For Companies",
      nav_pricing: "Pricing",
      nav_faq: "FAQ",
      nav_portal: "Company Portal",
      nav_post: "Post a Shift",
      hero_kicker: "NETHERLANDS · YOUR TIME IS WORTH MORE",
      hero_h1_top: "Your time is worth more.",
      hero_h1_accent: "Get paid directly.",
      hero_lead: "Flexible warehouse, EPT, logistics and hospitality shifts across the Netherlands, designed for international and local workers. Always free, and you work on payroll.",
      store_ios_small: "DOWNLOAD ON",
      store_android_small: "GET IT ON",
      hero_companies_cta: "For Companies →",
      m1_sub: "Always free for workers",
      m2_title: "Payroll Contract",
      m2_sub: "No hourly commission",
      m3_title: "No KVK Needed",
      m3_sub: "Browse & apply in minutes",
      phone_direct_kicker: "DIRECT EMPLOYMENT",
      phone_direct_title: "Payroll contract with the company or agency",
      phone_direct_sub: "Employers manage your contract, payroll taxes, and statutory coverage.",
      phone_shift_title: "Warehouse Order Picker (8h Shift)",
      phone_shift_co: "Brabant Logistics Hub · Tilburg",
      phone_pay_pill: "Weekly pay",
      phone_rate: "€16,50 / h · paid by employer",
      phone_arrive: "Arrive at 06:00",
      phone_spots: "2 spots left",
      phone_join: "Join",
      c1_kicker: "For Companies · Launch Offer",
      c1_title: "Fill urgent shifts with zero hourly commission",
      c1_desc: "Direct hiring on your own contract through a direct-hiring SaaS platform (not an uitzendbureau · €0 fee for workers).",
      c1_li1: "5 free shifts for standard pay",
      c1_li2: "Unlimited free until Feb 27 with verified Instant Pay",
      c1_li3: "Founding Partner: €299/year unlimited (incl. 21% BTW · limited number of companies, until Feb 27)",
      c2_kicker: "For Workers · 100% Free",
      c2_title: "Transparent pay before you accept",
      c2_desc: "Browse live shifts near Tilburg, Eindhoven and Rotterdam with clear net estimates and direct employer pay.",
      c2_li1: "€0.00 forever, no hidden deductions",
      c2_li2: "English-first experience across the Netherlands",
      c2_li3: "Direct employer pay (weekly or instant where offered)",
      c3_kicker: "Transparent SaaS Pricing",
      c3_title: "Flat plans after February 27",
      c3_desc: "Simple, predictable fees per shift posted or per month, never a percentage of worker wages.",
      c3_li1: "€24,99 Pay-per-Post per shift",
      c3_li2: "€79/month Starter (up to 10 shifts)",
      c3_li3: "€149/month Pro (unlimited shifts)",
      c3_btw: "All business rates are incl. 21% BTW. Workers always pay €0.",
      ed_kicker: "FOR COMPANIES · DIRECT SAAS",
      ed_h2: "Direct hiring.<br>Flat annual access.",
      ed_intro: "Publish warehouse, EPT, logistics and hospitality shifts across the Netherlands with zero hourly commission. Digital onboarding, instant activation, automatic Dutch BTW invoice.",
      ed_meta_l: "FOUNDING PARTNER · EDITION 01–30",
      ed_meta_r: "ENDS FEB 27, 2027",
      ed_offer_h: "Unlimited shifts for 12 months.<br>Thirty founding companies.",
      ed_offer_p: "One digital checkout via Stripe (iDEAL, card or Apple Pay). Your company account activates immediately for a full year, and your Dutch BTW invoice is issued automatically.",
      ed_price_sub: "/ year<br>incl. 21% BTW",
      ed_price_old: "€1.788 / yr Pro (incl. 21% BTW)",
      ed_price_save: "Save €1.489 / yr vs. Pro (incl. 21% BTW)",
      ed_cta: "Claim 1 of 27 spots",
      ed_cta_meta: "Stripe · iDEAL · Card · Apple Pay<br>€247,11 net + €51,89 BTW",
      ed_reg_l: "LIVE REGISTRY · UPDATED PER PAYMENT",
      ed_reg_r: "30 <span>/ 30 open</span>",
      spec1_k: "Activation",
      spec1_v: "Instant upon payment",
      spec2_k: "Commission",
      spec2_v: "€0 per hour worked",
      spec3_k: "Billing",
      spec3_v: "Auto PDF · NL005617198B42",
      spec4_k: "Trial option",
      spec4_v: "5 free shifts · ∞ Instant Pay",
      tbl_title: "STANDARD RATES · EFFECTIVE FEBRUARY 27, 2027",
      tbl_note: "All standard rates incl. 21% BTW · Always €0.00 for workers",
      r1_desc: "Flat fee per shift posted, no monthly commitment",
      r1_tag: "ON DEMAND",
      r2_desc: "Up to 10 shifts posted per month across all locations",
      r2_tag: "MONTHLY",
      r3_desc: "Unlimited monthly shift listings & priority shift visibility",
      r3_tag: "UNLIMITED",
      faq_kicker: "B2B EMPLOYER FAQ",
      faq_title: "Common questions from Dutch employers",
      faq1_q: "Is Extra Shift an uitzendbureau (staffing agency), and is it WAADI-compliant?",
      faq1_a: "No. Extra Shift is a direct-hiring SaaS platform (not an uitzendbureau). Employers hire workers directly on their own contract (e.g. oproepcontract), manage payroll and statutory taxes themselves, and workers pay €0.00, aligned with art. 9 WAADI.",
      faq2_q: "What happens if a worker cancels or does not show up?",
      faq2_a: "Every worker profile shows verified attendance history and employer ratings before you confirm. If a cancellation happens, your shift automatically reopens to nearby available workers at zero extra platform fee under Founding Partner or Pro.",
      faq3_q: "How do worker payments and Dutch BTW invoicing work?",
      faq3_a: "You pay workers directly via your own payroll (weekly or instant where offered). Extra Shift never handles worker wages or charges hourly commissions. For your Founding Partner access (€299/yr incl. 21% BTW: €247,11 excl. BTW + €51,89 BTW), Stripe Checkout (iDEAL, card, Apple Pay) automatically emails a compliant Dutch PDF VAT invoice mentioning NL005617198B42 and your KVK details.",
      faq4_q: "Is there automatic renewal or a multi-year lock-in after 12 months?",
      faq4_a: "No. Founding Partner is a single upfront 12-month payment with zero automatic renewal. You receive a reminder 30 days before expiry so you can freely switch to Pay-per-Post (€24,99), Starter (€79/mo), Pro (€149/mo incl. 21% BTW), or stop with no obligation.",
      faq5_q: "Can we test Extra Shift before claiming a Founding Partner spot?",
      faq5_a: "Yes. Every Dutch company starts with 5 free standard-pay shifts, or unlimited free shifts until February 27, 2027 when offering verified Instant Pay, no credit card required to test.",
      modal_kicker: "STRIPE B2B CHECKOUT · FOUNDING PARTNER",
      modal_title: "Claim 1 of 27 Founding Partner spots",
      modal_sum_title: "Founding Partner · 12 Months Unlimited",
      modal_sum_sub: "Instant activation · Stripe iDEAL / Card / Apple Pay · Auto PDF BTW invoice",
      modal_sum_breakdown: "€247,11 net + €51,89 BTW (21%)",
      f_company: "Company name *",
      f_kvk: "KVK number (8 digits) *",
      f_contact: "Contact name *",
      f_email: "Work email *",
      f_billing: "Billing email <span class='opt'>(optional)</span>",
      f_phone: "Phone <span class='opt'>(optional)</span>",
      b2b_checkbox_text: "I confirm I am purchasing as a registered business (KVK) and agree to the Extra Shift <a href='/terms/' target='_blank' rel='noopener'>B2B Terms &amp; Conditions</a> (no 14-day consumer withdrawal right).",
      modal_submit: "Proceed to Stripe Checkout: €299,00 →",
      modal_foot: "Secured by Stripe · iDEAL, Card & Apple Pay · Automatic Dutch VAT invoice (NL005617198B42)",
    },
    nl: {
      edition_label: "FOUNDING PARTNER",
      edition_text: "<strong>27 plekken voor €299/jaar</strong> · Daarna het standaard jaartarief",
      edition_cta: "Claim 1 van 27 plekken →",
      nav_workers: "Voor Werknemers",
      nav_companies: "Voor Bedrijven",
      nav_pricing: "Tarieven",
      nav_faq: "FAQ",
      nav_portal: "Bedrijfsportaal",
      nav_post: "Plaats een Dienst",
      hero_kicker: "NEDERLAND · JOUW TIJD IS MEER WAARD",
      hero_h1_top: "Jouw tijd is meer waard.",
      hero_h1_accent: "Direct uitbetaald.",
      hero_lead: "Flexibele magazijn-, EPT-, logistiek- en horecadiensten in heel Nederland, voor internationale en lokale werknemers. Altijd gratis, en je werkt op de loonlijst.",
      store_ios_small: "DOWNLOAD IN DE",
      store_android_small: "ONTDEK HET OP",
      hero_companies_cta: "Voor Bedrijven →",
      m1_sub: "Altijd gratis voor werknemers",
      m2_title: "Op de loonlijst",
      m2_sub: "Geen commissie per uur",
      m3_title: "Geen KVK Nodig",
      m3_sub: "Bekijk & reageer binnen minuten",
      phone_direct_kicker: "DIRECT IN DIENST",
      phone_direct_title: "Op de loonlijst bij het bedrijf of uitzendbureau",
      phone_direct_sub: "Werkgevers regelen je contract, loonheffingen en wettelijke dekking.",
      phone_shift_title: "Magazijn Orderpicker (8u Dienst)",
      phone_shift_co: "Brabant Logistics Hub · Tilburg",
      phone_pay_pill: "Wekelijks betaald",
      phone_rate: "€16,50 / u · betaald door werkgever",
      phone_arrive: "Aanwezig om 06:00",
      phone_spots: "2 plekken vrij",
      phone_join: "Aanmelden",
      c1_kicker: "Voor Bedrijven · Lanceringsaanbod",
      c1_title: "Vul spoeddiensten zonder uurcommissie",
      c1_desc: "Direct aannemen op eigen contract via een direct-hiring SaaS-platform (geen uitzendbureau · €0 kosten voor werknemers).",
      c1_li1: "5 gratis diensten bij standaard uitbetaling",
      c1_li2: "Onbeperkt gratis t/m 27 feb met geverifieerde Instant Pay",
      c1_li3: "Founding Partner: €299/jaar onbeperkt (incl. 21% btw · beperkt aantal bedrijven, t/m 27 feb)",
      c2_kicker: "Voor Werknemers · 100% Gratis",
      c2_title: "Heldere vergoeding voordat je accepteert",
      c2_desc: "Bekijk directe diensten rond Tilburg, Eindhoven en Rotterdam met duidelijke netto-indicatie en directe betaling door de werkgever.",
      c2_li1: "€0,00 voor altijd, geen verborgen inhoudingen",
      c2_li2: "Engels- en Nederlandstalige app door heel Nederland",
      c2_li3: "Directe betaling door de werkgever (wekelijks of direct indien aangeboden)",
      c3_kicker: "Transparante SaaS-tarieven",
      c3_title: "Vaste pakketten vanaf 27 februari",
      c3_desc: "Voorspelbare kosten per geplaatste dienst of per maand, nooit een percentage van het loon.",
      c3_li1: "€24,99 Pay-per-Post per dienst",
      c3_li2: "€79/maand Starter (tot 10 diensten)",
      c3_li3: "€149/maand Pro (onbeperkt diensten)",
      c3_btw: "Alle zakelijke tarieven zijn incl. 21% btw. Werknemers betalen altijd €0.",
      ed_kicker: "VOOR BEDRIJVEN · DIRECT SAAS",
      ed_h2: "Direct aannemen.<br>Vast jaartarief.",
      ed_intro: "Plaats magazijn-, EPT-, logistiek- en horecadiensten in heel Nederland zonder opslag per gewerkt uur. Digitale onboarding, directe activatie, automatische Nederlandse btw-factuur.",
      ed_meta_l: "FOUNDING PARTNER · EDITIE 01–30",
      ed_meta_r: "T/M 27 FEB 2027",
      ed_offer_h: "12 maanden onbeperkt diensten.<br>Dertig founding bedrijven.",
      ed_offer_p: "Eén digitale checkout via Stripe (iDEAL, kaart of Apple Pay). Je bedrijfsaccount wordt direct voor een volledig jaar geactiveerd en je btw-factuur volgt automatisch.",
      ed_price_sub: "/ jaar<br>incl. 21% btw",
      ed_price_old: "€1.788 / jaar Pro (incl. 21% btw)",
      ed_price_save: "Bespaar €1.489 / jaar t.o.v. Pro (incl. 21% btw)",
      ed_cta: "Claim 1 van 27 plekken",
      ed_cta_meta: "Stripe · iDEAL · Kaart · Apple Pay<br>€247,11 netto + €51,89 btw",
      ed_reg_l: "LIVE REGISTER · BIJGEWERKT PER BETALING",
      ed_reg_r: "30 <span>/ 30 vrij</span>",
      spec1_k: "Activatie",
      spec1_v: "Direct na betaling",
      spec2_k: "Commissie",
      spec2_v: "€0 per gewerkt uur",
      spec3_k: "Facturatie",
      spec3_v: "Auto PDF · NL005617198B42",
      spec4_k: "Proefoptie",
      spec4_v: "5 gratis diensten · ∞ Instant Pay",
      tbl_title: "STANDAARDTARIEVEN · VANAF 27 FEBRUARI 2027",
      tbl_note: "Alle standaardtarieven incl. 21% btw · Altijd €0,00 voor werknemers",
      r1_desc: "Vast bedrag per geplaatste dienst, geen maandelijks abonnement",
      r1_tag: "OP AANVRAAG",
      r2_desc: "Tot 10 geplaatste diensten per maand op alle locaties",
      r2_tag: "MAANDELIJKS",
      r3_desc: "Onbeperkt maandelijkse diensten & voorrang in zichtbaarheid",
      r3_tag: "ONBEPERKT",
      faq_kicker: "B2B WERKGEVERS FAQ",
      faq_title: "Veelgestelde vragen van Nederlandse werkgevers",
      faq1_q: "Is Extra Shift een uitzendbureau en voldoet het aan de WAADI?",
      faq1_a: "Nee. Extra Shift is een direct-hiring SaaS-platform (geen uitzendbureau). Werkgevers nemen werknemers direct aan op eigen contract (bijv. oproepcontract), regelen zelf de loonadministratie en werknemers betalen €0,00, in lijn met art. 9 WAADI.",
      faq2_q: "Wat gebeurt er als een werknemer annuleert of niet komt opdagen?",
      faq2_a: "Elk profiel toont geverifieerde opkomsthistorie en beoordelingen voordat je bevestigt. Bij een annulering wordt je dienst automatisch opnieuw opengesteld voor beschikbare werknemers in de buurt, zonder extra platformkosten binnen Founding Partner of Pro.",
      faq3_q: "Hoe werken betalingen en Nederlandse btw-facturen?",
      faq3_a: "Je betaalt werknemers direct via je eigen salarisadministratie (wekelijks of direct indien aangeboden). Extra Shift raakt geen lonen aan en rekent geen uurcommissie. Voor Founding Partner (€299/jaar incl. 21% btw: €247,11 excl. btw + €51,89 btw) verstuurt Stripe Checkout (iDEAL, kaart, Apple Pay) automatisch een Nederlandse PDF btw-factuur met NL005617198B42 en je KVK-gegevens.",
      faq4_q: "Is er automatische verlenging na 12 maanden?",
      faq4_a: "Nee. Founding Partner is een eenmalige vooruitbetaling voor 12 maanden zonder stilzwijgende verlenging. Je ontvangt 30 dagen voor afloop bericht zodat je vrij kunt kiezen voor Pay-per-Post (€24,99), Starter (€79/mnd), Pro (€149/mnd incl. 21% btw) of stoppen zonder verplichtingen.",
      faq5_q: "Kunnen we Extra Shift testen voordat we Founding Partner kiezen?",
      faq5_a: "Ja. Elk Nederlands bedrijf start met 5 gratis standaard-diensten, of onbeperkt gratis diensten t/m 27 februari 2027 bij geverifieerde Instant Pay, zonder creditcard.",
      modal_kicker: "STRIPE B2B CHECKOUT · FOUNDING PARTNER",
      modal_title: "Claim 1 van 27 Founding Partner plekken",
      modal_sum_title: "Founding Partner · 12 Maanden Onbeperkt",
      modal_sum_sub: "Directe activatie · Stripe iDEAL / Kaart / Apple Pay · Auto PDF btw-factuur",
      modal_sum_breakdown: "€247,11 excl. btw + €51,89 btw (21%)",
      f_company: "Bedrijfsnaam *",
      f_kvk: "KVK-nummer (8 cijfers) *",
      f_contact: "Contactpersoon *",
      f_email: "Zakelijk e-mailadres *",
      f_billing: "Factuur e-mail <span class='opt'>(optioneel)</span>",
      f_phone: "Telefoon <span class='opt'>(optioneel)</span>",
      b2b_checkbox_text: "Ik bevestig dat ik als geregistreerd bedrijf (KVK) bestel en akkoord ga met de Extra Shift <a href='/terms/' target='_blank' rel='noopener'>B2B Algemene Voorwaarden</a> (geen 14 dagen consumenten-herroepingsrecht).",
      modal_submit: "Ga door naar Stripe Checkout: €299,00 →",
      modal_foot: "Beveiligd via Stripe · iDEAL, Kaart & Apple Pay · Automatische NL btw-factuur (NL005617198B42)",
    },
  };

  function isHomePath() {
    const p = window.location.pathname;
    return p === "/" || p === "/index.html" || p === "/nl/" || p === "/nl" || p === "/nl/index.html";
  }
  function getInitialLang() {
    const path = window.location.pathname;
    if (path === "/nl/" || path === "/nl" || path === "/nl/index.html") return "nl";
    if (isHomePath()) return "en";
    const params = new URLSearchParams(window.location.search);
    const q = params.get("lang");
    if (q === "nl" || q === "en") return q;
    try {
      const saved = localStorage.getItem("es_lang");
      if (saved === "nl" || saved === "en") return saved;
    } catch (_) {}
    return "en";
  }

  function applyLang(lang) {
    const dict = DICT[lang] || DICT.en;
    document.documentElement.lang = lang === "nl" ? "nl-NL" : "en";
    try { localStorage.setItem("es_lang", lang); } catch (_) {}

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    const badge = document.getElementById("lang-current-code");
    const flag = document.getElementById("lang-current-flag");
    if (badge) badge.textContent = lang.toUpperCase();
    if (flag) flag.textContent = lang === "nl" ? "🇳🇱" : "🇺🇸";

    document.querySelectorAll(".lang-option").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
    });
    // Homepage-style dropdown on legal pages: keep the active state and pill in sync
    document.querySelectorAll(".lang-dropdown .lang-option").forEach((btn) => {
      const on = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("is-active", on);
      const chk = btn.querySelector(".lang-check");
      if (on && !chk) btn.insertAdjacentHTML("beforeend", '<span class="lang-check">&check;</span>');
      if (!on && chk) chk.remove();
    });
    const pill = document.querySelector(".lang-pill-btn .lang-flag");
    if (pill && document.body.classList.contains("legal-page")) {
      pill.outerHTML = lang === "nl"
        ? '<svg class="lang-flag" width="18" height="13" viewBox="0 0 60 36" aria-hidden="true"><clipPath id="plnl"><rect width="60" height="36" rx="3"/></clipPath><g clip-path="url(#plnl)"><rect width="60" height="12" fill="#AE1C28"/><rect y="12" width="60" height="12" fill="#FFFFFF"/><rect y="24" width="60" height="12" fill="#21468B"/></g></svg>'
        : '<svg class="lang-flag" width="18" height="13" viewBox="0 0 60 36" aria-hidden="true"><clipPath id="plgb"><rect width="60" height="36" rx="3"/></clipPath><g clip-path="url(#plgb)"><rect width="60" height="36" fill="#012169"/><path d="M0,0 L60,36 M60,0 L0,36" stroke="#fff" stroke-width="6"/><path d="M0,0 L60,36 M60,0 L0,36" stroke="#C8102E" stroke-width="3"/><path d="M30,0 V36 M0,18 H60" stroke="#fff" stroke-width="10"/><path d="M30,0 V36 M0,18 H60" stroke="#C8102E" stroke-width="6"/></g></svg>';
    }

    // Legal page toggle sync
    document.querySelectorAll(".legal-doc").forEach((doc) => {
      doc.classList.toggle("active", doc.getAttribute("data-doc-lang") === lang);
    });
    document.querySelectorAll(".legal-lang-pills button").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    const langBtn = document.getElementById("lang-toggle-btn");
    const langMenu = document.getElementById("lang-menu");

    if (langBtn && langMenu) {
      langBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const open = langMenu.classList.toggle("open");
        langBtn.setAttribute("aria-expanded", String(open));
      });
      document.addEventListener("click", () => {
        langMenu.classList.remove("open");
        langBtn.setAttribute("aria-expanded", "false");
      });
    }

    document.querySelectorAll("[data-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lang = btn.getAttribute("data-lang");
        if (isHomePath()) {
          const onNl = window.location.pathname.startsWith("/nl");
          if (lang === "nl" && !onNl) { try { localStorage.setItem("es_lang", "nl"); } catch (_) {} window.location.href = "/nl/" + window.location.hash; return; }
          if (lang === "en" && onNl) { try { localStorage.setItem("es_lang", "en"); } catch (_) {} window.location.href = "/" + window.location.hash; return; }
        }
        applyLang(lang);
        if (langMenu) langMenu.classList.remove("open");
      });
    });

    // Menu drawer toggle
    const menuBtn = document.getElementById("menu-toggle-btn");
    const drawer = document.getElementById("nav-drawer");
    if (menuBtn && drawer) {
      menuBtn.addEventListener("click", () => {
        const open = drawer.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", String(open));
      });
    }

    // Stripe B2B Checkout Modal
    const modal = document.getElementById("checkout-modal");
    const openBtns = document.querySelectorAll("[data-open-checkout]");
    const closeBtn = document.getElementById("modal-close-btn");
    const form = document.getElementById("founding-checkout-form");
    const statusBox = document.getElementById("checkout-status");

    function openModal() {
      if (!modal) return;
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      const firstInput = modal.querySelector("input");
      if (firstInput) setTimeout(() => firstInput.focus(), 50);
    }

    function closeModal() {
      if (!modal) return;
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    openBtns.forEach((btn) => btn.addEventListener("click", (e) => {
      e.preventDefault();
      openModal();
    }));
    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });

    // Support URL param ?checkout=1 for verification
    const params = new URLSearchParams(window.location.search);
    if (params.get("checkout") === "1") openModal();

    if (form && statusBox) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const kvk = (document.getElementById("f-kvk")?.value || "").replace(/\s+/g, "");
        const b2bOk = document.getElementById("f-b2b-confirm")?.checked;
        if (!/^\d{8}$/.test(kvk)) {
          statusBox.className = "modal-status err";
          statusBox.textContent = "Please enter a valid 8-digit Dutch KVK number.";
          return;
        }
        if (!b2bOk) {
          statusBox.className = "modal-status err";
          statusBox.textContent = "Please confirm the mandatory B2B KVK checkbox before proceeding to Stripe Checkout.";
          return;
        }
        statusBox.className = "modal-status ok";
        statusBox.textContent = "Your request has been prepared. Please contact info@extrashift.nl to receive your Stripe iDEAL or card payment link and Dutch VAT invoice within 1 business day.";
      });
    }

    applyLang(getInitialLang());
  });
})();
