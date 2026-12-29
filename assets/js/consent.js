/*
 * Consent, Google Tag Manager and conversion tracking. See docs/TRACKING.md.
 *
 * - The GTM container ID comes from the data-gtm-id attribute of this script
 *   tag (set in content/site.mjs). Without an ID there is no banner and no
 *   GTM, but the dataLayer events below are still collected harmlessly.
 * - Consent Mode v2 defaults ("denied") are set inline in <head> before this
 *   file runs. GTM is injected only after the visitor agrees to statistics or
 *   marketing. Withdrawing consent deletes Google's cookies.
 * - One delegated click listener tracks phone, e-mail, WhatsApp and quote
 *   links anywhere on the page, including content added later.
 * - Google Maps on /kontakt loads only after a click on "Karte laden".
 */
(function () {
  "use strict";

  var script = document.currentScript;
  var GTM_ID = script && script.getAttribute("data-gtm-id");
  var STORAGE_KEY = "gb-consent-v1";
  var dataLayer = (window.dataLayer = window.dataLayer || []);
  var gtmLoaded = false;

  function gtag() {
    dataLayer.push(arguments);
  }

  /* ---------------- stored choice ---------------- */

  function readChoice() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function saveChoice(choice) {
    choice.date = new Date().toISOString();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(choice));
    } catch (e) {
      /* storage blocked: the choice lasts for this page view */
    }
  }

  /* ---------------- consent mode + GTM ---------------- */

  function applyChoice(choice) {
    var stats = choice.statistics ? "granted" : "denied";
    var ads = choice.marketing ? "granted" : "denied";
    gtag("consent", "update", {
      analytics_storage: stats,
      ad_storage: ads,
      ad_user_data: ads,
      ad_personalization: ads,
    });
    if ((choice.statistics || choice.marketing) && !gtmLoaded) loadGtm();
  }

  function loadGtm() {
    gtmLoaded = true;
    dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtm.js?id=" + encodeURIComponent(GTM_ID);
    document.head.appendChild(s);
  }

  function deleteGoogleCookies() {
    var names = document.cookie.split(";").map(function (c) {
      return c.split("=")[0].trim();
    });
    var host = location.hostname;
    var domains = ["", host, "." + host, "." + host.replace(/^www\./, "")];
    names
      .filter(function (n) {
        return /^(_ga|_gid|_gat|_gcl|_uet|_fbp|IDE|FPID)/.test(n);
      })
      .forEach(function (n) {
        domains.forEach(function (d) {
          document.cookie =
            n + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + (d ? "; domain=" + d : "");
        });
      });
  }

  /* ---------------- banner ---------------- */

  var banner;
  var EN = (document.documentElement.lang || "").slice(0, 2) === "en";
  function t(de, en) {
    return EN ? en : de;
  }

  function buildBanner() {
    banner = document.createElement("div");
    banner.className = "consent-banner";
    banner.setAttribute("role", "dialog");
    banner.setAttribute("aria-live", "polite");
    banner.setAttribute("aria-label", t("Cookie-Einstellungen", "Cookie settings"));
    banner.innerHTML =
      '<div class="consent-banner__inner">' +
      "<p><strong>" + t("Ihre Privatsphäre", "Your privacy") + "</strong></p>" +
      "<p>" +
      t(
        "Mit Ihrer Einwilligung nutzen wir Statistik- und Marketingdienste von Google, um zu verstehen, wie unsere Website genutzt wird, und um Werbung zu messen. " +
          'Mehr in der <a href="/datenschutz">Datenschutzerklärung</a>. Sie können Ihre Wahl jederzeit über „Cookie-Einstellungen“ im Fußbereich ändern.',
        "With your consent we use statistics and marketing services from Google to understand how our website is used and to measure advertising. " +
          'More in our <a href="/en/privacy">privacy policy</a>. You can change your choice at any time via “Cookie settings” in the footer.'
      ) +
      "</p>" +
      '<form class="consent-banner__options" hidden>' +
      '<label><input type="checkbox" checked disabled /> ' + t("Notwendig", "Necessary") + "</label>" +
      '<label><input type="checkbox" name="statistics" /> ' + t("Statistik", "Statistics") + "</label>" +
      '<label><input type="checkbox" name="marketing" /> Marketing</label>' +
      "</form>" +
      '<div class="consent-banner__actions">' +
      '<button type="button" class="btn btn-primary" data-consent="all">' + t("Alle akzeptieren", "Accept all") + "</button>" +
      '<button type="button" class="btn btn-secondary" data-consent="necessary">' + t("Nur notwendige", "Necessary only") + "</button>" +
      '<button type="button" class="link-button" data-consent="settings">' + t("Einstellungen", "Settings") + "</button>" +
      "</div></div>";
    document.body.appendChild(banner);

    banner.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-consent]");
      if (!btn) return;
      var action = btn.getAttribute("data-consent");
      var form = banner.querySelector("form");
      if (action === "settings") {
        form.hidden = false;
        btn.setAttribute("data-consent", "save");
        btn.textContent = t("Auswahl speichern", "Save selection");
        btn.className = "btn btn-secondary";
        return;
      }
      var choice =
        action === "all"
          ? { statistics: true, marketing: true }
          : action === "save"
            ? { statistics: form.statistics.checked, marketing: form.marketing.checked }
            : { statistics: false, marketing: false };
      decide(choice);
    });
  }

  function showBanner(prefill) {
    if (!banner) buildBanner();
    var form = banner.querySelector("form");
    if (prefill) {
      form.statistics.checked = !!prefill.statistics;
      form.marketing.checked = !!prefill.marketing;
    }
    banner.hidden = false;
    var first = banner.querySelector("[data-consent]");
    if (first) first.focus({ preventScroll: true });
  }

  function decide(choice) {
    var before = readChoice();
    saveChoice(choice);
    banner.hidden = true;
    var withdrew =
      before && ((before.statistics && !choice.statistics) || (before.marketing && !choice.marketing));
    if (withdrew) {
      // Tags already running cannot be unloaded: clear cookies and reload
      deleteGoogleCookies();
      location.reload();
      return;
    }
    applyChoice(choice);
  }

  if (GTM_ID) {
    var stored = readChoice();
    if (stored) applyChoice(stored);
    else if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { showBanner(); });
    else showBanner();

    document.addEventListener("click", function (e) {
      if (e.target.closest("[data-cookie-settings]")) {
        e.preventDefault();
        showBanner(readChoice());
      }
    });
  }

  /* ---------------- conversion click tracking ---------------- */

  function clickLocation(el) {
    var section = el.closest("[data-track-location]");
    return section ? section.getAttribute("data-track-location") : "page";
  }

  document.addEventListener(
    "click",
    function (e) {
      var link = e.target.closest("a[href]");
      if (!link) return;
      var href = link.getAttribute("href");
      var event = null;
      if (/^tel:/i.test(href)) event = "click_phone";
      else if (/^mailto:/i.test(href)) event = "click_email";
      else if (/wa\.me\/|api\.whatsapp\.com/i.test(href)) event = "click_whatsapp";
      else if (/^\/(?:kontakt|en\/contact)(?:[#?]|$)|^#(?:anfrage|enquiry)$/.test(href)) event = "click_quote_cta";
      if (!event) return;
      dataLayer.push({
        event: event,
        link_url: href,
        link_text: (link.textContent || "").replace(/\s+/g, " ").trim().slice(0, 100),
        click_location: clickLocation(link),
        page_path: location.pathname,
        page_language: document.documentElement.lang || "de",
      });
    },
    true,
  );

  /* ---------------- Google Maps on click ---------------- */

  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-map-load]");
    if (!btn) return;
    var box = btn.closest("[data-map-src]");
    var iframe = document.createElement("iframe");
    iframe.src = box.getAttribute("data-map-src");
    iframe.title = box.getAttribute("data-map-title") || (document.documentElement.lang === "en" ? "Map" : "Karte");
    iframe.loading = "lazy";
    iframe.referrerPolicy = "no-referrer-when-downgrade";
    iframe.allowFullscreen = true;
    box.replaceWith(iframe);
    dataLayer.push({ event: "map_loaded", page_path: location.pathname });
  });
})();
