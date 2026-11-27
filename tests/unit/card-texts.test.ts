import { describe, expect, it } from "vitest";
import { ENABLED_LOCALES } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { withCardTexts } from "@/lib/i18n/dictionaries/shop/card";

describe("card payment wording", () => {
  it("replaces every bank-transfer-only sentence and keeps list lengths", () => {
    for (const l of ENABLED_LOCALES) {
      const base = getDictionary(l);
      const s = withCardTexts(base, l).shop;
      expect(s.utility.transfer).not.toBe(base.shop.utility.transfer);
      expect(s.buy.priceNote).toMatch(/iyzico/);
      expect(s.cart.secure).toMatch(/iyzico/);
      expect(s.home.howSteps).toHaveLength(base.shop.home.howSteps.length);
      expect(s.checkout.steps).toHaveLength(base.shop.checkout.steps.length);
      expect(s.hero.lead).toContain("{count}");
    }
    // the source dictionary is not mutated
    expect(getDictionary("en").shop.buy.priceNote).toBe("Payment is made by bank transfer.");
  });
});
