import { SITE } from "@/config/site";

/**
 * Site settings (Admin › Ayarlar). `publicWhen`:
 *  - "always"   — contact data already published on kornne.com (shown as before, marked unverified internally)
 *  - "verified" — company / legal / commercial facts: shown on the storefront ONLY after a super admin marks them
 *                 VERIFIED with a source
 *  - "never"    — internal (bank accounts, notification recipient, retention policy draft) — never rendered publicly
 */
export type SettingDef = { label: string; group: "contact" | "social" | "company" | "commerce" | "merchant" | "operations"; kind: "text" | "textarea" | "email" | "tel" | "url" | "number"; publicWhen: "always" | "verified" | "never"; hint?: string; seed?: string };

export const SETTING_DEFS = {
  "contact.phoneDisplay": { label: "Telefon", group: "contact", kind: "tel", publicWhen: "always", hint: "Sitede görünen ve aranan numara (örn. +90 505 500 24 96 veya 0505 500 24 96).", seed: SITE.phoneDisplay },
  // legacy: the call link is now derived from "Telefon"; only used when that value cannot be turned into a number
  "contact.phoneE164": { label: "Telefon (arama bağlantısı, eski alan)", group: "contact", kind: "tel", publicWhen: "always", seed: SITE.phoneE164 },
  "contact.email": { label: "E-posta", group: "contact", kind: "email", publicWhen: "always", seed: SITE.email },
  "contact.whatsapp": { label: "WhatsApp numarası", group: "contact", kind: "tel", publicWhen: "always", hint: "Telefondan farklı olabilir (örn. +90 532 000 00 00 veya 0532 000 00 00).", seed: SITE.whatsappE164 },
  "contact.address": { label: "Adres", group: "contact", kind: "textarea", publicWhen: "always", seed: `${SITE.address.street}, ${SITE.address.locality}/${SITE.address.region}` },
  "social.instagram": { label: "Instagram", group: "social", kind: "url", publicWhen: "always", seed: SITE.social[0].url },
  "social.facebook": { label: "Facebook", group: "social", kind: "url", publicWhen: "always", seed: SITE.social[1].url },
  "social.youtube": { label: "YouTube", group: "social", kind: "url", publicWhen: "always", seed: SITE.social[2].url },
  "company.legalName": { label: "Ticari unvan", group: "company", kind: "text", publicWhen: "verified", hint: "Kaynak sitede iki farklı yazım var; müşteri teyidi gerekli." },
  "company.taxOffice": { label: "Vergi dairesi", group: "company", kind: "text", publicWhen: "verified" },
  "company.taxId": { label: "Vergi numarası", group: "company", kind: "text", publicWhen: "verified" },
  "company.mersis": { label: "MERSİS no", group: "company", kind: "text", publicWhen: "verified" },
  "commerce.vatPolicy": { label: "KDV politikası (dahil/hariç, oran)", group: "commerce", kind: "textarea", publicWhen: "never", hint: "Ödeme kapısını AÇMAZ — kapı yalnız sunucu ortam ayarlarıyla ve tüm ön koşullarla açılır." },
  "commerce.shippingPolicy": { label: "Kargo / nakliye kuralları", group: "commerce", kind: "textarea", publicWhen: "verified" },
  "commerce.installationPolicy": { label: "Kurulum / montaj koşulları", group: "commerce", kind: "textarea", publicWhen: "verified" },
  "commerce.bankAccounts": { label: "Banka hesapları (IBAN)", group: "commerce", kind: "textarea", publicWhen: "never", hint: "Bu sprintte vitrinde hiçbir koşulda gösterilmez." },
  // Sprint 9 — Google Merchant target (from the EXISTING account; nothing is created or changed on Google's side)
  "merchant.accountId": { label: "Merchant Center hesap no", group: "merchant", kind: "text", publicWhen: "never", hint: "Mevcut hesaptan salt-okunur teyit edilecek. Kayıt bağlantı KURMAZ." },
  "merchant.dataSourceId": { label: "Merchant API veri kaynağı (dataSource) no", group: "merchant", kind: "text", publicWhen: "never", hint: "Mevcut feed'i bozmamak için ayrı bir API veri kaynağı önerilir — müşteri kararı." },
  "merchant.targetCountry": { label: "Hedef ülke (ISO 3166, ör. US)", group: "merchant", kind: "text", publicWhen: "never", hint: "TR → feed TRY + KDV dahil; diğer ülkeler (US) → feed USD, KDV yok." },
  "merchant.contentLanguage": { label: "İçerik dili (ISO 639-1, ör. en)", group: "merchant", kind: "text", publicWhen: "never" },
  "merchant.feedLabel": { label: "feedLabel (ör. US)", group: "merchant", kind: "text", publicWhen: "never", hint: "Mevcut ürünlerle aynı offerId/feedLabel/dil üçlüsü kullanılmazsa yinelenen ürün oluşur." },
  "operations.quoteNotificationEmail": { label: "Teklif bildirimi alıcı e-postası", group: "operations", kind: "email", publicWhen: "never", hint: "E-posta sağlayıcısı tanımlanana kadar gönderim yapılmaz; bildirimler 'Bekliyor' kalır." },
  "operations.quoteRetentionDays": { label: "Teklif saklama süresi (gün) — TASLAK", group: "operations", kind: "number", publicWhen: "never", seed: "730", hint: "Hukuki onay olmadan otomatik silme/anonimleştirme çalışmaz." },
} as const satisfies Record<string, SettingDef>;

export type SettingKey = keyof typeof SETTING_DEFS;
export const SETTING_KEYS = Object.keys(SETTING_DEFS) as SettingKey[];
export const isSettingKey = (k: string): k is SettingKey => k in SETTING_DEFS;

export const GROUP_LABELS: Record<SettingDef["group"], string> = {
  contact: "İletişim",
  social: "Sosyal medya",
  company: "Firma kimliği",
  commerce: "Ticari koşullar",
  merchant: "Google Merchant hedefi",
  operations: "Operasyon",
};

/** Validates a value for its kind; returns an error message or null. */
export function settingProblem(key: SettingKey, value: string): string | null {
  const def: SettingDef = SETTING_DEFS[key];
  if (value.length > 4000) return "En fazla 4000 karakter.";
  if (!value) return null;
  if (def.kind === "email" && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value)) return "Geçerli bir e-posta girin.";
  if (def.kind === "url" && !/^https:\/\/[^\s]+$/.test(value)) return "https:// ile başlayan bir adres girin.";
  if (def.kind === "number" && !/^\d{1,5}$/.test(value)) return "Sayı girin.";
  if (key === "contact.phoneE164" && !/^\+\d{8,15}$/.test(value)) return "+ ve ülke koduyla girin (örn. +905…).";
  if ((key === "contact.whatsapp" || key === "contact.phoneDisplay") && !phoneToE164(value)) return "Geçerli bir telefon numarası girin (örn. +90 505 500 24 96 veya 0505 500 24 96).";
  return null;
}

/** "+90 505 500 24 96", "0505 500 24 96", "905055002496", "5055002496" → "+905055002496"; null when not a phone number. */
export function phoneToE164(value: string | null | undefined): string | null {
  const raw = (value ?? "").trim();
  if (!raw || /[^\d\s+().-]/.test(raw)) return null;
  let d = raw.replace(/\D/g, "");
  if (raw.startsWith("00")) d = d.slice(2);
  else if (!raw.startsWith("+")) {
    if (/^0\d{10}$/.test(d)) d = `90${d.slice(1)}`; // Turkish national format 0XXX…
    else if (/^[2-5]\d{9}$/.test(d)) d = `90${d}`; // Turkish number without the leading 0
  }
  return /^[1-9]\d{7,14}$/.test(d) ? `+${d}` : null;
}

/** Readable form of an E.164 number: Turkish numbers as "+90 505 500 24 96", others "+<digits>". */
export function formatPhone(e164: string): string {
  const d = e164.replace(/\D/g, "");
  const tr = d.match(/^90(\d{3})(\d{3})(\d{2})(\d{2})$/);
  return tr ? `+90 ${tr[1]} ${tr[2]} ${tr[3]} ${tr[4]}` : `+${d}`;
}
