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
  expect(ym).toHaveBeenCalledWith(86254223, "init", expect.objectContaining({ url: site + "/" }));
  expect(document.querySelector("#apxl-code")).toBeNull();
  saveChoices({ analytics: "granted" });
  await syncSiteTracking();
  for (const path of ["/#cases", "/cases", "/cases", "/cases?category=context", "/"]) {
    vi.stubGlobal("location", new URL(path, site));
    trackPageView();
  }
  expect(ym.mock.calls.map(([, action, arg]) => action === "init" ? action : arg)).toEqual([
    "init", site + "/cases", site + "/cases?category=context", site + "/",
  ]);
  expect(document.querySelectorAll("#site-metrika-code")).toHaveLength(1);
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
