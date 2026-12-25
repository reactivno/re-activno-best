import { beforeEach, afterEach, describe, expect, it, vi } from "vitest";

describe("Разрешение рекламного отслеживания", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.stubGlobal("AbortSignal", { timeout: vi.fn(() => undefined) });
    localStorage.clear();
    Object.defineProperty(navigator, "globalPrivacyControl", { configurable: true, value: false });
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, text: async () => `h=${location.hostname}\nloc=DE` }));
  });
  afterEach(() => vi.unstubAllGlobals());

  it("единое согласие не определяет страну и разрешает оба счётчика после нажатия", async () => {
    Object.assign(window, { consentAskEverywhere: true });
    try {
      const c = await import("./consent");
      expect(await c.canTrack("advertising")).toBe(false);
      expect(await c.canTrack("analytics")).toBe(false);
      expect(fetch).not.toHaveBeenCalled();
      c.saveChoices({ advertising: "granted", analytics: "granted" });
      expect(await c.canTrack("advertising")).toBe(true);
      expect(await c.canTrack("analytics")).toBe(true);
      c.saveChoices({ advertising: "denied", analytics: "denied" });
      expect(await c.canTrack("advertising")).toBe(false);
      expect(await c.canTrack("analytics")).toBe(false);
    } finally {
      Object.assign(window, { consentAskEverywhere: false });
    }
  });

  it("не разрешает Авито до согласия в стране, требующей согласие", async () => {
    const c = await import("./consent");
    expect(await c.canTrack("advertising")).toBe(false);
    c.saveChoices({ advertising: "granted" });
    expect(await c.canTrack("advertising")).toBe(true);
  });
  it("согласие на аналитику не разрешает рекламу", async () => {
    const c = await import("./consent");
    c.saveChoices({ analytics: "granted", advertising: "denied" });
    expect(await c.canTrack("analytics")).toBe(true);
    expect(await c.canTrack("advertising")).toBe(false);
  });
  it("отказ отключает рекламу даже вне стран согласия", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, text: async () => `h=${location.hostname}\nloc=RU` }));
    const c = await import("./consent");
    expect(await c.canTrack("advertising")).toBe(true);
    c.saveChoices({ advertising: "denied" });
    expect(await c.canTrack("advertising")).toBe(false);
  });
  it("при неизвестном регионе ждёт согласия", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
    const c = await import("./consent");
    expect(await c.canTrack("advertising")).toBe(false);
  });
  it("сигнал конфиденциальности сильнее сохранённого согласия", async () => {
    const c = await import("./consent");
    c.saveChoices({ advertising: "granted" });
    Object.defineProperty(navigator, "globalPrivacyControl", { configurable: true, value: true });
    expect(await c.canTrack("advertising")).toBe(false);
  });
});

describe("Счётчик Авито", () => {
  it("подключает присланный номер только один раз", async () => {
    const { installAvito } = await import("./site-tracking");
    installAvito(); installAvito();
    expect(document.querySelectorAll("#apxl-code")).toHaveLength(1);
    expect(document.getElementById("apxl-code")?.getAttribute("src")).toBe("https://ac.avito.ru/tag.js");
    expect((window as unknown as { _apxl: { id: number }[] })._apxl.map((v) => v.id)).toEqual([1934522]);
    document.getElementById("apxl-code")?.remove();
  });
});
