import Plausible from "plausible-tracker";

const isProd = import.meta.env.PROD;

const plausible = Plausible({
  domain: "quantum-tec.web.app", // or your custom domain later
  trackLocalhost: true, // enable temporarily if you want to test locally
});

export function analyticsInit() {
  if (!isProd) return;
  plausible.enableAutoPageviews(); // we’ll still call manual pageviews on route change for SPAs
}

export function trackPageview(url: string) {
  if (!isProd) return;
  plausible.trackPageview({ url });
}

export function trackEvent(name: string, props?: Record<string, any>) {
  if (!isProd) return;
  plausible.trackEvent(name, { props });
}