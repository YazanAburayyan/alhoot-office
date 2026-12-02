import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import {
  faRightLeft,
  faShieldHalved,
  faEnvelopeOpenText,
  faFileSignature,
  faCarBurst,
  faTruckPickup,
  faRotateLeft,
  faUserPlus,
} from "@fortawesome/free-solid-svg-icons";
import { faIdCard, faUser } from "@fortawesome/free-regular-svg-icons";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

export const business = {
  name: "مكتب الحوت",
  tagline: "نقل ملكية وتأمين سيارات",
  host: "معرض بركات الحوت لتجارة السيارات",
  address: "حي وادي الرياح، القادسية، الرياض 13261",
  geo: { lat: 24.8304852, lng: 46.8317706 },
  phoneDisplay: "057 065 6310",
  phoneE164: "+966570656310",
  rating: { value: "5.0", count: 13, countAr: "١٣" },
};

export const links = {
  tel: "tel:+966570656310",
  whatsapp: "https://wa.me/966570656310",
  maps: "https://www.google.com/maps?cid=14781866165242084143",
  directions:
    "https://www.google.com/maps/dir/?api=1&destination=24.8304852,46.8317706",
  tiktok: "https://www.tiktok.com/@elsayed_k7alil",
};

// Root-relative so the anchors also work from /services pages.
export const nav = [
  { href: "/services", label: "الخدمات" },
  { href: "/#prices", label: "الأسعار" },
  { href: "/#reviews", label: "التقييمات" },
  { href: "/#faq", label: "الأسئلة" },
  { href: "#contact", label: "العنوان" },
];

type Service = { icon: IconDefinition; title: string; text: string; slug: string };

// Homepage cards. `slug` points the "التفاصيل" link at a /services page.
export const services: Service[] = [
  {
    icon: faRightLeft,
    title: "نقل ملكية",
    text: "بين أفراد عبر أبشر. البائع والمشتري يوافقون من جوالاتهم.",
    slug: "instant-ownership-transfer",
  },
  {
    icon: faShieldHalved,
    title: "تأمين ضد الغير وشامل",
    text: "إصدار وتجديد من شركات تأمين مرخّصة، والسعر حسب السيارة وعمر السائق.",
    slug: "individual-insurance",
  },
  {
    icon: faEnvelopeOpenText,
    title: "تجهيز خطابات",
    text: "نجهّز لك خطابات هيئة النقل والمرور اللي تحتاجها معاملتك.",
    slug: "transport-authority-letters",
  },
  {
    icon: faFileSignature,
    title: "تجديد استمارة ومعاملات المرور",
    text: "تجديد الاستمارة، إضافة مستخدم، واستبدال اللوحات.",
    slug: "vehicle-user-management",
  },
];

export const ticker: { icon: IconDefinition; label: string }[] = [
  { icon: faRightLeft, label: "نقل ملكية فوري" },
  { icon: faShieldHalved, label: "تأمين ضد الغير" },
  { icon: faCarBurst, label: "تأمين شامل" },
  { icon: faTruckPickup, label: "نقل خاص ونقل عام" },
  { icon: faFileSignature, label: "تجديد استمارة" },
  { icon: faRotateLeft, label: "استرجاع تأمين" },
  { icon: faUserPlus, label: "إضافة مستخدم واستبدال لوحات" },
];

export const prices: { icon: IconDefinition; name: string; note: string; price: string }[] = [
  { icon: faRightLeft, name: "نقل ملكية السيارة", note: "بين أفراد، عبر أبشر", price: "٣٥٠ ريال" },
  { icon: faShieldHalved, name: "تأمين ضد الغير", note: "حسب السيارة وعمر السائق", price: "حسب العرض" },
  { icon: faCarBurst, name: "تأمين شامل", note: "نجيب لك أكثر من عرض وتختار", price: "حسب العرض" },
  { icon: faTruckPickup, name: "نقل خاص ونقل عام", note: "يشمل خطابات هيئة النقل", price: "اسألنا" },
  { icon: faFileSignature, name: "تجديد استمارة", note: "مع حجز الفحص الدوري إذا تحتاج", price: "اسألنا" },
  { icon: faRotateLeft, name: "استرجاع تأمين بعد البيع", note: "للمدة المتبقية من الوثيقة", price: "اسألنا" },
  { icon: faUserPlus, name: "إضافة مستخدم واستبدال لوحات", note: "نفس المالك أو مالك مختلف", price: "اسألنا" },
];

export const papers = [
  {
    icon: faIdCard,
    title: "البائع",
    text: "صورة الاستمارة، فحص دوري ساري، السيارة بدون مخالفات أو إيقاف، وحساب أبشر فعّال.",
  },
  {
    icon: faUser,
    title: "المشتري",
    text: "هوية أو إقامة سارية، رخصة قيادة سارية، وما عليه مخالفات. التأمين نطلعه له نحن.",
  },
];

export const faqs = [
  {
    q: "كم سعر نقل الملكية؟",
    a: "٣٥٠ ريال. التأمين سعره منفصل ويختلف حسب السيارة وعمر السائق، ونقولك السعر قبل ما نبدأ.",
  },
  {
    q: "كم تاخذ المعاملة؟",
    a: "نقل الملكية غالباً نفس اليوم إذا الفحص ساري وما على السيارة مخالفات. التأمين يصدر خلال دقائق.",
  },
  {
    q: "لازم أجي المعرض؟",
    a: "لا. تقدر تخلّص كل شي على واتساب وتوافق من أبشر، حتى لو كنت برا الرياض. وإذا حاب تجي، حياك.",
  },
  {
    q: "السيارة عليها أقساط بنك، ينفع أنقلها؟",
    a: "لازم تتصفى الأقساط أو توافق جهة التمويل أول. ابعت لنا التفاصيل ونقولك الخطوات.",
  },
  {
    q: "الفحص الدوري منتهي، شو أسوي؟",
    a: "لازم يكون الفحص ساري قبل النقل. نقدر نساعدك تحجز موعد.",
  },
  {
    q: "أوقات الدوام؟",
    a: "السبت إلى الخميس من ١٠ الصبح لـ ١ الظهر، ومن ٤ العصر لـ ٩ بالليل. الجمعة من ٤ لـ ٩.",
  },
];
