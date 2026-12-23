// Sticky call-to-action bar, shown at 900px and below (see .sticky-cta in modern-style.css)
// G & B Reklamebau 2026
(function () {
  var config = {
    label: "Schnellkontakt",
    phone: "tel:+436642242907",
    phoneText: "Jetzt anrufen",
    contactText: "Anfrage senden",
  };

  // Resolve site-root links from this script's URL so /blog/ pages work too
  var scriptSrc = document.currentScript && document.currentScript.src;
  var contactHref = scriptSrc
    ? new URL("../../contact.html", scriptSrc).href
    : "contact.html";

  function render() {
    if (document.querySelector(".sticky-cta")) return;

    var nav = document.createElement("nav");
    nav.className = "sticky-cta print-hidden";
    nav.setAttribute("aria-label", config.label);
    nav.setAttribute("data-track-location", "sticky_bar");

    var call = document.createElement("a");
    call.href = config.phone;
    call.className = "sticky-cta__action sticky-cta__action--primary";
    call.setAttribute("data-track", "call");
    call.innerHTML =
      '<i class="fa-solid fa-phone" aria-hidden="true"></i><span></span>';
    call.querySelector("span").textContent = config.phoneText;

    var contact = document.createElement("a");
    // On the contact page itself, jump to its form instead of reloading
    var onContactPage = window.location.pathname.split("/").pop() === "contact.html";
    contact.href = onContactPage ? "#contact-form-container" : contactHref;
    contact.className = "sticky-cta__action";
    contact.setAttribute("data-track", "contact");
    contact.textContent = config.contactText;

    nav.appendChild(call);
    nav.appendChild(contact);
    document.body.appendChild(nav);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", render);
  } else {
    render();
  }
})();
