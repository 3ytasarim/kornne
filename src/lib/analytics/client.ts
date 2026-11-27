import { CONSENT_DEFAULTS, consentModeState, type Consent } from "./consent";
import { sanitizeEvent, type EventName } from "./events";

/**
 * Browser runtime (Sprint 10). Basic consent mode: no Google script exists on the page until the visitor grants a
 * category. GA4 / Tag Manager start only with the ANALYTICS choice; the Google Ads tag (when configured) starts only
 * with the MARKETING choice. Every event passes sanitizeEvent() — unknown / commerce events and personal data are dropped.
 */
type Runtime = {
  mode: "gtag" | "gtm";
  /** GA4 measurement id (gtag) or GTM container id; equals adsId when only Google Ads is configured */
  id: string;
  adsId: string | null;
  consent: Consent | null;
  /** consent defaults pushed (some Google script requested) */
  loaded: boolean;
  analyticsStarted: boolean;
  adsStarted: boolean;
  gtagJs: boolean;
};
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __kornneAnalytics?: Runtime;
  }
}

export function initRuntime(mode: "gtag" | "gtm", id: string, consent: Consent | null, adsId: string | null = null) {
  if (typeof window === "undefined") return;
  window.__kornneAnalytics ??= { mode, id, adsId, consent: null, loaded: false, analyticsStarted: false, adsStarted: false, gtagJs: false };
  applyConsent(consent);
}

function ensureGtag() {
  window.dataLayer ??= [];
  window.gtag ??= function gtag() {
    // gtag.js requires the Arguments object itself (not an array)
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  return window.gtag;
}

function loadScript(src: string) {
  if ([...document.querySelectorAll<HTMLScriptElement>("script[data-kornne-analytics]")].some((s) => s.src === src)) return;
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  s.dataset.kornneAnalytics = "1";
  document.head.appendChild(s);
}

/** gtag.js once per page; one library serves every configured Google id */
function loadGtagJs(rt: Runtime, id: string) {
  if (rt.gtagJs) return;
  ensureGtag()("js", new Date());
  loadScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`);
  rt.gtagJs = true;
}

/** Removes Google Analytics cookies on withdrawal (best effort; they are first-party on this host). */
function clearGaCookies() {
  for (const c of document.cookie.split(/;\s*/)) {
    const name = c.split("=")[0] ?? "";
    if (/^(_ga|_gid|_gat|_gcl)/.test(name)) {
      const host = location.hostname;
      for (const domain of ["", `; domain=${host}`, `; domain=.${host.replace(/^www\./, "")}`]) document.cookie = `${name}=; Max-Age=0; Path=/${domain}`;
    }
  }
}

const ga4Id = (rt: Runtime) => (rt.mode === "gtag" && rt.id !== rt.adsId ? rt.id : null);

export function applyConsent(consent: Consent | null) {
  const rt = window.__kornneAnalytics;
  if (!rt) return;
  const before = rt.consent;
  rt.consent = consent;
  const wantAnalytics = !!consent?.analytics && (rt.mode === "gtm" || !!ga4Id(rt));
  const wantAds = !!consent?.marketing && !!rt.adsId;
  if (!wantAnalytics && !wantAds) {
    if (rt.loaded) {
      ensureGtag()("consent", "update", consentModeState({ analytics: false, marketing: false }));
      clearGaCookies();
    }
    return;
  }
  const gtag = ensureGtag();
  if (!rt.loaded) {
    // Consent Mode v2 order: defaults (all denied) → update from the visitor's choice → tag configuration
    gtag("consent", "default", { ...CONSENT_DEFAULTS, wait_for_update: 500 });
    gtag("consent", "update", consentModeState(consent!));
    gtag("set", { url_passthrough: false, ads_data_redaction: true });
    rt.loaded = true;
  } else if (before?.analytics !== consent!.analytics || before?.marketing !== consent!.marketing) {
    gtag("consent", "update", consentModeState(consent!));
    if (before?.analytics && !consent!.analytics) clearGaCookies();
  }
  if (wantAnalytics && !rt.analyticsStarted) {
    if (rt.mode === "gtm") {
      window.dataLayer!.push({ "gtm.start": Date.now(), event: "gtm.js" });
      loadScript(`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(rt.id)}`);
    } else {
      const id = ga4Id(rt)!;
      gtag("config", id, { send_page_view: false, allow_google_signals: consent!.marketing, allow_ad_personalization_signals: consent!.marketing });
      loadGtagJs(rt, id);
    }
    rt.analyticsStarted = true;
  }
  if (wantAds && !rt.adsStarted) {
    // page views come from AnalyticsRoot on every navigation (also client-side), so none on config
    gtag("config", rt.adsId!, { send_page_view: false });
    loadGtagJs(rt, rt.adsId!);
    rt.adsStarted = true;
  }
}

export function track(name: EventName | string, params: Record<string, unknown> = {}): boolean {
  if (typeof window === "undefined") return false;
  const rt = window.__kornneAnalytics;
  if (!rt?.loaded || !rt.consent) return false;
  const toAnalytics = rt.analyticsStarted && rt.consent.analytics;
  const toAds = rt.adsStarted && rt.consent.marketing;
  if (!toAnalytics && !toAds) return false;
  const ev = sanitizeEvent(name, params);
  if (!ev) return false;
  if (rt.mode === "gtm") {
    if (toAnalytics) window.dataLayer!.push({ event: ev.name, ...ev.params });
    if (toAds) ensureGtag()("event", ev.name, { ...ev.params, send_to: rt.adsId });
  } else {
    // explicit targets: Google Ads never receives events without the marketing choice
    const targets = [toAnalytics ? ga4Id(rt) : null, toAds ? rt.adsId : null].filter(Boolean);
    ensureGtag()("event", ev.name, { ...ev.params, send_to: targets });
  }
  return true;
}

/** generate_lead exactly once per stored quote (double click, re-render or back/forward cannot repeat it). */
export function trackLeadOnce(reference: string, params: { lead_source: string; items_count: number }): boolean {
  const key = `kornne_lead_${reference.replace(/[^A-Za-z0-9-]/g, "").slice(0, 40)}`;
  try {
    if (sessionStorage.getItem(key)) return false;
    sessionStorage.setItem(key, "1");
  } catch {
    /* storage blocked: still send once for this page life */
  }
  return track("generate_lead", params);
}
