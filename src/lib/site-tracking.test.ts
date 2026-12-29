import { afterEach, beforeEach, expect, it, vi } from "vitest";

const ym = vi.fn();
const site = "https://re-activno.ru";

beforeEach(() => {
  vi.resetModules();
  ym.mockClear();
  localStorage.clear();
  vi.stubGlobal("ym", ym);
  vi.stubGlobal("consentAskEverywhere", true);
  vi.stubGlobal("location", new URL(site));
  document.head.insertAdjacentHTML("beforeend", '<meta name="yandex-metrika-id" content="86254223">');
});

afterEach(() => {
  document.querySelectorAll('meta[name="yandex-metrika-id"], #site-metrika-code, #apxl-code').forEach(el => el.remove());
  localStorage.clear();
  vi.unstubAllGlobals();
});

it("counts the initial view once, then only page and query changes", async () => {
  const { trackPageView, syncSiteTracking } = await import("./site-tracking");
  const { saveChoices } = await import("./consent");
  trackPageView();
  await syncSiteTracking();
  expect(ym).toHaveBeenCalledWith(86254223, "init", expect.objectContaining({ url: site + "/", defer: false, webvisor: false, clickmap: false }));
  expect(document.querySelector("#apxl-code")).toBeNull();
  saveChoices({ analytics: "granted" });
  await syncSiteTracking();
  await syncSiteTracking();
  expect(ym.mock.calls.slice(1)).toEqual([
    [86254223, "destruct"],
    [86254223, "init", expect.objectContaining({ defer: true, webvisor: true, clickmap: true })],
  ]);
  for (const path of ["/#cases", "/cases", "/cases", "/cases?category=context", "/"]) {
    vi.stubGlobal("location", new URL(path, site));
    trackPageView();
  }
  expect(ym.mock.calls.slice(3).map(([, action, arg]) => action === "hit" && arg)).toEqual([
    site + "/cases", site + "/cases?category=context", site + "/",
  ]);
  expect(document.querySelectorAll("#site-metrika-code")).toHaveLength(1);
});

it.each([
  ["analytics", "granted", Date.now(), true],
  ["analytics", "granted", 1, false],
  ["advertising", "granted", Date.now(), false],
] as const)("checks saved %s consent (%s at %s) before the first view", async (purpose, choice, at, detailed) => {
  localStorage.setItem("cookie_consent_" + purpose, JSON.stringify({ choice, at }));
  const { trackPageView, syncSiteTracking } = await import("./site-tracking");
  trackPageView();
  await syncSiteTracking();
  expect(ym.mock.calls).toEqual([
    [86254223, "init", expect.objectContaining({ defer: false, webvisor: detailed, clickmap: detailed })],
  ]);
});

it("counts navigation before consent and keeps the previous URL across consent", async () => {
  const { trackPageView, syncSiteTracking } = await import("./site-tracking");
  const { saveChoices } = await import("./consent");
  trackPageView();
  vi.stubGlobal("location", new URL("/cases", site));
  trackPageView();
  saveChoices({ analytics: "granted" });
  await syncSiteTracking();
  vi.stubGlobal("location", new URL(site));
  trackPageView();
  expect(ym.mock.calls.filter(([, action]) => action === "hit")).toEqual([
    [86254223, "hit", site + "/cases", { referer: site + "/" }],
    [86254223, "hit", site + "/", { referer: site + "/cases" }],
  ]);
});

it("queues only one automatic view when consent arrives before tag.js", async () => {
  vi.stubGlobal("ym", undefined);
  const { trackPageView, syncSiteTracking } = await import("./site-tracking");
  const { saveChoices } = await import("./consent");
  trackPageView();
  saveChoices({ analytics: "granted" });
  await syncSiteTracking();
  const queue = (window as Window & { ym: { a: unknown[][] } }).ym.a;
  expect(queue).toEqual([
    [86254223, "init", expect.objectContaining({ defer: false, webvisor: false, clickmap: false })],
    [86254223, "destruct"],
    [86254223, "init", expect.objectContaining({ defer: true, webvisor: true, clickmap: true })],
  ]);
});

it.each(["denied", "legacy", "GPC", "preview"])("blocks views and goals for %s", async reason => {
  if (reason === "denied") localStorage.cookie_consent_analytics = JSON.stringify({ choice: "denied", at: 1 });
  if (reason === "legacy") localStorage.cookie_consent = "denied";
  if (reason === "GPC") {
    localStorage.cookie_consent_analytics = JSON.stringify({ choice: "granted", at: Date.now() });
    vi.stubGlobal("navigator", { globalPrivacyControl: true });
  }
  if (reason === "preview") vi.stubGlobal("location", new URL("https://reactivno.github.io/re-activno-best/pr-5/"));
  const { trackPageView, trackGoal, syncSiteTracking } = await import("./site-tracking");
  trackPageView();
  await syncSiteTracking();
  trackGoal("site_support_phone_click");
  expect(ym).not.toHaveBeenCalled();
  expect(document.querySelector("#site-metrika-code")).toBeNull();
});
