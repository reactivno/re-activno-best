import { canTrack, readChoice } from "./consent";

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

function installMetrika() {
  if (document.getElementById("site-metrika-code")) return;
  const w = window as TrackingWindow;
  const ym = w.ym || (w.ym = Object.assign((...args: unknown[]) => { ym.a!.push(args); }, { a: [] as unknown[][], l: Date.now() }));
  const script = document.createElement("script");
  script.async = true;
  script.id = "site-metrika-code";
  script.src = "https://mc.yandex.ru/metrika/tag.js";
  document.head.appendChild(script);
  ym(86254223, "init", { webvisor: true, clickmap: true, referrer: document.referrer, url: location.href, accurateTrackBounce: true, trackLinks: true });
}

export async function syncSiteTracking() {
  const allowed = await Promise.all([canTrack("advertising"), canTrack("analytics")]);
  const advertising = allowed[0] && readChoice("advertising") !== "denied";
  const analytics = allowed[1] && readChoice("analytics") !== "denied";
  // Reload after withdrawal to stop all vendor timers/listeners, not only remove the script element.
  if ((!advertising && document.getElementById("apxl-code")) || (!analytics && document.getElementById("site-metrika-code"))) {
    window.location.reload();
    return;
  }
  if (advertising) installAvito();
  if (analytics) installMetrika();
}
