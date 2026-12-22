"use client";

import { ASSETS, clamp, LAYOUT } from "@/lib/constants";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap-setup";
import {
  acquireScrollEngine,
  getHeroVh,
  scrollToSection,
  setWordmarkOpacity,
} from "@/lib/scroll-controller";
import { type CSSProperties, useRef, useState } from "react";
import { ActionButton } from "./ActionButton";
import { SeamlessLoopVideo } from "./SeamlessLoopVideo";

export function WalkHero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const facadeImgRef = useRef<HTMLImageElement | null>(null);
  const chairLayerRef = useRef<HTMLDivElement | null>(null);
  const chairImgRef = useRef<HTMLImageElement | null>(null);
  const cueRef = useRef<HTMLDivElement | null>(null);

  const atChairRef = useRef(false);
  const chairVideoActiveRef = useRef(false);
  const inWalkRef = useRef(true);

  const [isAtChair, setIsAtChair] = useState(false);
  const [isChairVideoActive, setIsChairVideoActive] = useState(false);
  const [idleResetSignal, setIdleResetSignal] = useState(0);

  useGSAP(
    () => {
      const releaseEngine = acquireScrollEngine();
      const heroSection = sectionRef.current;
      const heroStage = stageRef.current;
      const facadeEl = facadeImgRef.current;
      const chairLayerEl = chairLayerRef.current;
      const cueEl = cueRef.current;

      const applyHeroVisuals = (
        scrollY: number,
        heroStart: number,
        heroEnd: number,
      ) => {
        const vh = getHeroVh();
        const walkDist = LAYOUT.WALK_VH * vh;
        const walkProgress =
          walkDist > 0 ? clamp((scrollY - heroStart) / walkDist, 0, 1) : 1;
        const isMobile = window.innerWidth <= LAYOUT.MOBILE_MAX;

        // Wordmark fades in during first quarter of the walk
        setWordmarkOpacity(clamp((walkProgress - 0.14) / 0.1, 0, 1));

        // Scroll cue fades out over first 6% of the walk
        if (cueEl) {
          const cueOpacity = clamp(1 - walkProgress / 0.06, 0, 1);
          cueEl.style.opacity = cueOpacity.toFixed(3);
          cueEl.style.visibility = cueOpacity <= 0.005 ? "hidden" : "visible";
        }

        // Scroll-driven dolly push-in from street facade to barbershop chair
        const easedDolly = 1 - Math.pow(1 - walkProgress, 2.2);
        const facadeScale = 1 + easedDolly * 0.42;
        const facadeShiftY = easedDolly * 4.5;
        const facadeOpacity = 1 - clamp((walkProgress - 0.36) / 0.48, 0, 1);

        if (facadeEl) {
          gsap.set(facadeEl, {
            yPercent: facadeShiftY,
            scale: facadeScale,
            opacity: facadeOpacity,
          });
        }

        const chairOpacity = clamp((walkProgress - 0.24) / 0.56, 0, 1);
        const chairScale = 1.14 - easedDolly * 0.14;
        if (chairLayerEl) {
          gsap.set(chairLayerEl, {
            opacity: chairOpacity,
            scale: chairScale,
          });
        }
        if (chairImgRef.current) {
          const chairAnchorX = isMobile ? 50 - 12 * walkProgress : 50;
          chairImgRef.current.style.objectPosition = `${chairAnchorX.toFixed(2)}% 50%`;
        }

        const withinChairRange =
          walkProgress >= LAYOUT.CHAIR_PROGRESS_THRESHOLD && scrollY < heroEnd;
        const shouldPlayChairVideo = walkProgress >= 0.2 && scrollY < heroEnd;

        if (withinChairRange !== atChairRef.current) {
          atChairRef.current = withinChairRange;
          setIsAtChair(withinChairRange);
        }

        if (shouldPlayChairVideo !== chairVideoActiveRef.current) {
          chairVideoActiveRef.current = shouldPlayChairVideo;
          setIsChairVideoActive(shouldPlayChairVideo);
        }

        const backInWalk = walkProgress < 0.15;
        if (backInWalk && !inWalkRef.current) {
          setIdleResetSignal((prev) => prev + 1);
        }
        inWalkRef.current = backInWalk;
      };

      if (heroSection && heroStage) {
        const heroTrigger = ScrollTrigger.create({
          id: "hero-walk",
          trigger: heroSection,
          start: "top top",
          end: () =>
            `+=${Math.round(getHeroVh() * (LAYOUT.WALK_VH + LAYOUT.HOLD_VH + 1))}`,
          pin: heroStage,
          pinSpacing: false,
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) =>
            applyHeroVisuals(self.scroll(), self.start, self.end),
          onLeave: (self) => applyHeroVisuals(self.end, self.start, self.end),
          onEnterBack: (self) =>
            applyHeroVisuals(self.scroll(), self.start, self.end),
          onRefresh: (self) =>
            applyHeroVisuals(self.scroll(), self.start, self.end),
        });
        applyHeroVisuals(
          heroTrigger.scroll(),
          heroTrigger.start,
          heroTrigger.end,
        );
      }

      return () => {
        releaseEngine();
      };
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Family Salon walk-in experience"
      className="relative z-0 w-full bg-[#0F141E]"
      style={{
        height: "calc(355 * var(--hero-vh, 1vh))",
      }}>
      <div
        ref={stageRef}
        className="relative isolate w-full overflow-hidden bg-[#0F141E]"
        style={{
          height: "calc(100 * var(--hero-vh, 1vh))",
        }}>
        {/* Chair scene layer (second step after street facade) */}
        <div
          ref={chairLayerRef}
          className="pointer-events-none absolute inset-0 isolate z-0 h-full w-full overflow-hidden will-change-[transform,opacity]"
          style={{ opacity: 0, transform: "scale(1.14)" }}>
          {/* Poster image shown immediately underneath while video buffers */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={chairImgRef}
            src={ASSETS.chairScene}
            alt="Barber performing a hot-towel straight-razor shave inside Family Salon"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: "50% 50%" }}
          />
          <SeamlessLoopVideo
            src={ASSETS.chairIdleLoop}
            playing={isChairVideoActive}
            resetSignal={idleResetSignal}
            loopAt={ASSETS.chairIdleLoopAt}
            crossFadeMs={350}
            className="absolute inset-0 h-full w-full"
            videoClassName="inset-0 h-full w-full object-cover"
            ariaLabel="Barber cutting a client's hair inside Family Salon"
          />
        </div>

        {/* Street facade plate */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={facadeImgRef}
          src={ASSETS.streetPlate}
          alt="Family Salon night storefront facade with brass-framed glass doors"
          fetchPriority="high"
          decoding="async"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full object-cover object-center will-change-[transform,opacity]"
          style={{ transformOrigin: "50% 58%" }}
        />

        {/* Bottom gradient over lower 46% */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[46%]"
          style={{
            background:
              "linear-gradient(to top, rgba(10, 12, 18, 0.82) 0%, rgba(10, 12, 18, 0.36) 55%, rgba(10, 12, 18, 0) 100%)",
            opacity: isAtChair ? 1 : 0,
            transition: "opacity 0.6s ease",
          }}
        />

        {/* Initial scroll cue */}
        <div
          ref={cueRef}
          className="salon-cue pointer-events-none absolute left-1/2 z-40 flex -translate-x-1/2 flex-col items-center gap-[calc(10*var(--u))] text-[#F1EEE8]">
          <span
            className="salon-display salon-cue-label salon-load-rise font-bold whitespace-nowrap drop-shadow-[0_2px_10px_rgba(10,12,18,0.65)]"
            style={
              {
                "--reveal-dur": "1.05s",
                "--reveal-delay": "0.24s",
              } as CSSProperties
            }>
            Scroll to step inside
          </span>
          <span
            className="salon-load-rise inline-flex"
            style={
              {
                "--reveal-dur": "1.1s",
                "--reveal-delay": "0.45s",
              } as CSSProperties
            }>
            <svg
              className="salon-cue-chevron salon-chevron-nudge drop-shadow-[0_2px_8px_rgba(10,12,18,0.65)]"
              viewBox="0 0 28 14"
              fill="none"
              aria-hidden="true">
              <path
                d="M2 2L14 12L26 2"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="square"
              />
            </svg>
          </span>
        </div>

        {/* Payoff line & CTAs at the chair */}
        <div
          className="salon-payoff absolute left-1/2 z-40 flex -translate-x-1/2 flex-col items-center text-center"
          data-active={isAtChair ? "true" : "false"}
          style={{
            pointerEvents: isAtChair ? "auto" : "none",
          }}>
          <h1
            className="salon-serif-italic salon-payoff-line salon-payoff-item text-[#F1EEE8] drop-shadow-[0_2px_16px_rgba(10,12,18,0.55)]"
            style={{ "--payoff-delay": "0s" } as CSSProperties}>
            Your chair is ready.
          </h1>
          <div
            className="salon-payoff-actions salon-payoff-item flex items-center justify-center"
            style={{ "--payoff-delay": "0.08s" } as CSSProperties}>
            <ActionButton
              variant="brass"
              tabIndex={isAtChair ? 0 : -1}
              className="salon-payoff-primary"
              onClick={() => scrollToSection("prices")}>
              Book now
            </ActionButton>
            <ActionButton
              variant="ghost"
              tabIndex={isAtChair ? 0 : -1}
              className="salon-payoff-secondary"
              onClick={() => scrollToSection("prices")}>
              See prices
            </ActionButton>
            <ActionButton
              variant="ghost"
              tabIndex={isAtChair ? 0 : -1}
              className="salon-payoff-secondary"
              onClick={() => scrollToSection("story")}>
              Our story
            </ActionButton>
          </div>
        </div>
      </div>
    </section>
  );
}
