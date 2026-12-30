/* Meir Concierge ads measurement. Dormant until a dedicated Concierge
   Pixel ID is set below. Never reuse the MLIB FIT pixel here.
   No event fires on a button click. lead_created fires only from
   thank-you.html, which the request form redirects to after a
   submission is accepted. No form answers or personal details are sent. */
(function () {
  "use strict";
  var PIXEL_ID = "7DBkud15gUtjf8HhQJzNQo"; // dedicated Meir Concierge pixel (Amber, Dec 29, 2026)
  var CONSENT_KEY = "meir-concierge-measurement-consent";
  var LEAD_KEY = "meir-concierge-lead-event-id";

  function storedConsent() {
    try { return window.localStorage.getItem(CONSENT_KEY); } catch (e) { return null; }
  }
  function saveConsent(value) {
    try { window.localStorage.setItem(CONSENT_KEY, value); } catch (e) {}
  }

  var initialized = false;
  function loadPixel() {
    if (!PIXEL_ID || initialized) return;
    initialized = true;
    if (!window.oaiq) {
      var q = function () { q.q.push(arguments); };
      q.q = [];
      window.oaiq = q;
      var js = document.createElement("script");
      js.async = true;
      js.src = "https://bzrcdn.openai.com/sdk/oaiq.min.js";
      document.head.appendChild(js);
    }
    window.oaiq("consent", storedConsent() === "granted");
    window.oaiq("init", { pixelId: PIXEL_ID });
  }

  function showConsentBanner() {
    if (!PIXEL_ID || storedConsent() !== null || !document.body) return;
    var bar = document.createElement("div");
    bar.setAttribute("role", "region");
    bar.setAttribute("aria-label", "Measurement choice");
    bar.style.cssText = "position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;background:#1c2430;color:#fff;border-radius:14px;padding:16px 18px;font:16px/1.5 -apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.25)";
    bar.innerHTML = "<div style='margin-bottom:10px'>We use measurement cookies to see which ads lead to visit requests. Nothing from your request form is shared.</div>";
    function button(label, value) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = label;
      b.style.cssText = "margin-right:10px;padding:10px 18px;border-radius:999px;border:1px solid #d4af6a;background:" + (value === "granted" ? "#d4af6a;color:#141414" : "transparent;color:#fff") + ";font-weight:700;cursor:pointer";
      b.addEventListener("click", function () {
        saveConsent(value);
        loadPixel();
        if (window.oaiq) window.oaiq("consent", value === "granted");
        bar.remove();
        if (value === "granted") maybeFireLead();
      });
      return b;
    }
    bar.appendChild(button("Allow", "granted"));
    bar.appendChild(button("Decline", "denied"));
    document.body.appendChild(bar);
  }

  function leadEventId() {
    try {
      var existing = window.sessionStorage.getItem(LEAD_KEY);
      if (existing) return existing;
      var id = "concierge-lead-" + (window.crypto && crypto.randomUUID ? crypto.randomUUID() : Date.now() + "-" + Math.random().toString(36).slice(2));
      window.sessionStorage.setItem(LEAD_KEY, id);
      return id;
    } catch (e) {
      return "concierge-lead-" + Date.now();
    }
  }

  function maybeFireLead() {
    if (!document.body || document.body.getAttribute("data-lead-confirmed") !== "true") return;
    if (!PIXEL_ID || storedConsent() !== "granted") return;
    loadPixel();
    window.oaiq("measure", "lead_created", { type: "customer_action" }, { event_id: leadEventId() });
  }

  window.MeirConciergeTracking = {
    configured: function () { return Boolean(PIXEL_ID); },
    setConsent: function (granted) {
      saveConsent(granted ? "granted" : "denied");
      loadPixel();
      if (window.oaiq) window.oaiq("consent", Boolean(granted));
      if (granted) maybeFireLead();
    }
  };

  function start() {
    if (!PIXEL_ID) return; // dormant: no script, no cookies, no banner
    loadPixel();
    showConsentBanner();
    maybeFireLead();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
