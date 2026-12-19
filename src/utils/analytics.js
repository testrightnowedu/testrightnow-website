import { useEffect, useRef } from "react";
import { STUDENT_APP_URL } from "../constants";

/**
 * Conversion & Traffic Intelligence Helper
 * Reuses the existing public/tracker.js `window.trackEvent` bridge without
 * duplicating analytics scripts or collecting PII.
 */
export function trackMarketingEvent(eventName, category = "Marketing Website", label = "", value = null) {
  try {
    if (typeof window !== "undefined" && typeof window.trackEvent === "function") {
      window.trackEvent(eventName, category, label, value);
    }
  } catch {
    // Non-blocking analytics fallback
  }
}

/**
 * Builds an attribution-preserving URL to the Student App (`app.testrightnow.com`),
 * forwarding `refSessionId` and any active UTM parameters from the visitor's session.
 */
export function buildStudentAppUrl(source = "General", { intent = "start_free", plan = null } = {}) {
  const params = new URLSearchParams();

  try {
    const refSessionId = localStorage.getItem("tr_session_id");
    if (refSessionId) {
      params.set("refSessionId", refSessionId);
    }

    const currentParams = new URLSearchParams(window.location.search);
    ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"].forEach((key) => {
      const val = currentParams.get(key);
      if (val) params.set(key, val);
    });
  } catch {
    // Storage or URL access fallback
  }

  if (source) {
    params.set("cta_source", source.toLowerCase().replace(/\s+/g, "_"));
  }
  if (intent) {
    params.set("intent", intent);
  }
  if (plan) {
    params.set("plan", plan);
  }

  const query = params.toString();
  return `${STUDENT_APP_URL}${query ? `/?${query}` : ""}`;
}

/**
 * Tracks a conversion CTA click and navigates cleanly to the Student App.
 */
export function navigateToStudentApp(source = "General", options = {}) {
  const isCheckoutIntent = options.intent === "upgrade_focuser";
  const eventName = isCheckoutIntent ? "pricing_cta_clicked" : "signup_cta_clicked";

  trackMarketingEvent(eventName, "Conversion Funnel", source);

  if (source === "Hero") {
    trackMarketingEvent("hero_cta_clicked", "Hero", "Start Free");
  }

  const targetUrl = buildStudentAppUrl(source, options);
  setTimeout(() => {
    window.location.href = targetUrl;
  }, 120);
}

/**
 * Tracks when a key marketing section enters the viewport (fires at most once per mount).
 */
export function useSectionView(eventName, category, label) {
  const ref = useRef(null);
  const trackedRef = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || trackedRef.current || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !trackedRef.current) {
          trackedRef.current = true;
          trackMarketingEvent(eventName, category, label);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [eventName, category, label]);

  return ref;
}
