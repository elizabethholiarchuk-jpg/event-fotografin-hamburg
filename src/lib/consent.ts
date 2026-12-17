// Cookie consent + Google Consent Mode v2 (basic mode).
//
// Nothing optional loads before the visitor chooses. The consent defaults
// ("denied" for everything) are pushed to the dataLayer in <head> by
// CONSENT_DEFAULT_SCRIPT, before any Google tag can exist. After "Accept all"
// the consent is updated to "granted" and only then gtag.js and Clarity load.

export type ConsentChoice = "all" | "necessary";

export const CONSENT_STORAGE_KEY = "cookie_consent";
// Bump when the banner names new services, so everyone is asked again.
// Version 2: Google Analytics, Microsoft Clarity and Google Ads named in the banner.
export const CONSENT_VERSION = 2;

export const OPEN_BANNER_EVENT = "openCookieBanner";

// Every Google tag on the site runs through gtag.js and this consent.
// Task 2: add the Google Ads ID ("AW-…") here, nothing else is needed.
export const GOOGLE_TAG_IDS = ["G-7BRFZ7TXGY"];
export const CLARITY_PROJECT_ID = "viq9ol0bs0";

const DENIED = {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "denied",
} as const;

const GRANTED = {
    ad_storage: "granted",
    ad_user_data: "granted",
    ad_personalization: "granted",
    analytics_storage: "granted",
} as const;

// Inline script for <head>. Runs before any Google tag; loads nothing.
export const CONSENT_DEFAULT_SCRIPT = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('consent', 'default', ${JSON.stringify(DENIED)});
gtag('set', 'ads_data_redaction', true);
`;

type StoredConsent = { choice: ConsentChoice; version: number; date: string };

type ConsentWindow = Window & {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    clarity?: ((...args: unknown[]) => void) & { q?: unknown[] };
};

export function readConsent(): ConsentChoice | null {
    try {
        const raw = localStorage.getItem(CONSENT_STORAGE_KEY);
        if (!raw) return null;
        // Old format was a plain string ("all" / "necessary") without the
        // newly named services: JSON.parse throws and the banner shows again.
        const stored = JSON.parse(raw) as StoredConsent;
        if (stored.version !== CONSENT_VERSION) return null;
        return stored.choice === "all" || stored.choice === "necessary" ? stored.choice : null;
    } catch {
        return null;
    }
}

export function saveConsent(choice: ConsentChoice) {
    const stored: StoredConsent = { choice, version: CONSENT_VERSION, date: new Date().toISOString() };
    try {
        localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(stored));
    } catch {
        // Storage blocked: the choice still applies to this page view.
    }
}

function gtag(...args: unknown[]) {
    const w = window as ConsentWindow;
    w.dataLayer = w.dataLayer || [];
    if (!w.gtag) {
        w.gtag = function () {
            // gtag.js only accepts the Arguments object, not an array.
            // eslint-disable-next-line prefer-rest-params
            w.dataLayer!.push(arguments);
        };
    }
    w.gtag(...args);
}

let trackingLoaded = false;

// Called after "Accept all" and on every page load with stored consent "all".
export function grantTracking() {
    if (trackingLoaded) return;
    trackingLoaded = true;

    gtag("consent", "update", GRANTED);

    const gtagScript = document.createElement("script");
    gtagScript.async = true;
    gtagScript.src = `https://www.googletagmanager.com/gtag/js?id=${GOOGLE_TAG_IDS[0]}`;
    document.head.appendChild(gtagScript);
    gtag("js", new Date());
    for (const id of GOOGLE_TAG_IDS) gtag("config", id);

    // Microsoft Clarity: official snippet, then the Consent API v2 signal.
    // https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-consent-api-v2
    const w = window as ConsentWindow;
    w.clarity = w.clarity || function () {
        // eslint-disable-next-line prefer-rest-params
        (w.clarity!.q = w.clarity!.q || []).push(arguments);
    };
    const clarityScript = document.createElement("script");
    clarityScript.async = true;
    clarityScript.src = `https://www.clarity.ms/tag/${CLARITY_PROJECT_ID}`;
    document.head.appendChild(clarityScript);
    w.clarity("consentv2", { ad_Storage: "granted", analytics_Storage: "granted" });
}

const TRACKING_COOKIE = /^(_ga|_gid|_gat|_gcl_|_clck|_clsk)/;

// Called when consent is withdrawn on a page where tracking already ran.
// Returns true if the page should reload so the loaded scripts are gone.
export function revokeTracking(): boolean {
    gtag("consent", "update", DENIED);

    const w = window as ConsentWindow;
    if (w.clarity) {
        w.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "denied" });
        // Erases Clarity's cookies (documented in the Consent API v2 page).
        w.clarity("consent", false);
    }

    const host = location.hostname;
    const domains = ["", host, `.${host}`, `.${host.replace(/^www\./, "")}`];
    for (const cookie of document.cookie.split("; ")) {
        const name = cookie.split("=")[0];
        if (!TRACKING_COOKIE.test(name)) continue;
        for (const domain of domains) {
            document.cookie = `${name}=; path=/; max-age=0${domain ? `; domain=${domain}` : ""}`;
        }
    }

    return trackingLoaded;
}
