export type ServiceItem = {
  id: string;
  title: string;
  caption: string;
  image: string;
};

export type PriceLine = {
  label: string;
  amount: number;
};

export type PriceColumn = {
  id: string;
  offset: number;
  lines: PriceLine[];
  total: number;
};

export type MenuLinkItem = {
  label: string;
  target: "story" | "services" | "prices";
};

export type FaqItem = {
  id: string;
  title: string;
  content: string;
};

export type ReceiptHandle = {
  setPrint: (progress: number) => void;
  measure: () => void;
  getColumnElement: () => HTMLDivElement | null;
};

export type ScrollTarget = "story" | "services" | "prices";
