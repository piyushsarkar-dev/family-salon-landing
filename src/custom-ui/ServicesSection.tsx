"use client";

import { SERVICES } from "@/lib/constants";
import { gsap, useGSAP } from "@/lib/gsap-setup";
import { acquireScrollEngine, computeU } from "@/lib/scroll-controller";
import { useRef } from "react";

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const wrapperRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const portraitRefs = useRef<(HTMLImageElement | null)[]>([]);

  useGSAP(
    () => {
      const releaseEngine = acquireScrollEngine();
      const mm = gsap.matchMedia();

      const setupServiceTriggers = (isDesktop: boolean) => {
        for (let index = 0; index < SERVICES.length; index++) {
          const wrapper = wrapperRefs.current[index];
          const card = cardRefs.current[index];
          const portrait = portraitRefs.current[index];
          if (!wrapper || !card || !portrait) continue;

          const stagger = isDesktop ? index * 0.07 : (index % 2) * 0.08;
          const startPct = Math.round((1 - stagger * 0.6) * 1000) / 10;
          const endPct = Math.round((0.4 - stagger * 0.6) * 1000) / 10;

          gsap.fromTo(
            card,
            { y: () => 160 * computeU(window.innerWidth) },
            {
              y: 0,
              ease: "power3.out",
              scrollTrigger: {
                id: `service-rise-${index}`,
                trigger: wrapper,
                start: `top ${startPct}%`,
                end: `top ${endPct}%`,
                scrub: true,
                invalidateOnRefresh: true,
              },
            },
          );

          gsap.fromTo(
            portrait,
            {
              yPercent: -50,
              scale: 1.08,
              y: () => 0.05 * wrapper.offsetHeight,
            },
            {
              yPercent: -50,
              scale: 1.08,
              y: () => -0.05 * wrapper.offsetHeight,
              ease: "none",
              scrollTrigger: {
                id: `service-parallax-${index}`,
                trigger: wrapper,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
                invalidateOnRefresh: true,
              },
            },
          );
        }
      };

      mm.add("(min-width: 1024px)", () => {
        setupServiceTriggers(true);
      });

      mm.add("(max-width: 1023px)", () => {
        setupServiceTriggers(false);
      });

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
      id="services"
      aria-label="Salon services"
      className="relative z-10 -mt-px w-full bg-[#F1EEE8] pt-px text-[#141821]">
      <div className="salon-services-grid">
        {SERVICES.map((service, index) => (
          <div
            key={service.id}
            ref={(el) => {
              wrapperRefs.current[index] = el;
            }}>
            <article
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              className="will-change-transform">
              <div
                className="relative w-full overflow-hidden bg-[#D8D3C8]"
                style={{ aspectRatio: "268 / 318" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  ref={(el) => {
                    portraitRefs.current[index] = el;
                  }}
                  src={service.image}
                  alt={`${service.title} haircut portrait`}
                  loading="lazy"
                  decoding="async"
                  className="absolute top-1/2 left-0 w-full object-cover object-top will-change-transform"
                  style={{
                    aspectRatio: "4 / 5",
                  }}
                />
              </div>

              <h3 className="salon-display salon-service-title font-black text-[#141821]">
                {service.title}
              </h3>
              <p className="salon-body salon-service-caption text-[#30343d]">
                {service.caption}
              </p>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
