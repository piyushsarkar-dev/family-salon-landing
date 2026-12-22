import type { MenuLinkItem } from "./types";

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
