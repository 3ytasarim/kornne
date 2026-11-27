import type { Locale } from "../../config";
import type { Dictionary } from "..";

/**
 * Storefront wording while card payment (iyzico) is live: every "bank transfer only / no card" sentence becomes
 * "card or bank transfer". Applied by getI18n() only when card payment AND checkout are enabled, so with the card off
 * the site keeps its bank-transfer texts unchanged.
 */
type CardTexts = {
  transfer: string;
  heroLead: string;
  trust: { title: string; text: string };
  howLead: string;
  steps: [{ title: string; text: string }, { title: string; text: string }];
  priceNote: string;
  paymentMethod: string;
  secure: string;
  checkoutStep: string;
};

const T: Record<Locale, CardTexts> = {
  tr: {
    transfer: "Kredi kartı veya EFT / Havale ile ödeme",
    heroLead: "Robotik kesim hücrelerinden testerelere, ray kancalarından hijyen ekipmanlarına {count} ürün. KDV dahil fiyatları görün, sepete ekleyin, kredi kartı veya EFT / Havale ile kurumsal sipariş verin.",
    trust: { title: "Kart veya havale", text: "Kartla iyzico güvencesiyle ödeyin ya da doğrudan firma hesabına havale yapın." },
    howLead: "Kurumsal alımlar için basit ve şeffaf sipariş akışı.",
    steps: [
      { title: "Kartla veya havaleyle ödeyin", text: "iyzico'nun güvenli sayfasında kartla ödeyin ya da sipariş numaranızla banka hesabımıza havale yapın." },
      { title: "Sipariş onayı", text: "Kart ödemeleri anında onaylanır; havalede ödeme bildirimi yapın. Ardından siparişiniz hazırlanıp sevk edilir." },
    ],
    priceNote: "Kredi kartı (iyzico) veya EFT / Havale ile ödenir.",
    paymentMethod: "Ödeme: kredi kartı veya EFT / Havale",
    secure: "Kart bilgileriniz bize gelmez; ödeme iyzico'nun güvenli sayfasında alınır.",
    checkoutStep: "Ödeme",
  },
  en: {
    transfer: "Pay by card or bank transfer",
    heroLead: "{count} products, from robotic cutting cells to saws, rail hooks and hygiene equipment. See prices, add to cart and place a business order paid by card or bank transfer.",
    trust: { title: "Card or bank transfer", text: "Pay by card, secured by iyzico, or by bank transfer straight to the company account." },
    howLead: "A simple, transparent ordering flow for business purchases.",
    steps: [
      { title: "Pay by card or transfer", text: "Pay by card on iyzico's secure page, or by bank transfer with your order number in the description." },
      { title: "Order confirmation", text: "Card payments are confirmed instantly; for transfers, send a payment notification. Your order is then prepared and shipped." },
    ],
    priceNote: "Payment by card (iyzico) or bank transfer.",
    paymentMethod: "Payment: card or bank transfer",
    secure: "Your card details never reach us; payment is taken on iyzico's secure page.",
    checkoutStep: "Payment",
  },
  de: {
    transfer: "Zahlung per Karte oder Überweisung",
    heroLead: "{count} Produkte – von robotischen Schneidzellen über Sägen und Rohrbahnhaken bis zu Hygieneausrüstung. Preise ansehen, in den Warenkorb legen und als Firma per Karte oder Überweisung bestellen.",
    trust: { title: "Karte oder Überweisung", text: "Zahlen Sie per Karte, abgesichert durch iyzico, oder per Überweisung direkt auf das Firmenkonto." },
    howLead: "Ein einfacher, transparenter Bestellablauf für Firmenkäufe.",
    steps: [
      { title: "Per Karte oder Überweisung zahlen", text: "Zahlen Sie per Karte auf der sicheren Seite von iyzico oder per Überweisung mit Ihrer Bestellnummer im Verwendungszweck." },
      { title: "Bestellbestätigung", text: "Kartenzahlungen werden sofort bestätigt; bei Überweisung senden Sie eine Zahlungsmeldung. Danach wird Ihre Bestellung vorbereitet und versandt." },
    ],
    priceNote: "Zahlung per Karte (iyzico) oder Überweisung.",
    paymentMethod: "Zahlung: Karte oder Überweisung",
    secure: "Ihre Kartendaten erreichen uns nie; die Zahlung erfolgt auf der sicheren Seite von iyzico.",
    checkoutStep: "Zahlung",
  },
  fr: {
    transfer: "Paiement par carte ou virement",
    heroLead: "{count} produits, des cellules de découpe robotisées aux scies, crochets de rail et équipements d'hygiène. Consultez les prix, ajoutez au panier et passez une commande professionnelle payée par carte ou virement.",
    trust: { title: "Carte ou virement", text: "Payez par carte, sécurisé par iyzico, ou par virement directement sur le compte de l'entreprise." },
    howLead: "Un parcours de commande simple et transparent pour les achats professionnels.",
    steps: [
      { title: "Payez par carte ou virement", text: "Payez par carte sur la page sécurisée d'iyzico, ou par virement en indiquant votre numéro de commande." },
      { title: "Confirmation de commande", text: "Les paiements par carte sont confirmés immédiatement ; pour un virement, envoyez un avis de paiement. Votre commande est ensuite préparée et expédiée." },
    ],
    priceNote: "Paiement par carte (iyzico) ou virement.",
    paymentMethod: "Paiement : carte ou virement",
    secure: "Vos données de carte ne nous parviennent jamais ; le paiement est effectué sur la page sécurisée d'iyzico.",
    checkoutStep: "Paiement",
  },
  ru: {
    transfer: "Оплата картой или банковским переводом",
    heroLead: "{count} товаров — от роботизированных ячеек разделки до пил, подвесных крюков и гигиенического оборудования. Смотрите цены, добавляйте в корзину и оформляйте заказ для компании с оплатой картой или переводом.",
    trust: { title: "Карта или перевод", text: "Оплачивайте картой под защитой iyzico или переводом напрямую на счёт компании." },
    howLead: "Простой и прозрачный порядок заказа для компаний.",
    steps: [
      { title: "Оплатите картой или переводом", text: "Оплатите картой на защищённой странице iyzico или переводом, указав номер заказа в назначении платежа." },
      { title: "Подтверждение заказа", text: "Оплата картой подтверждается сразу; при переводе отправьте уведомление об оплате. Затем заказ готовится и отгружается." },
    ],
    priceNote: "Оплата картой (iyzico) или банковским переводом.",
    paymentMethod: "Оплата: картой или переводом",
    secure: "Данные вашей карты к нам не попадают; оплата проходит на защищённой странице iyzico.",
    checkoutStep: "Оплата",
  },
  ar: {
    transfer: "الدفع بالبطاقة أو بالتحويل البنكي",
    heroLead: "{count} منتجًا، من خلايا التقطيع الروبوتية إلى المناشير وخطافات السكك ومعدات النظافة. اطّلعوا على الأسعار وأضيفوا إلى السلة واطلبوا للشركات مع الدفع بالبطاقة أو بالتحويل البنكي.",
    trust: { title: "بطاقة أو تحويل", text: "ادفعوا بالبطاقة بحماية iyzico أو بالتحويل مباشرة إلى حساب الشركة." },
    howLead: "خطوات طلب بسيطة وواضحة لمشتريات الشركات.",
    steps: [
      { title: "ادفعوا بالبطاقة أو بالتحويل", text: "ادفعوا بالبطاقة عبر صفحة iyzico الآمنة أو بالتحويل البنكي مع ذكر رقم الطلب في البيان." },
      { title: "تأكيد الطلب", text: "تُؤكَّد مدفوعات البطاقة فورًا؛ وفي التحويل أرسلوا إشعار الدفع. بعدها يُجهَّز طلبكم ويُشحن." },
    ],
    priceNote: "الدفع بالبطاقة (iyzico) أو بالتحويل البنكي.",
    paymentMethod: "الدفع: بطاقة أو تحويل بنكي",
    secure: "لا تصل إلينا بيانات بطاقتكم؛ يتم الدفع عبر صفحة iyzico الآمنة.",
    checkoutStep: "الدفع",
  },
};

export function withCardTexts(d: Dictionary, locale: Locale): Dictionary {
  const c = T[locale];
  const s = d.shop;
  const trust = [...s.trust];
  if (trust[1]) trust[1] = { ...trust[1], ...c.trust };
  const howSteps = [...s.home.howSteps];
  if (howSteps.length >= 4) howSteps.splice(2, 2, ...c.steps);
  const steps = [...s.checkout.steps];
  if (steps[2] !== undefined) steps[2] = c.checkoutStep;
  return {
    ...d,
    shop: {
      ...s,
      utility: { ...s.utility, transfer: c.transfer },
      hero: { ...s.hero, lead: c.heroLead },
      trust: trust as typeof s.trust,
      home: { ...s.home, howLead: c.howLead, howSteps: howSteps as typeof s.home.howSteps },
      buy: { ...s.buy, priceNote: c.priceNote },
      cart: { ...s.cart, paymentMethod: c.paymentMethod, secure: c.secure },
      checkout: { ...s.checkout, steps: steps as typeof s.checkout.steps },
    },
  };
}
