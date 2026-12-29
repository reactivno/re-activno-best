import { allowsMetrika, canTrack, readChoice } from "./consent";

type AvitoQueue = { id: number; start: number }[] & {
  q?: unknown[][];
  sendEvent?: (args: unknown) => void;
};
type TrackingWindow = Window & {
  _apxl?: AvitoQueue;
  ym?: ((...args: unknown[]) => void) & { a?: unknown[][]; l?: number };
};

export function installAvito() {
  if (document.getElementById("apxl-code")) return;
  const w = window as TrackingWindow;
  const queue = w._apxl || (w._apxl = [] as unknown as AvitoQueue);
  queue.push({ id: 1934522, start: Date.now() });
  queue.q = queue.q || [];
  queue.sendEvent = queue.sendEvent || ((args) => { queue.q!.push([args, location.href, Date.now()]); });
  const script = document.createElement("script");
  script.type = "text/javascript";
  script.async = true;
  script.id = "apxl-code";
  script.src = "https://ac.avito.ru/tag.js";
  document.head.appendChild(script);
}

const counterId = Number(document.querySelector<HTMLMetaElement>('meta[name="yandex-metrika-id"]')?.content);
let lastView: string | undefined;
let detailedAnalytics: boolean | undefined;

function metrikaEnabled() {
  return ["re-activno.ru", "www.re-activno.ru"].includes(location.hostname)
    && counterId > 0 && allowsMetrika();
}

function loadMetrika() {
  const w = window as TrackingWindow;
  const ym = w.ym || (w.ym = Object.assign((...args: unknown[]) => { ym.a!.push(args); }, { a: [] as unknown[][], l: Date.now() }));
  const script = document.createElement("script");
  script.async = true;
  script.id = "site-metrika-code";
  script.src = "https://mc.yandex.ru/metrika/tag.js";
  document.head.appendChild(script);
  return ym;
}

export function trackPageView() {
  if (!metrikaEnabled()) return;
  // Section anchors are not new pages.
  const url = location.origin + location.pathname + location.search;
  const detailed = readChoice("analytics") === "granted";
  const ym = lastView ? (window as TrackingWindow).ym : loadMetrika();
  if (!ym) return;

  if (detailedAnalytics !== detailed) {
    // Only the first init sends a view. Changing consent must preserve SPA history.
    if (lastView) ym(counterId, "destruct");
    ym(counterId, "init", {
      url,
      referrer: document.referrer,
      defer: !!lastView,
      webvisor: detailed,
      clickmap: detailed,
      accurateTrackBounce: detailed,
      trackLinks: detailed,
    });
    detailedAnalytics = detailed;
  }
  if (lastView && url !== lastView) ym(counterId, "hit", url, { referer: lastView });
  lastView = url;
}

export function trackGoal(goal: string, params?: Record<string, unknown>) {
  if (!metrikaEnabled()) return;
  try {
    (window as TrackingWindow).ym?.(counterId, "reachGoal", goal, params);
  } catch {
    // Metrics must not interrupt the action that triggered them.
  }
}

export async function syncSiteTracking() {
  const advertising = await canTrack("advertising") && readChoice("advertising") !== "denied";
  const analytics = metrikaEnabled();
  // Reload after withdrawal to stop all vendor timers/listeners, not only remove the script element.
  if ((!advertising && document.getElementById("apxl-code")) || (!analytics && document.getElementById("site-metrika-code"))) {
    window.location.reload();
    return;
  }
  if (advertising) installAvito();
  if (analytics) trackPageView();
}
