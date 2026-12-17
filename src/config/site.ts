/**
 * Brand and contact details for the fictional demo firm.
 * Everything here is sample content: the firm, phone number and email are not real.
 */
export const FIRM_NAME = "Palmgate Business Advisors";
export const FIRM_SHORT_NAME = "Palmgate";
export const FIRM_NAME_SUFFIX = "Business Advisors";

export const DEMO_CONTACT = {
  phone: "(555) 010-0199",
  phoneHref: "tel:+15550100199",
  email: "hello@example.com",
  location: "Sarasota, FL",
} as const;

/** localStorage key and <html> attribute used to remember a dismissed demo banner. */
export const DEMO_BANNER_STORAGE_KEY = "demo-banner-dismissed";
export const DEMO_BANNER_DISMISSED_ATTR = "data-demo-banner-dismissed";

/**
 * Runs in <head> before first paint so a previously dismissed banner never flashes.
 * The CSS rule in app/globals.css hides the banner while the attribute is set.
 * It also sets data-js, which lets scroll-reveal styles hide content only when
 * JavaScript is running (content stays visible without JS).
 */
export const demoBannerDismissedScript = `(function(){document.documentElement.setAttribute("data-js","");try{if(localStorage.getItem("${DEMO_BANNER_STORAGE_KEY}")==="1")document.documentElement.setAttribute("${DEMO_BANNER_DISMISSED_ATTR}","")}catch(e){}})()`;

export const DEMO_BUILDER = {
  name: "GMAX Digital Solutions",
  url: "https://gmaxdigitals.com",
} as const;
