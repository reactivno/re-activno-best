import { describe, expect, it } from "vitest";
import { contextCost, contextProjectCases } from "./contextProjectCases";

const bySlug = (slug: string) => contextProjectCases.find((c) => c.slug === slug)!;

describe("Стоимость обращения по фактическому расходу с НДС", () => {
  it("Diamond: делит расход на формы, не прибавляя регистрации", () => {
    expect(bySlug("diamond-pharm").table.rows.map((r) => r.at(-1))).toEqual(["892,68", "965,80", "1 016,68"]);
  });
  it("Садовый центр: считает формы, звонки и общие обращения отдельно", () => {
    expect(bySlug("sadcentr-penza").table.rows.map((r) => r.slice(-3))).toEqual([
      ["1 584,43", "4 609,26", "1 179,11"],
      ["1 844,76", "3 425,99", "1 199,10"],
      ["1 701,13", "3 946,63", "1 188,74"],
    ]);
  });
  it("Ремонт квартир: использует фактический расход, а не плановый лимит", () => {
    expect(bySlug("goststroyremont58").table.rows.at(-1)?.slice(1)).toEqual(["2 732,43", "2 151,54"]);
  });
  it("Храм: делит расход на записки и требы того же периода", () => {
    expect(bySlug("hram-penza").table.rows.map((r) => r.at(-1))).toEqual(["299,07", "299,19", "292,70", "297,39"]);
  });
  it("СПА: отдельно рассчитывает стоимость формы и звонка", () => {
    expect(bySlug("grand-thai-spa").table.rows.map((r) => r.slice(-2))).toEqual([
      ["10 066,07", "5 592,26"], ["5 373,36", "4 836,02"], ["4 725,62", "3 436,82"],
      ["3 590,11", "1 795,05"], ["4 116,52", "2 744,34"], ["3 112,93", "1 980,96"],
    ]);
  });
  it("Ремонт телефонов: использует показанный расход и не считает август без данных", () => {
    expect(bySlug("itcitymobile").table.rows.map((r) => r.at(-1))).toEqual(["729,97", "733,76", "—", "1 020,88", "1 364,80", "524,04"]);
  });
  it("Не придумывает стоимость при неизвестном расходе или числе обращений", () => {
    expect(contextCost(NaN, 10)).toBe("—");
    expect(contextCost(1000, 0)).toBe("—");
    expect(bySlug("emergency-commissioner-penza").table.rows.at(-1)?.slice(-2)).toEqual(["—", "—"]);
  });
});
