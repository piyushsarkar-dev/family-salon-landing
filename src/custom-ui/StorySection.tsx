"use client";

import { ActionButton } from "./ActionButton";
import { SeamlessLoopVideo } from "./SeamlessLoopVideo";
import { ASSETS, BRAND, LAYOUT } from "@/lib/constants";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap-setup";
import {
  acquireScrollEngine,
  scrollToSection,
  setNavLightState,
} from "@/lib/scroll-controller";
import { useEffect, useRef, useState } from "react";

export function StorySection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const mediaCardRef = useRef<HTMLDivElement | null>(null);
  const [mediaInView, setMediaInView] = useState(false);

  useEffect(() => {
    const mediaEl = mediaCardRef.current;
    if (!mediaEl) return;

    const mediaObserver = new IntersectionObserver(
      (entries) => {
        setMediaInView(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0 },
    );
    mediaObserver.observe(mediaEl);

    return () => {
      mediaObserver.disconnect();
    };
  }, []);

  useGSAP(
    () => {
      const releaseEngine = acquireScrollEngine();
      const storyEl = sectionRef.current;

      if (storyEl) {
        // Switch fixed header into light frosted mode as Story slides over hero
        ScrollTrigger.create({
          id: "nav-light",
          trigger: storyEl,
          start: `top ${LAYOUT.NAV_LIGHT_THRESHOLD_PX}px`,
          end: "max",
          onEnter: () => setNavLightState(true),
          onLeaveBack: () => setNavLightState(false),
          onRefresh: (self) => setNavLightState(self.progress > 0),
        });

        const revealTargets = storyEl.querySelectorAll("[data-story-reveal]");
        if (revealTargets.length > 0) {
          gsap.fromTo(
            revealTargets,
            { y: 28, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 1.05,
              ease: "power3.out",
              stagger: 0.08,
              scrollTrigger: {
                id: "story-reveal",
                trigger: storyEl,
                start: "top 80%",
                once: true,
              },
            },
          );
        }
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
      id="story"
      aria-labelledby="story-heading"
      className="relative z-10 w-full bg-[#F1EEE8] text-[#141821]"
      style={{
        marginTop: "calc(-100 * var(--hero-vh, 1vh))",
      }}>
      <div className="salon-story-grid items-start">
        <div
          data-story-text-col
          className="flex flex-col items-start">
          <p
            data-story-reveal
            className="salon-serif-italic salon-story-label text-[#141821] will-change-[transform,opacity]">
            Our story
          </p>

          <h2
            id="story-heading"
            data-story-reveal
            className="salon-display salon-story-headline font-black text-[#141821] will-change-[transform,opacity]">
            <span className="block">20 years,</span>
            <span className="block">set in</span>
            <span className="block">brass.</span>
          </h2>

          <p
            data-story-reveal
            className="salon-body salon-story-body text-[#2B2F38] will-change-[transform,opacity]">
            Since 2004, {BRAND.name} has been a home for classic barbering —
            sharp cuts, closer shaves and unwavering attention to detail. Built
            on craft, community and modern tradition, we keep things simple:
            great service, properly done.
          </p>

          <div
            data-story-reveal
            className="salon-story-btn-wrap will-change-[transform,opacity]">
            <ActionButton
              variant="ink"
              onClick={() => scrollToSection("prices")}>
              Book now
            </ActionButton>
          </div>
        </div>

        <div
          ref={mediaCardRef}
          className="relative w-full overflow-hidden bg-[#141821]"
          style={{ aspectRatio: "1532 / 1248" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={ASSETS.storyStill}
            alt="Close-up of a classic straight razor shave at Family Salon"
            loading="lazy"
            decoding="async"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          />
          <SeamlessLoopVideo
            src={ASSETS.storyRazorLoop}
            playing={mediaInView}
            loopAt={ASSETS.storyRazorLoopAt}
            crossFadeMs={300}
            className="absolute inset-0 h-full w-full"
            videoClassName="inset-0 h-full w-full object-cover"
            ariaLabel="Barber trimming hair and beard in the barbershop"
          />
        </div>
      </div>
    </section>
  );
}
