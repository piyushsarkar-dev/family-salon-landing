"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/shadcnui/accordion";
import { FAQ_ITEMS } from "@/lib/constants";
import { gsap, useGSAP } from "@/lib/gsap-setup";
import { acquireScrollEngine } from "@/lib/scroll-controller";
import { PlusIcon } from "lucide-react";
import { useRef } from "react";

export function FaqSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const releaseEngine = acquireScrollEngine();
      const faqEl = sectionRef.current;

      if (faqEl) {
        const revealTargets = faqEl.querySelectorAll("[data-faq-reveal]");
        if (revealTargets.length > 0) {
          gsap.fromTo(
            revealTargets,
            { y: 24, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.9,
              ease: "power3.out",
              stagger: 0.05,
              scrollTrigger: {
                id: "faq-reveal",
                trigger: faqEl,
                start: "top 84%",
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
      id="faq"
      aria-labelledby="faq-heading"
      className="relative z-10 -mt-px w-full bg-[#F1EEE8] pt-px text-[#141821]">
      <div className="salon-faq-wrap">
        <div className="border-t border-[#141821]/14 pt-[calc(52*var(--u))]">
          <div className="mb-[calc(44*var(--u))] flex flex-col justify-between gap-[calc(18*var(--u))] md:flex-row md:items-end">
            <div>
              <p
                data-faq-reveal
                className="salon-serif-italic salon-faq-eyebrow text-[#141821]">
                Common questions
              </p>
              <h2
                id="faq-heading"
                data-faq-reveal
                className="salon-display salon-faq-heading font-black text-[#141821]">
                Before you take your chair.
              </h2>
            </div>
            <p
              data-faq-reveal
              className="salon-body salon-faq-lead text-[#2B2F38]/80">
              Everything to know about walk-ins, grooming times, and our house
              standards.
            </p>
          </div>

          <Accordion
            defaultValue={["05"]}
            className="w-full border-t border-[#141821]/14">
            {FAQ_ITEMS.map((item) => (
              <AccordionItem
                key={item.id}
                value={item.id}
                data-faq-reveal
                className="border-b border-[#141821]/14 transition-colors duration-300 data-[open]:border-[#141821]/30">
                <AccordionTrigger className="group w-full gap-[calc(16*var(--u))] py-[calc(22*var(--u))] text-[#141821]/24 transition-colors duration-300 hover:text-[#141821]/65 aria-expanded:text-[#141821]">
                  <span className="flex min-w-0 flex-1 items-start gap-[calc(18*var(--u))] md:gap-[calc(32*var(--u))]">
                    <span className="salon-mono salon-faq-index w-[calc(28*var(--u))] shrink-0 pt-[calc(6*var(--u))] font-medium transition-colors duration-300 group-hover:text-[#B8893A] group-aria-expanded:text-[#B8893A]">
                      {item.id}
                    </span>
                    <span className="salon-display salon-faq-title min-w-0 font-black">
                      {item.title}
                    </span>
                  </span>
                  <PlusIcon
                    aria-hidden="true"
                    strokeWidth={1.75}
                    className="salon-faq-icon shrink-0 text-[#141821]/35 transition-[transform,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-[#141821] group-aria-expanded:rotate-45 group-aria-expanded:text-[#B8893A]"
                  />
                </AccordionTrigger>

                <AccordionContent className="salon-body salon-faq-answer text-[#2B2F38]">
                  {item.content}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
