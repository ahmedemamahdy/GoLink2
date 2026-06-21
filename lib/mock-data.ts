import { Lang } from "./i18n";

// Fixed mock FX rate: 1 KWD = 12.5 SAR
export const SAR_PER_KWD = 12.5;

export function fmtKWD(kwd: number) {
  return `KWD ${kwd.toFixed(3)}`;
}
export function fmtSAR(kwd: number) {
  return `SAR ${(kwd * SAR_PER_KWD).toFixed(2)}`;
}

export interface BiText {
  en: string;
  ar: string;
}
export function bi(text: BiText, lang: Lang) {
  return text[lang];
}

export interface SocialLink {
  id: string;
  label: BiText;
  url: string;
  icon: "instagram" | "tiktok" | "youtube" | "twitter" | "snapchat" | "link" | "globe";
  active: boolean;
  clicks: number;
}

export interface Service {
  id: string;
  title: BiText;
  desc: BiText;
  priceKwd: number;
}

export interface Client {
  id: string;
  name: BiText;
  contact: string;
  invoices: number;
  totalKwd: number;
}

export interface Invoice {
  id: string;
  number: string;
  client: BiText;
  service: BiText;
  amountKwd: number;
  status: "paid" | "pending" | "overdue";
  date: string;
}

export interface Thread {
  id: string;
  name: BiText;
  preview: BiText;
  time: string;
  unread: boolean;
  avatarColor: string;
}

export const creator = {
  name: "Ahmed Al-Saleh",
  handle: "ahmed",
  displayName: { en: "Ahmed — 4Sale Kuwait", ar: "أحمد — فور سيل الكويت" } as BiText,
  bio: {
    en: "Kuwait-based creator & marketplace host. Cars, tech & lifestyle.",
    ar: "صانع محتوى ومقدّم في الكويت. سيارات وتقنية وأسلوب حياة.",
  } as BiText,
  avatar: "GL",
  verified: true,
  verifyExpiry: "19-06-2028",
  plan: "Pro",
};

export const socialLinks: SocialLink[] = [
  { id: "l1", label: { en: "Instagram", ar: "إنستغرام" }, url: "https://instagram.com/ahmed", icon: "instagram", active: true, clicks: 1280 },
  { id: "l2", label: { en: "TikTok", ar: "تيك توك" }, url: "https://tiktok.com/@ahmed", icon: "tiktok", active: true, clicks: 940 },
  { id: "l3", label: { en: "YouTube", ar: "يوتيوب" }, url: "https://youtube.com/@ahmed", icon: "youtube", active: true, clicks: 610 },
  { id: "l4", label: { en: "Snapchat", ar: "سناب شات" }, url: "https://snapchat.com/add/ahmed", icon: "snapchat", active: true, clicks: 322 },
];

export const services: Service[] = [
  {
    id: "s1",
    title: { en: "Instagram story feature", ar: "إعلان ستوري إنستغرام" },
    desc: { en: "One 24-hour story with swipe-up to your product.", ar: "ستوري واحد لمدة 24 ساعة مع رابط لمنتجك." },
    priceKwd: 3.0,
  },
  {
    id: "s2",
    title: { en: "Dedicated reel / TikTok", ar: "ريل / تيك توك مخصص" },
    desc: { en: "A 30–45s dedicated video about your brand.", ar: "فيديو مخصص 30–45 ثانية عن علامتك التجارية." },
    priceKwd: 12.0,
  },
  {
    id: "s3",
    title: { en: "Monthly ambassador package", ar: "باقة سفير شهرية" },
    desc: { en: "4 posts + 8 stories across the month.", ar: "4 منشورات + 8 ستوريات خلال الشهر." },
    priceKwd: 45.0,
  },
  {
    id: "s4",
    title: { en: "Event coverage", ar: "تغطية فعالية" },
    desc: { en: "Live on-site coverage with stories & a recap reel.", ar: "تغطية مباشرة في الموقع مع ستوريات وريل تلخيصي." },
    priceKwd: 30.0,
  },
];

export const clients: Client[] = [
  { id: "c1", name: { en: "4Sale Kuwait", ar: "فور سيل الكويت" }, contact: "marketing@4sale.com.kw", invoices: 2, totalKwd: 57.0 },
  { id: "c2", name: { en: "Zain Telecom", ar: "زين للاتصالات" }, contact: "brand@zain.com", invoices: 1, totalKwd: 45.0 },
  { id: "c3", name: { en: "Nø6 Café", ar: "كافيه نمبر 6" }, contact: "hello@no6.cafe", invoices: 1, totalKwd: 12.0 },
];

export const invoices: Invoice[] = [
  {
    id: "i1",
    number: "GL-2026-001",
    client: { en: "4Sale Kuwait", ar: "فور سيل الكويت" },
    service: { en: "Monthly ambassador package", ar: "باقة سفير شهرية" },
    amountKwd: 45.0,
    status: "paid",
    date: "2026-05-28",
  },
  {
    id: "i2",
    number: "GL-2026-002",
    client: { en: "Zain Telecom", ar: "زين للاتصالات" },
    service: { en: "Dedicated reel / TikTok", ar: "ريل / تيك توك مخصص" },
    amountKwd: 12.0,
    status: "pending",
    date: "2026-06-12",
  },
  {
    id: "i3",
    number: "GL-2026-003",
    client: { en: "Nø6 Café", ar: "كافيه نمبر 6" },
    service: { en: "Event coverage", ar: "تغطية فعالية" },
    amountKwd: 30.0,
    status: "overdue",
    date: "2026-06-02",
  },
];

export const threads: Thread[] = [
  {
    id: "t1",
    name: { en: "4Sale Kuwait", ar: "فور سيل الكويت" },
    preview: { en: "Perfect, invoice received — thank you!", ar: "ممتاز، استلمنا الفاتورة — شكراً!" },
    time: "09:24",
    unread: false,
    avatarColor: "#231f20",
  },
  {
    id: "t2",
    name: { en: "Zain Telecom", ar: "زين للاتصالات" },
    preview: { en: "Can we move the reel to next week?", ar: "هل يمكننا تأجيل الريل للأسبوع القادم؟" },
    time: "Yesterday",
    unread: true,
    avatarColor: "#7c3aed",
  },
  {
    id: "t3",
    name: { en: "Nø6 Café", ar: "كافيه نمبر 6" },
    preview: { en: "We loved the event coverage 🙌", ar: "أحببنا تغطية الفعالية 🙌" },
    time: "Mon",
    unread: false,
    avatarColor: "#d97706",
  },
];

// Dashboard counters (kept consistent with the data above)
export const stats = {
  pendingKwd: invoices.filter((i) => i.status !== "paid").reduce((s, i) => s + i.amountKwd, 0), // 42.0
  revenueKwd: invoices.filter((i) => i.status === "paid").reduce((s, i) => s + i.amountKwd, 0), // 45.0
  totalInvoices: invoices.length, // 3
  totalReads: socialLinks.reduce((s, l) => s + l.clicks, 0),
  activeLinks: socialLinks.filter((l) => l.active).length,
  totalLinks: socialLinks.length,
};

export const archive = [
  { year: 2026, records: 3 },
  { year: 2025, records: 0 },
  { year: 2024, records: 0 },
  { year: 2023, records: 0 },
  { year: 2022, records: 0 },
];

export const VAT_RATE = 0.15; // ZATCA standard VAT for SA invoices (mock)
