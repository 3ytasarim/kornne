import { describe, expect, it } from "vitest";
import { formatPhone, phoneToE164, settingProblem } from "@/lib/cms/settings";
import { whatsappHref } from "@/components/layout/WhatsAppCta";

describe("contact phone numbers (Admin › Ayarlar)", () => {
  it("accepts the usual ways of writing a number and returns E.164", () => {
    for (const v of ["+90 505 500 24 96", "+905055002496", "0505 500 24 96", "05055002496", "905055002496", "5055002496", "0090 505 500 24 96", "(0505) 500-24-96"]) expect(phoneToE164(v)).toBe("+905055002496");
    expect(phoneToE164("0262 502 18 94")).toBe("+902625021894");
    expect(phoneToE164("+49 30 1234567")).toBe("+49301234567");
  });
  it("rejects anything that is not a phone number", () => {
    for (const v of ["", "abc", "123", "+90 505 500 24 96 ext", "javascript:alert(1)", null, undefined]) expect(phoneToE164(v)).toBeNull();
    expect(settingProblem("contact.whatsapp", "abc")).toMatch(/telefon/);
    expect(settingProblem("contact.whatsapp", "0532 000 00 00")).toBeNull();
    expect(settingProblem("contact.phoneDisplay", "+90 505 500 24 96")).toBeNull();
  });
  it("formats Turkish numbers readably", () => {
    expect(formatPhone("+905010294161")).toBe("+90 501 029 41 61");
    expect(formatPhone("+49301234567")).toBe("+49301234567");
  });
  it("WhatsApp link keeps only digits", () => {
    expect(whatsappHref(undefined, "+90 501 029 41 61")).toBe("https://wa.me/905010294161");
  });
});
