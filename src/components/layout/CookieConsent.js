import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Cookie, X } from "lucide-react";
import "./CookieConsent.css";

/**
 * Cookie notice wired to Google Consent Mode v2.
 * public/index.html sets every consent type to "denied" before GTM loads and re-applies a stored
 * choice on each visit; this banner only asks once and sends the "update" when the visitor decides.
 * The site sets no advertising tags, so the choice covers analytics only and ad signals stay denied.
 */
export const CONSENT_KEY = "joc-consent";
const OPEN_EVENT = "joc:open-cookie-settings";

export function readConsent() {
  try {
    return JSON.parse(localStorage.getItem(CONSENT_KEY) || "null");
  } catch {
    return null;
  }
}

/** Re-open the banner, e.g. from the footer's "Cookie settings" link. */
export const openCookieSettings = () => window.dispatchEvent(new Event(OPEN_EVENT));

function applyConsent(analytics) {
  const choice = { analytics, v: 1, at: new Date().toISOString() };
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify(choice));
  } catch {
    /* storage blocked: the choice still applies for this page view */
  }
  const gtag =
    window.gtag ||
    function gtag() {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push(arguments); // eslint-disable-line prefer-rest-params
    };
  gtag("consent", "update", { analytics_storage: analytics ? "granted" : "denied" });
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: "cookie_consent_update", analytics_consent: analytics ? "granted" : "denied" });
}

function CookieConsent() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Never bake the banner into prerendered HTML (the prerender runs in automated Chrome).
    if (navigator.webdriver) return undefined;
    if (!readConsent()) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, reopen);
    return () => window.removeEventListener(OPEN_EVENT, reopen);
  }, []);

  if (!open) return null;

  const decide = (analytics) => {
    applyConsent(analytics);
    setOpen(false);
  };

  return (
    <section className="jocconsent" role="dialog" aria-live="polite" aria-labelledby="jocconsent-title">
      <button
        type="button"
        className="jocconsent-close"
        aria-label="Close and keep analytics off"
        onClick={() => decide(false)}
      >
        <X size={16} />
      </button>
      <div className="jocconsent-head">
        <span className="jocconsent-icon" aria-hidden="true">
          <Cookie size={18} />
        </span>
        <h2 id="jocconsent-title">Cookies on justonclick.in</h2>
      </div>
      <p>
        We'd like to use Google Analytics cookies to see which pages are useful and improve the
        site. They're off unless you allow them. See our <Link to="/privacy-policy">Privacy Policy</Link>.
      </p>
      <div className="jocconsent-actions">
        <button type="button" className="jocconsent-btn jocconsent-btn-primary" onClick={() => decide(true)}>
          Allow analytics
        </button>
        <button type="button" className="jocconsent-btn" onClick={() => decide(false)}>
          Decline
        </button>
      </div>
    </section>
  );
}

export default CookieConsent;
