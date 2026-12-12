// Google Analytics 4. Loads only when REACT_APP_GA_ID (e.g. "G-XXXXXXXXXX")
// is set at build time, for example in Netlify's environment variables.
export function initAnalytics() {
  const gaId = process.env.REACT_APP_GA_ID;
  if (!gaId || !/^G-[A-Z0-9]+$/.test(gaId)) {
    return;
  }
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", gaId);
}
