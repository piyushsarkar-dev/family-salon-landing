import type { FaqItem, MenuLinkItem, PriceColumn, ServiceItem } from "./types";

export const BRAND = {
  name: "Family Salon",
  subtitle: "Barbershop",
} as const;

export const ASSETS = {
  streetPlate: "/images/street-facade.webp",
  chairScene: "/images/chair-scene.webp",
  storyStill: "/images/story-shave.webp",
  chairIdleLoop:
    "https://cdn.coverr.co/videos/coverr-cutting-a-man-s-hair-2016/1080p.mp4",
  chairIdleLoopAt: 16.3,
  storyRazorLoop:
    "https://cdn.coverr.co/videos/coverr-hair-grooming-in-barbershop-5246/1080p.mp4",
  storyRazorLoopAt: 11.8,
} as const;

export const LAYOUT = {
  TABLET_MAX: 1023,
  MOBILE_MAX: 767,
  WALK_VH: 1.2,
  HOLD_VH: 0.35,
  PRINT_VH: 0.75,
  NAV_LIGHT_THRESHOLD_PX: 40,
  RESIZE_HEIGHT_THRESHOLD_PX: 120,
  CHAIR_PROGRESS_THRESHOLD: 0.995,
  LINK_SCROLL_DURATION_S: 2.2,
} as const;

export const MENU_LINKS: MenuLinkItem[] = [
  { label: "Story", target: "story" },
  { label: "Services", target: "services" },
  { label: "Prices", target: "prices" },
  { label: "FAQ", target: "faq" },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "slick-back",
    title: "Slick back",
    caption: "A clean, timeless finish.",
    image: "/images/service-slick-back.webp",
  },
  {
    id: "buzz-cut",
    title: "Buzz cut",
    caption: "A low-maintenance classic.",
    image: "/images/service-buzz-cut.webp",
  },
  {
    id: "modern-mullet",
    title: "Modern mullet",
    caption: "Texture and shape, with attitude.",
    image: "/images/service-modern-mullet.webp",
  },
  {
    id: "curly-top",
    title: "Curly top",
    caption: "Natural volume, defined and controlled.",
    image: "/images/service-curly-top.webp",
  },
];

export const PRICE_COLUMNS: PriceColumn[] = [
  {
    id: "classic",
    offset: 0,
    lines: [
      { label: "Haircut", amount: 45 },
      { label: "Skin Fade", amount: 30 },
      { label: "Beard Trim", amount: 20 },
      { label: "Hot Towel Shave", amount: 25 },
      { label: "Haircut + Beard", amount: 15 },
    ],
    total: 135,
  },
  {
    id: "senior",
    offset: 0.04,
    lines: [
      { label: "Haircut", amount: 50 },
      { label: "Skin Fade", amount: 35 },
      { label: "Beard Trim", amount: 20 },
      { label: "Hot Towel Shave", amount: 25 },
      { label: "Haircut + Beard", amount: 15 },
    ],
    total: 145,
  },
  {
    id: "master",
    offset: 0.12,
    lines: [
      { label: "Haircut", amount: 55 },
      { label: "Skin Fade", amount: 40 },
      { label: "Beard Trim", amount: 25 },
      { label: "Hot Towel Shave", amount: 30 },
      { label: "Haircut + Beard", amount: 15 },
    ],
    total: 165,
  },
];

export const CALC_KEYS: readonly string[] = [
  "7",
  "8",
  "9",
  "C",
  "4",
  "5",
  "6",
  "+",
  "1",
  "2",
  "3",
  "=",
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "01",
    title: "Do I need an appointment?",
    content:
      "Walk-ins are always welcome, though booking ahead secures your preferred barber and time slot — especially on Friday afternoons and weekends.",
  },
  {
    id: "02",
    title: "What services do you offer?",
    content:
      "Precision haircuts, skin fades, textured crops, beard sculpting, and traditional hot-towel straight-razor shaves — finished with classic tonic and styling.",
  },
  {
    id: "03",
    title: "How long does a visit take?",
    content:
      "A standard haircut runs 35 to 45 minutes. Pair it with a beard trim or hot-towel shave and allow about 60 to 75 minutes so nothing is ever rushed.",
  },
  {
    id: "04",
    title: "What makes your shave special?",
    content:
      "We prep the skin with steamed eucalyptus towels, rich badger-brushed lather, and two careful passes with a fresh straight blade, followed by a cool balm finish.",
  },
  {
    id: "05",
    title: "Do you serve the whole family?",
    content:
      "Yes — Family Salon welcomes gentlemen, young adults, and kids alike. Every chair is set up for calm, unhurried grooming suited to each generation.",
  },
  {
    id: "06",
    title: "Which payment methods work?",
    content:
      "We accept cash, all major debit and credit cards, and contactless mobile payments right at the counter once you step out of the chair.",
  },
  {
    id: "07",
    title: "Can I reschedule my slot?",
    content:
      "Of course. Just call or stop by at least two hours before your appointment and we will gladly shift your booking to a better time.",
  },
  {
    id: "08",
    title: "When are the doors open?",
    content:
      "We open Tuesday through Sunday from 9:00 AM to 8:00 PM. Drop in early for a quiet morning cut or swing by after work before closing.",
  },
];

export function clamp(value: number, min = 0, max = 1): number {
  return Math.min(max, Math.max(min, value));
}

export function easeOutQuart(t: number): number {
  const c = clamp(t);
  return 1 - Math.pow(1 - c, 4);
}

export function formatCurrency(amount: number): string {
  return `$${amount.toFixed(2)}`;
}
