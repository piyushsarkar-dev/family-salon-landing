"use client";

import { ActionButton } from "./ActionButton";
import { CalculatorReceipt } from "./CalculatorReceipt";
import { clamp, LAYOUT, PRICE_COLUMNS } from "@/lib/constants";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap-setup";
import {
  acquireScrollEngine,
  getHeroVh,
  scrollToSection,
} from "@/lib/scroll-controller";
import type { ReceiptHandle } from "@/lib/types";
import { useRef } from "react";

export function PriceListSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pinRef = useRef<HTMLDivElement | null>(null);
  const receiptRefs = useRef<(ReceiptHandle | null)[]>([]);

  useGSAP(
    () => {
      const releaseEngine = acquireScrollEngine();
      const mm = gsap.matchMedia();

      const measureAll = () => {
        for (const handle of receiptRefs.current) {
          handle?.measure();
        }
      };

      const applyReceipts = (progress: number) => {
        for (let i = 0; i < PRICE_COLUMNS.length; i++) {
          const handle = receiptRefs.current[i];
          if (!handle) continue;
          handle.setPrint(clamp((progress - PRICE_COLUMNS[i].offset) / 0.88));
        }
      };

      // Desktop & Tablet (>= 768px): pinned price list while receipts print
      mm.add("(min-width: 768px)", () => {
        const pricesSection = sectionRef.current;
        const pricesPin = pinRef.current;
        if (!pricesSection || !pricesPin) return;

        const st = ScrollTrigger.create({
          id: "prices-pin",
          trigger: pricesSection,
          start: "top top",
          end: () => `+=${Math.round(getHeroVh() * LAYOUT.PRINT_VH)}`,
          pin: pricesPin,
          pinSpacing: true,
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => applyReceipts(self.progress),
          onRefresh: (self) => {
            measureAll();
            applyReceipts(self.progress);
          },
          onLeave: () => applyReceipts(1),
          onLeaveBack: () => applyReceipts(0),
        });

        measureAll();
        applyReceipts(st.progress);
      });

      // Mobile (<= 767px): unpinned per-column print
      mm.add("(max-width: 767px)", () => {
        receiptRefs.current.forEach((handle, index) => {
          const colEl = handle?.getColumnElement();
          if (!handle || !colEl) return;

          const st = ScrollTrigger.create({
            id: `receipt-mobile-${index}`,
            trigger: colEl,
            start: "top 92%",
            end: () => `+=${Math.round(getHeroVh() * 0.55)}`,
            scrub: true,
            invalidateOnRefresh: true,
            onUpdate: (self) => handle.setPrint(self.progress),
            onRefresh: (self) => {
              handle.measure();
              handle.setPrint(self.progress);
            },
            onLeave: () => handle.setPrint(1),
            onLeaveBack: () => handle.setPrint(0),
          });

          handle.measure();
          handle.setPrint(st.progress);
        });
      });

      ScrollTrigger.refresh();

      return () => {
        mm.revert();
        releaseEngine();
      };
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="prices"
      aria-labelledby="prices-heading"
      className="relative z-10 -mt-px w-full bg-[#F1EEE8] pt-px text-[#141821]">
      <div
        ref={pinRef}
        className="salon-prices-sticky">
        <div className="salon-prices-header">
          <h2
            id="prices-heading"
            className="salon-display salon-prices-headline font-black text-[#141821]">
            See our price list.
          </h2>
          <ActionButton
            variant="ink"
            onClick={() => scrollToSection("prices")}>
            Book now
          </ActionButton>
        </div>

        <div className="salon-calcs-grid items-start">
          {PRICE_COLUMNS.map((column, index) => (
            <CalculatorReceipt
              key={column.id}
              ref={(handle) => {
                receiptRefs.current[index] = handle;
              }}
              column={column}
            />
          ))}
        </div>
      </div>

      {/* Tight transition spacing into the FAQ section */}
      <div
        aria-hidden="true"
        style={{ height: "calc(36 * var(--u))" }}
      />
    </section>
  );
}
