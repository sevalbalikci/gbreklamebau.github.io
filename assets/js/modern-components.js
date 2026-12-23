// Modern Component Loader and Interactions
// G & B Reklamebau 2026

document.addEventListener("DOMContentLoaded", function () {
  // Load Header Component
  loadComponent(
    "components/modern-header.html",
    "header-placeholder",
    function () {
      initMobileMenu();
      initScrollHeader();
      setActiveNavLink();
      // Seasonal snow toggle (snow.js renders nothing outside Dec 1 to Jan 6)
      if (window.gbSnow) {
        window.gbSnow.mountToggle(document.getElementById("headerControls"));
      }
    },
  );

  // Load Footer Component
  loadComponent(
    "components/modern-footer.html",
    "footer-placeholder",
    function () {
      initScrollToTop();
    },
  );

  // Load CTA Section Component
  loadComponent("components/cta-section.html", "cta-placeholder");
});

// Component Loader Function
function loadComponent(url, elementId, callback) {
  const element = document.getElementById(elementId);
  if (!element) return;

  fetch(url)
    .then((response) => {
      // Pages in subfolders (blog/) load components themselves; a relative
      // path that misses must not paste the server's 404 page into the slot.
      if (!response.ok) throw new Error(url + " " + response.status);
      return response.text();
    })
    .then((data) => {
      element.innerHTML = data;
      if (callback) callback();
    })
    .catch((error) => console.error("Error loading component:", error));
}

// Mobile Menu Toggle
function initMobileMenu() {
  const toggle = document.getElementById("mobileMenuToggle");
  const menu = document.getElementById("navMenu");

  if (!toggle || !menu) return;

  toggle.addEventListener("click", function () {
    menu.classList.toggle("active");
    const icon = this.querySelector("i");
    if (menu.classList.contains("active")) {
      icon.classList.remove("fa-bars");
      icon.classList.add("fa-times");
    } else {
      icon.classList.remove("fa-times");
      icon.classList.add("fa-bars");
    }
  });

  // Close menu when clicking on a link
  const navLinks = menu.querySelectorAll("a");
  navLinks.forEach((link) => {
    link.addEventListener("click", function () {
      menu.classList.remove("active");
      const icon = toggle.querySelector("i");
      icon.classList.remove("fa-times");
      icon.classList.add("fa-bars");
    });
  });

  // Close menu when clicking outside
  document.addEventListener("click", function (event) {
    if (!menu.contains(event.target) && !toggle.contains(event.target)) {
      menu.classList.remove("active");
      const icon = toggle.querySelector("i");
      icon.classList.remove("fa-times");
      icon.classList.add("fa-bars");
    }
  });
}

// Scroll Header Effect
function initScrollHeader() {
  const header = document.getElementById("mainHeader");
  if (!header) return;

  let lastScroll = 0;

  window.addEventListener("scroll", function () {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }

    lastScroll = currentScroll;
  });
}

// Set Active Navigation Link
function setActiveNavLink() {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const navLinks = document.querySelectorAll(".nav-link");

  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    if (href === currentPage || (currentPage === "" && href === "index.html")) {
      link.classList.add("active");
    }
  });
}

// Scroll to Top Button
function initScrollToTop() {
  const scrollBtn = document.getElementById("scrollToTop");
  if (!scrollBtn) return;

  window.addEventListener("scroll", function () {
    if (window.pageYOffset > 300) {
      scrollBtn.classList.add("visible");
    } else {
      scrollBtn.classList.remove("visible");
    }
  });

  scrollBtn.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

// Smooth Scroll for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");
    if (href === "#") return;

    e.preventDefault();
    const target = document.querySelector(href);

    if (target) {
      const headerOffset = 100;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition =
        elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  });
});

// Intersection Observer for Animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver(function (entries) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("animate");
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe elements with animation classes
document.addEventListener("DOMContentLoaded", function () {
  const animatedElements = document.querySelectorAll(
    ".product-card, .feature-item, .timeline-content, .gallery-item, .stat-item",
  );
  animatedElements.forEach((el) => {
    observer.observe(el);
  });
});

// ------------------------------------------------------------------
// Quote form: one shared handler for every .contact-form on the site.
// Sends JSON to the site's own endpoint (Cloudflare Worker, see worker/quote.js)
// and falls back to the form's Formspree action if that endpoint is missing,
// unreachable, too slow or failing (anything except 200 and 400).
// ------------------------------------------------------------------
var QUOTE = {
  timeoutMs: 15000,
  minFillMs: 3000,
  phoneHref: "tel:+436642242907",
  phoneText: "+43 664 22 42 907",
  email: "office@gbreklamebau.com",
  fields: ["name", "company", "email", "phone", "interest", "message", "_gotcha"],
};

document.addEventListener("submit", function (e) {
  var form = e.target.closest(".contact-form");
  if (!form) return;
  e.preventDefault();
  if (form.dataset.sending === "true") return;
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  submitQuote(form);
});

function submitQuote(form) {
  var btn = form.querySelector(".submit-btn");
  var btnHtml = btn ? btn.innerHTML : "";
  var data = new FormData(form);
  var container = form.closest("[id]:not(form)");

  var payload = {};
  QUOTE.fields.forEach(function (name) {
    payload[name] = String(data.get(name) || "");
  });
  payload.form_id = form.id + (container ? ":" + container.id : "");
  payload.page = window.location.pathname;
  payload.fill_ms = Math.round(performance.now());

  clearQuoteMessages(form);
  form.dataset.sending = "true";
  if (btn) {
    btn.disabled = true;
    btn.innerHTML = '<i class="fa fa-spinner fa-spin" aria-hidden="true"></i> Wird gesendet...';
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
  if (!result.filtered) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "generate_lead",
      form_id: payload.form_id,
      form_location: payload.page,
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
    '<p class="eyebrow">Anfrage erhalten</p>' +
    '<h3 class="form-success__title"></h3>' +
    "<p>Wir melden uns so bald wie möglich bei Ihnen. Wenn es eilt, rufen Sie uns an: " +
    '<a href="' + QUOTE.phoneHref + '" data-track="call">' + QUOTE.phoneText + "</a></p>";
  var firstName = payload.name.trim().split(/\s+/)[0];
  panel.querySelector(".form-success__title").textContent =
    "Vielen Dank" + (firstName ? ", " + firstName : "") + "!";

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
      "Ihre Anfrage konnte leider nicht gesendet werden. Bitte rufen Sie uns an unter " +
      '<a href="' + QUOTE.phoneHref + '">' + QUOTE.phoneText + "</a> oder schreiben Sie an " +
      '<a href="mailto:' + QUOTE.email + '">' + QUOTE.email + "</a>.";
  }
  var btn = form.querySelector(".submit-btn");
  btn ? btn.insertAdjacentElement("afterend", alert) : form.appendChild(alert);
}

// Counter Animation
function animateCounter(element, target, duration = 2000) {
  let start = 0;
  const increment = target / (duration / 16);

  const timer = setInterval(() => {
    start += increment;
    if (start >= target) {
      element.textContent = target + "+";
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(start) + "+";
    }
  }, 16);
}

// Initialize counters when they come into view
const counterObserver = new IntersectionObserver(
  function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !entry.target.classList.contains("counted")) {
        const target = parseInt(entry.target.getAttribute("data-target"));
        animateCounter(entry.target, target);
        entry.target.classList.add("counted");
      }
    });
  },
  { threshold: 0.5 },
);

document.querySelectorAll(".stat-number").forEach((counter) => {
  counterObserver.observe(counter);
});

// Image Lazy Loading Enhancement
if ("loading" in HTMLImageElement.prototype) {
  const images = document.querySelectorAll('img[loading="lazy"]');
  images.forEach((img) => {
    img.src = img.dataset.src || img.src;
  });
} else {
  // Fallback for browsers that don't support lazy loading
  const script = document.createElement("script");
  script.src =
    "https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js";
  document.body.appendChild(script);
}

// Add parallax effect to hero images
window.addEventListener("scroll", function () {
  const scrolled = window.pageYOffset;
  // Move the grid items, not the images: a photo wrapped in .hero-photo then
  // takes its seasonal snow pile along. `translate` (not `transform`) leaves
  // the hover lift working.
  const parallaxElements = document.querySelectorAll(".hero-image-grid > *");

  parallaxElements.forEach((element, index) => {
    const speed = 0.5 + index * 0.1;
    element.style.translate = `0 ${scrolled * speed * 0.1}px`;
  });
});

// Gallery Modal Functionality
function initGalleryModal() {
  const galleryItems = document.querySelectorAll(".gallery-item");

  galleryItems.forEach((item) => {
    item.addEventListener("click", function () {
      const img = this.querySelector("img");
      if (!img) return;

      // Create modal
      const modal = document.createElement("div");
      modal.className = "gallery-modal";
      modal.innerHTML = `
                <div class="modal-content">
                    <span class="modal-close">&times;</span>
                    <img src="${img.src}" alt="${img.alt}">
                </div>
            `;

      document.body.appendChild(modal);
      document.body.style.overflow = "hidden";

      // Close modal
      const closeBtn = modal.querySelector(".modal-close");
      closeBtn.addEventListener("click", () => {
        modal.remove();
        document.body.style.overflow = "auto";
      });

      modal.addEventListener("click", (e) => {
        if (e.target === modal) {
          modal.remove();
          document.body.style.overflow = "auto";
        }
      });
    });
  });
}

// Initialize gallery on page load
window.addEventListener("load", initGalleryModal);

// Add CSS for gallery modal
const modalStyles = document.createElement("style");
modalStyles.textContent = `
    .gallery-modal {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.95);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease;
    }
    
    .gallery-modal .modal-content {
        position: relative;
        max-width: 90%;
        max-height: 90%;
        animation: scaleIn 0.3s ease;
    }
    
    .gallery-modal img {
        max-width: 100%;
        max-height: 90vh;
        object-fit: contain;
        border-radius: 10px;
    }
    
    .modal-close {
        position: absolute;
        top: -40px;
        right: 0;
        color: white;
        font-size: 40px;
        font-weight: bold;
        cursor: pointer;
        transition: transform 0.3s ease;
    }
    
    .modal-close:hover {
        transform: scale(1.2);
    }
    
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    @keyframes scaleIn {
        from { transform: scale(0.8); opacity: 0; }
        to { transform: scale(1); opacity: 1; }
    }
`;
document.head.appendChild(modalStyles);
