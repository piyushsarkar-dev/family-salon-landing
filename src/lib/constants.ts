import type { MenuLinkItem, PriceColumn, ServiceItem } from "./types";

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
