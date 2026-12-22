"use client";

import { BRAND, SERVICES } from "@/lib/constants";
import { scrollToSection } from "@/lib/scroll-controller";
import type { ScrollTarget } from "@/lib/types";
import { ArrowUpIcon } from "lucide-react";
import { type PointerEvent, useCallback, useRef, useState } from "react";

const EXPLORE_LINKS: { label: string; target: ScrollTarget }[] = [
  { label: "Our story", target: "story" },
  { label: "Services", target: "services" },
  { label: "Price list", target: "prices" },
  { label: "FAQ", target: "faq" },
];

export function FooterSection() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [pointer, setPointer] = useState<{ x: number; y: number } | null>(null);

  const handlePointerMove = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      const box = stageRef.current?.getBoundingClientRect();
      if (!box) return;
      setPointer({ x: event.clientX - box.left, y: event.clientY - box.top });
    },
    [],
  );

  const handlePointerLeave = useCallback(() => {
    setPointer(null);
  }, []);

  const lit = pointer !== null;
  const spotlightMask =
    lit ?
      `radial-gradient(280px circle at ${pointer.x.toFixed(1)}px ${pointer.y.toFixed(1)}px, #000 0%, rgba(0,0,0,0.6) 45%, transparent 100%)`
    : "radial-gradient(48% 95% at 50% 60%, rgba(0,0,0,0.32) 0%, transparent 100%)";

  return (
    <footer
      aria-label="Family Salon footer"
      className="relative z-10 w-full overflow-hidden border-t border-white/[0.08] bg-[#08080A] text-white">
      <div className="mx-auto w-full max-w-[calc(1440*var(--u))] px-[calc(20*var(--u))] pt-[calc(64*var(--u))] md:px-[calc(44*var(--u))] md:pt-[calc(88*var(--u))]">
        {/* Top brand + links grid */}
        <div className="grid gap-[calc(40*var(--u))] pb-[calc(48*var(--u))] md:grid-cols-[minmax(0,1.45fr)_repeat(3,minmax(0,1fr))] md:gap-[calc(32*var(--u))] md:pb-[calc(64*var(--u))]">
          {/* Brand column */}
          <div className="flex flex-col items-start">
            <p className="salon-serif-italic text-[calc(32*var(--u))] leading-[1.08] text-white md:text-[calc(38*var(--u))]">
              Your chair is waiting.
            </p>
            <p className="salon-body mt-[calc(16*var(--u))] max-w-[calc(360*var(--u))] text-[calc(15*var(--u))] leading-[1.55] text-neutral-400">
              Classic cuts, closer shaves, and calm attention to detail for
              every generation since 2004.
            </p>
            <div className="mt-[calc(26*var(--u))]">
              <button
                type="button"
                onClick={() => scrollToSection("prices")}
                className="salon-display inline-flex items-center justify-center border border-white bg-white px-[calc(26*var(--u))] py-[calc(16*var(--u))] text-[calc(13*var(--u))] leading-none font-bold tracking-[0.06em] text-[#08080A] transition-[transform,background-color,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white">
                Book now
              </button>
            </div>
          </div>

          {/* Explore */}
          <nav aria-label="Footer navigation">
            <p className="salon-mono text-[calc(11.5*var(--u))] tracking-[0.14em] text-neutral-500 uppercase">
              Explore
            </p>
            <ul className="mt-[calc(18*var(--u))] flex flex-col gap-[calc(12*var(--u))]">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.target}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(link.target)}
                    className="salon-body text-[calc(15*var(--u))] text-neutral-300 transition-colors duration-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <div>
            <p className="salon-mono text-[calc(11.5*var(--u))] tracking-[0.14em] text-neutral-500 uppercase">
              Services
            </p>
            <ul className="mt-[calc(18*var(--u))] flex flex-col gap-[calc(12*var(--u))]">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection("services")}
                    className="salon-body text-[calc(15*var(--u))] text-neutral-300 transition-colors duration-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <p className="salon-mono text-[calc(11.5*var(--u))] tracking-[0.14em] text-neutral-500 uppercase">
              Hours
            </p>
            <ul className="salon-mono mt-[calc(18*var(--u))] flex flex-col gap-[calc(12*var(--u))] text-[calc(13.5*var(--u))] text-neutral-400">
              <li>Tue — Sun</li>
              <li className="text-white">9:00 AM — 8:00 PM</li>
              <li className="text-neutral-500">Walk-ins welcome</li>
              <li className="text-neutral-500">Cash &amp; cards accepted</li>
            </ul>
          </div>
        </div>

        {/* Utility bar */}
        <div className="flex flex-col items-start justify-between gap-[calc(16*var(--u))] border-y border-white/[0.08] py-[calc(20*var(--u))] sm:flex-row sm:items-center">
          <div className="salon-mono flex flex-wrap items-center gap-x-[calc(20*var(--u))] gap-y-[calc(6*var(--u))] text-[calc(12*var(--u))] tracking-[0.08em] text-neutral-500 uppercase">
            <span>© 2026 {BRAND.name}</span>
            <span aria-hidden="true">·</span>
            <span>{BRAND.subtitle} · Est. 2004</span>
          </div>

          <button
            type="button"
            onClick={() => scrollToSection("top")}
            className="salon-mono group inline-flex items-center gap-[calc(8*var(--u))] text-[calc(12*var(--u))] tracking-[0.1em] text-neutral-400 uppercase transition-colors duration-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
            <span>Back to top</span>
            <ArrowUpIcon
              aria-hidden="true"
              className="h-[calc(14*var(--u))] w-[calc(14*var(--u))] transition-transform duration-200 group-hover:-translate-y-0.5"
            />
          </button>
        </div>
      </div>

      {/* Full-width cursor-tracking monochrome Wordmark Spotlight stage */}
      <div
        ref={stageRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="@container relative w-full cursor-default px-[calc(16*var(--u))] pt-[calc(28*var(--u))] pb-[calc(22*var(--u))] select-none md:px-[calc(32*var(--u))] md:pt-[calc(36*var(--u))] md:pb-[calc(28*var(--u))]">
        <div className="relative grid w-full place-items-center">
          {/* Dim etched base wordmark */}
          <span
            aria-hidden="true"
            className="salon-display col-start-1 row-start-1 block w-full text-center leading-[0.86] font-black tracking-[-0.025em] whitespace-nowrap text-white/[0.06]"
            style={{ fontSize: "clamp(32px, 10.6cqi, 180px)" }}>
            {BRAND.name}
          </span>

          {/* Cursor-illuminated pure white spotlight wordmark */}
          <span
            aria-hidden="true"
            className="salon-display pointer-events-none col-start-1 row-start-1 block w-full bg-gradient-to-b from-white via-white/95 to-white/45 bg-clip-text text-center leading-[0.86] font-black tracking-[-0.025em] whitespace-nowrap text-transparent transition-opacity duration-300"
            style={{
              fontSize: "clamp(32px, 10.6cqi, 180px)",
              WebkitMaskImage: spotlightMask,
              maskImage: spotlightMask,
              opacity: lit ? 1 : 0.72,
            }}>
            {BRAND.name}
          </span>
        </div>
      </div>
    </footer>
  );
}
