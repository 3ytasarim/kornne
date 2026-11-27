import "server-only";
import { notFound } from "next/navigation";
import { getDictionary, format } from "./dictionaries";
import { isEnabledLocale, LOCALE_META, type Locale } from "./config";
import { localizePath } from "./routes";
import { withCardTexts } from "./dictionaries/shop/card";
import { commerceGate } from "@/lib/commerce/gate";
import { iyzicoConfig } from "@/lib/commerce/payments/iyzico";

/** card payment live (iyzico configured + checkout open) → "card or bank transfer" wording site-wide */
const cardOn = () => !!iyzicoConfig() && commerceGate().enabled;

/** Resolves the [locale] route param (404 for unknown) and returns helpers for server components. */
export function getI18n(param: string) {
  if (!isEnabledLocale(param)) notFound();
  const locale: Locale = param;
  const d = cardOn() ? withCardTexts(getDictionary(locale), locale) : getDictionary(locale);
  return {
    locale,
    d,
    /** internal (Turkish) path → visible localized path */
    href: (internalPath: string) => localizePath(locale, internalPath),
    t: format,
    languageName: (l: Locale) => LOCALE_META[l].nativeName,
  };
}
