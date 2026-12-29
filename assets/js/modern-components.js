// Page interactions for gbreklamebau.com. No dependencies.
// Header, footer and form are real HTML (written by scripts/build.mjs), so
// nothing here is needed to read the content; it only adds behaviour.
// G & B Reklamebau 2026

// Language of the page (<html lang>): German by default, English under /en/
var GB_EN = (document.documentElement.lang || "").slice(0, 2) === "en";
function gbT(de, en) {
  return GB_EN ? en : de;
}

(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function ready(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn);
    else fn();
  }

  ready(function () {
    initMobileMenu();
    initSubMenus();
    initScrollHeader();
    initScrollToTop();
    initFaq();
    initSlideshow();
    initLightbox();
    initGalleryToggle();
    initReveal();
    initCounters();
    // Seasonal snow toggle (snow.js renders nothing outside Dec 1 to Jan 6)
    if (window.gbSnow) window.gbSnow.mountToggle(document.getElementById("headerControls"));
  });

  /* ---------------- header ---------------- */

  function initMobileMenu() {
    var toggle = document.getElementById("mobileMenuToggle");
    var menu = document.getElementById("navMenu");
    if (!toggle || !menu) return;

    function setOpen(open) {
      menu.classList.toggle("active", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? gbT("Menü schließen", "Close menu") : gbT("Menü öffnen", "Open menu"));
      var icon = toggle.querySelector(".fa");
      if (icon) {
        icon.classList.toggle("fa-bars", !open);
        icon.classList.toggle("fa-times", open);
      }
    }

    toggle.addEventListener("click", function () {
      setOpen(!menu.classList.contains("active"));
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("click", function (e) {
      if (!menu.contains(e.target) && !toggle.contains(e.target)) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("active")) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  // Dropdowns in the main navigation. Desktop opens on hover / keyboard focus
  // (CSS); the chevron button opens it on touch and in the mobile menu.
  function initSubMenus() {
    var items = document.querySelectorAll(".nav-menu .has-sub");
    if (!items.length) return;

    function close(li) {
      li.classList.remove("open");
      var b = li.querySelector(".sub-toggle");
      if (b) b.setAttribute("aria-expanded", "false");
    }

    Array.prototype.forEach.call(items, function (li) {
      var btn = li.querySelector(".sub-toggle");
      if (!btn) return;
      // Open by default in the mobile menu on the section you are in
      if (li.querySelector(".active") && window.matchMedia("(max-width: 1100px)").matches) {
        li.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        var open = !li.classList.contains("open");
        Array.prototype.forEach.call(items, close);
        li.classList.toggle("open", open);
        btn.setAttribute("aria-expanded", String(open));
      });
      li.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && li.classList.contains("open")) {
          e.stopPropagation();
          close(li);
          btn.focus();
        }
      });
    });

    document.addEventListener("click", function (e) {
      // The burger button only opens the panel; leave the fold-outs as they are
      if (e.target.closest("#mobileMenuToggle")) return;
      Array.prototype.forEach.call(items, function (li) {
        if (!li.contains(e.target)) close(li);
      });
    });
  }

  function initScrollHeader() {
    var header = document.getElementById("mainHeader");
    if (!header) return;
    var onScroll = function () {
      header.classList.toggle("scrolled", window.pageYOffset > 100);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function initScrollToTop() {
    var btn = document.getElementById("scrollToTop");
    if (!btn) return;
    window.addEventListener(
      "scroll",
      function () {
        btn.classList.toggle("visible", window.pageYOffset > 300);
      },
      { passive: true },
    );
    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  /* ---------------- FAQ accordion ---------------- */

  function initFaq() {
    document.addEventListener("click", function (e) {
      var btn = e.target.closest(".faq-question");
      if (!btn) return;
      var answer = document.getElementById(btn.getAttribute("aria-controls"));
      if (!answer) return;
      var open = btn.getAttribute("aria-expanded") !== "true";
      // one open answer per list
      var list = btn.closest(".faq-list") || document;
      list.querySelectorAll('.faq-question[aria-expanded="true"]').forEach(function (other) {
        if (other === btn) return;
        other.setAttribute("aria-expanded", "false");
        var a = document.getElementById(other.getAttribute("aria-controls"));
        if (a) a.classList.remove("open");
      });
      btn.setAttribute("aria-expanded", String(open));
      answer.classList.toggle("open", open);
    });
  }

  /* ---------------- homepage slideshow ---------------- */

  function initSlideshow() {
    var images = document.querySelectorAll(".image-slideshow .slideshow-image");
    if (images.length < 2 || reduceMotion) return;
    var current = 0;
    setInterval(function () {
      if (document.hidden) return;
      images[current].classList.remove("active");
      current = (current + 1) % images.length;
      images[current].classList.add("active");
    }, 3500);
  }

  /* ---------------- gallery lightbox ---------------- */

  function initLightbox() {
    document.addEventListener("click", function (e) {
      var link = e.target.closest("a[data-lightbox]");
      if (!link || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      var thumb = link.querySelector("img");
      var opener = document.activeElement;

      var modal = document.createElement("div");
      modal.className = "gallery-modal";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.setAttribute("aria-label", thumb ? thumb.alt : "Bild");
      modal.innerHTML =
        '<div class="modal-content"><button type="button" class="modal-close" aria-label="' + gbT("Schließen", "Close") + '">&times;</button><img alt="" /></div>';
      var big = modal.querySelector("img");
      big.src = link.getAttribute("href");
      big.alt = thumb ? thumb.alt : "";
      document.body.appendChild(modal);
      document.body.style.overflow = "hidden";
      var close = modal.querySelector(".modal-close");
      close.focus();

      function dismiss() {
        modal.remove();
        document.body.style.overflow = "";
        document.removeEventListener("keydown", onKey);
        if (opener) opener.focus();
      }
      function onKey(ev) {
        if (ev.key === "Escape") dismiss();
      }
      close.addEventListener("click", dismiss);
      modal.addEventListener("click", function (ev) {
        if (ev.target === modal) dismiss();
      });
      document.addEventListener("keydown", onKey);
    });
  }

  /* ---------------- collapsible galleries ---------------- */

  // Long reference galleries show their first rows and a button for the rest.
  // All photos stay in the HTML (search engines and no-JS visitors see them);
  // CSS hides the extra ones while .is-collapsed is set. Hidden images are
  // lazy, so they are not downloaded until the gallery is opened.
  // Visible counts must match the CSS in modern-style.css (4 / 6 / 8).
  function initGalleryToggle() {
    var grids = document.querySelectorAll(".gallery-grid:not(.gallery-grid--feature)");
    if (!grids.length) return;
    var mqDesktop = window.matchMedia("(min-width: 1100px)");
    var mqTablet = window.matchMedia("(min-width: 600px)");
    function visibleCount() {
      return mqDesktop.matches ? 8 : mqTablet.matches ? 6 : 4;
    }

    var toggles = [];
    Array.prototype.forEach.call(grids, function (grid, i) {
      var total = grid.querySelectorAll(".gallery-item").length;
      if (total <= 4) return;
      if (!grid.id) grid.id = "galerie-" + (i + 1);
      grid.classList.add("is-collapsible", "is-collapsed");

      var wrap = document.createElement("div");
      wrap.className = "gallery-more";
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-secondary gallery-toggle";
      btn.setAttribute("aria-controls", grid.id);
      btn.setAttribute("aria-expanded", "false");
      wrap.appendChild(btn);
      grid.parentNode.insertBefore(wrap, grid.nextSibling);

      function label() {
        var open = !grid.classList.contains("is-collapsed");
        btn.innerHTML =
          (open
            ? gbT("Weniger anzeigen", "Show fewer")
            : gbT("Alle " + total + " Projekte anzeigen", "Show all " + total + " projects")) +
          ' <i class="fa fa-plus" aria-hidden="true"></i>';
        btn.setAttribute("aria-expanded", open ? "true" : "false");
        // Nothing to fold away when every photo already fits
        wrap.hidden = total <= visibleCount();
      }

      btn.addEventListener("click", function () {
        var opening = grid.classList.contains("is-collapsed");
        grid.classList.toggle("is-collapsed", !opening);
        label();
        if (!opening) {
          // Folding up from far below: bring the gallery start back into view
          var section = grid.closest("section") || grid;
          if (section.getBoundingClientRect().top < 0) {
            section.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
          }
        }
      });

      label();
      toggles.push(label);
    });

    function relabel() {
      toggles.forEach(function (fn) {
        fn();
      });
    }
    [mqDesktop, mqTablet].forEach(function (mq) {
      if (mq.addEventListener) mq.addEventListener("change", relabel);
      else if (mq.addListener) mq.addListener(relabel);
    });
  }

  /* ---------------- reveal on scroll ---------------- */

  // Cards are only hidden by CSS when JS runs and motion is allowed
  // (html.js, see modern-style.css), so content never depends on this.
  function initReveal() {
    var items = document.querySelectorAll(".product-card, .gallery-item");
    if (!("IntersectionObserver" in window) || reduceMotion) {
      items.forEach(function (el) {
        el.classList.add("animate");
      });
      return;
    }
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
    );
    items.forEach(function (el) {
      io.observe(el);
    });
  }

  /* ---------------- counters ---------------- */

  function initCounters() {
    var counters = document.querySelectorAll(".stat-number[data-target]");
    if (!counters.length || reduceMotion || !("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          io.unobserve(entry.target);
          var el = entry.target;
          var target = parseInt(el.getAttribute("data-target"), 10);
          var start = performance.now();
          (function tick(now) {
            var p = Math.min(1, (now - start) / 1600);
            el.textContent = Math.floor(target * (1 - Math.pow(1 - p, 3))) + "+";
            if (p < 1) requestAnimationFrame(tick);
          })(start);
        });
      },
      { threshold: 0.5 },
    );
    counters.forEach(function (c) {
      io.observe(c);
    });
  }
})();

// ------------------------------------------------------------------
// Quote form: one shared handler for every .contact-form on the site.
// Sends JSON to the site's own endpoint (Cloudflare Worker, see worker/quote.js)
// and falls back to the form's Formspree action if that endpoint is missing,
// unreachable, too slow or failing (anything except 200 and 400).
// Errors are shown inline next to the field, never as pop-ups.
// ------------------------------------------------------------------
var QUOTE = {
  timeoutMs: 15000,
  minFillMs: 3000,
  phoneHref: "tel:+436642242907",
  phoneText: "+43 664 22 42 907",
  email: "office@gbreklamebau.com",
  fields: ["name", "company", "email", "phone", "interest", "message", "lang", "_gotcha"],
  messages: {
    name: gbT("Bitte geben Sie Ihren Namen an.", "Please enter your name."),
    email: gbT("Bitte geben Sie eine gültige E-Mail-Adresse an.", "Please enter a valid email address."),
    phone: gbT("Bitte prüfen Sie Ihre Telefonnummer.", "Please check your phone number."),
    message: gbT("Bitte beschreiben Sie kurz Ihr Anliegen.", "Please briefly describe what you need."),
  },
};

document.addEventListener("submit", function (e) {
  var form = e.target.closest(".contact-form");
  if (!form) return;
  e.preventDefault();
  if (form.dataset.sending === "true") return;
  if (!validateQuote(form)) return;
  submitQuote(form);
});

// Clear a field's error as soon as it is corrected
document.addEventListener("input", function (e) {
  var field = e.target;
  if (!field.closest || !field.closest(".contact-form")) return;
  if (field.getAttribute("aria-invalid") === "true" && field.checkValidity()) clearFieldError(field);
});

function validateQuote(form) {
  var firstInvalid = null;
  form.querySelectorAll("input, textarea, select").forEach(function (field) {
    if (field.name === "_gotcha" || !field.willValidate) return;
    if (field.checkValidity()) {
      clearFieldError(field);
    } else {
      showFieldError(field, QUOTE.messages[field.name] || field.validationMessage);
      if (!firstInvalid) firstInvalid = field;
    }
  });
  if (firstInvalid) firstInvalid.focus();
  return !firstInvalid;
}

function showFieldError(field, message) {
  var id = field.id + "-error";
  var el = document.getElementById(id);
  if (!el) {
    el = document.createElement("p");
    el.className = "field-error";
    el.id = id;
    field.insertAdjacentElement("afterend", el);
  }
  el.textContent = message;
  field.setAttribute("aria-invalid", "true");
  field.setAttribute("aria-describedby", id);
}

function clearFieldError(field) {
  var el = document.getElementById(field.id + "-error");
  if (el) el.remove();
  field.removeAttribute("aria-invalid");
  field.removeAttribute("aria-describedby");
}

function submitQuote(form) {
  var btn = form.querySelector(".submit-btn");
  var btnHtml = btn ? btn.innerHTML : "";
  var data = new FormData(form);
  var container = form.closest("[data-track-location]");

  var payload = {};
  QUOTE.fields.forEach(function (name) {
    payload[name] = String(data.get(name) || "");
  });
  payload.form_id = form.id + (container ? ":" + container.getAttribute("data-track-location") : "");
  payload.page = window.location.pathname;
  payload.fill_ms = Math.round(performance.now());

  clearQuoteMessages(form);
  form.dataset.sending = "true";
  if (btn) {
    btn.disabled = true;
    btn.innerHTML = '<i class="fa fa-spinner fa-spin" aria-hidden="true"></i> ' + gbT("Wird gesendet …", "Sending …");
  }

  function done() {
    form.dataset.sending = "false";
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = btnHtml;
    }
  }

  postWithTimeout(form.dataset.endpoint || "/api/quote", {
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(payload),
  })
    .then(function (res) {
      if (res.status === 200 || res.status === 400) {
        return res.json().then(function (body) {
          if (res.status === 200 && body && body.ok) {
            return { ok: true, filtered: !!body.filtered, channel: "api" };
          }
          // 400: the server's message, no fallback
          return { ok: false, message: (body && body.error) || null };
        });
      }
      throw new Error("endpoint " + res.status);
    })
    .catch(function (err) {
      console.warn("Quote endpoint unavailable, using fallback:", err.message);
      return fallbackSubmit(form, data, payload);
    })
    .then(function (result) {
      done();
      if (result.ok) {
        showQuoteSuccess(form, payload, result);
      } else {
        showQuoteError(form, result.message);
      }
    });
}

function fallbackSubmit(form, data, payload) {
  // Obvious bots: pretend success, send nothing, track nothing
  if (payload._gotcha || payload.fill_ms < QUOTE.minFillMs) {
    return Promise.resolve({ ok: true, filtered: true, channel: "fallback" });
  }
  data.append("page", payload.page);
  data.append("form_id", payload.form_id);
  return postWithTimeout(form.action, {
    headers: { Accept: "application/json" },
    body: data,
  })
    .then(function (res) {
      if (res.ok) return { ok: true, filtered: false, channel: "fallback" };
      return { ok: false, message: null };
    })
    .catch(function () {
      return { ok: false, message: null };
    });
}

function postWithTimeout(url, init) {
  var controller = "AbortController" in window ? new AbortController() : null;
  var timer = setTimeout(function () {
    if (controller) controller.abort();
  }, QUOTE.timeoutMs);
  init.method = "POST";
  if (controller) init.signal = controller.signal;
  return fetch(url, init).finally(function () {
    clearTimeout(timer);
  });
}

function clearQuoteMessages(form) {
  form.querySelectorAll(".form-alert").forEach(function (el) {
    el.remove();
  });
}

function showQuoteSuccess(form, payload, result) {
  // Counted only for real, delivered leads (never for filtered spam)
  if (!result.filtered) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "generate_lead",
      form_id: payload.form_id,
      form_location: payload.form_id.split(":")[1] || "page",
      page_path: payload.page,
      page_language: document.documentElement.lang || "de",
      lead_service: payload.interest || "nicht_angegeben",
      lead_channel: result.channel,
    });
  }

  form.reset();
  form.hidden = true;

  var panel = document.createElement("div");
  panel.className = "form-success";
  panel.setAttribute("role", "status");
  panel.setAttribute("tabindex", "-1");
  panel.innerHTML =
    '<p class="eyebrow">' + gbT("Anfrage erhalten", "Enquiry received") + "</p>" +
    '<h3 class="form-success__title"></h3>' +
    "<p>" +
    gbT(
      "Wir melden uns so bald wie möglich bei Ihnen. Wenn es eilt, rufen Sie uns an: ",
      "We will get back to you as soon as possible. If it is urgent, call us: "
    ) +
    '<a href="' + QUOTE.phoneHref + '">' + QUOTE.phoneText + "</a></p>";
  var firstName = payload.name.trim().split(/\s+/)[0];
  panel.querySelector(".form-success__title").textContent =
    gbT("Vielen Dank", "Thank you") + (firstName ? ", " + firstName : "") + "!";

  form.insertAdjacentElement("afterend", panel);
  panel.focus({ preventScroll: true });
  panel.scrollIntoView({ behavior: "smooth", block: "center" });
}

function showQuoteError(form, message) {
  var alert = document.createElement("div");
  alert.className = "form-alert form-alert--error";
  alert.setAttribute("role", "alert");
  if (message) {
    alert.textContent = message;
  } else {
    alert.innerHTML =
      gbT(
        "Ihre Anfrage konnte leider nicht gesendet werden. Bitte rufen Sie uns an unter ",
        "Sorry, your enquiry could not be sent. Please call us on "
      ) +
      '<a href="' + QUOTE.phoneHref + '">' + QUOTE.phoneText + "</a>" +
      gbT(" oder schreiben Sie an ", " or email ") +
      '<a href="mailto:' + QUOTE.email + '">' + QUOTE.email + "</a>.";
  }
  var btn = form.querySelector(".submit-btn");
  btn ? btn.insertAdjacentElement("afterend", alert) : form.appendChild(alert);
}
