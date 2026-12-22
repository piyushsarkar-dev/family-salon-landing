export const BRAND = {
  name: "Family Salon",
  subtitle: "Barbershop",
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
