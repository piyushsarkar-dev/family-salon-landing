"use client";

import { BRAND, MENU_LINKS } from "@/lib/constants";
import {
  pauseSmoothScroll,
  resumeSmoothScroll,
  scrollToSection,
  subscribeNavLightState,
  subscribeWordmarkOpacity,
} from "@/lib/scroll-controller";
import type { ScrollTarget } from "@/lib/types";
import {
  type CSSProperties,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

export function SiteHeader() {
  const [isLight, setIsLight] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const headerRef = useRef<HTMLElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const wordmarkRef = useRef<HTMLSpanElement | null>(null);
  const burgerButtonRef = useRef<HTMLButtonElement | null>(null);
  const firstMenuLinkRef = useRef<HTMLButtonElement | null>(null);
  const wasOpenRef = useRef(false);
  const menuOpenRef = useRef(false);

  useEffect(() => {
    const unsubLight = subscribeNavLightState(setIsLight);
    const unsubWordmark = subscribeWordmarkOpacity((opacity) => {
      if (wordmarkRef.current) {
        wordmarkRef.current.style.opacity = opacity.toFixed(3);
      }
    });
    return () => {
      unsubLight();
      unsubWordmark();
    };
  }, []);

  const handleCloseMenu = useCallback(() => {
    if (!menuOpenRef.current) return;
    menuOpenRef.current = false;
    setMenuOpen(false);
    resumeSmoothScroll();
  }, []);

  const handleToggleMenu = useCallback(() => {
    setMenuOpen((prev) => {
      const next = !prev;
      menuOpenRef.current = next;
      if (next) {
        pauseSmoothScroll();
      } else {
        resumeSmoothScroll();
      }
      return next;
    });
  }, []);

  const handleNavigate = useCallback((target: ScrollTarget) => {
    if (menuOpenRef.current) {
      menuOpenRef.current = false;
      setMenuOpen(false);
    }
    scrollToSection(target);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      wasOpenRef.current = true;

      const headerEl = headerRef.current;
      const navEl = navRef.current;
      const siblings = Array.from(
        headerEl?.parentElement?.children ?? [],
      ).filter(
        (el): el is HTMLElement =>
          el instanceof HTMLElement && el !== headerEl && el !== navEl,
      );
      const prevInert = siblings.map((el) => el.inert);
      for (const el of siblings) {
        el.inert = true;
      }

      const timer = window.setTimeout(() => {
        firstMenuLinkRef.current?.focus();
      }, 150);

      const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
          handleCloseMenu();
          return;
        }
        if (event.key !== "Tab") return;

        const focusables = [
          ...(headerEl?.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
          ) ?? []),
          ...(navEl?.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
          ) ?? []),
        ];
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (event.shiftKey) {
          if (!active || !focusables.includes(active) || active === first) {
            event.preventDefault();
            last.focus();
          }
        } else if (!active || !focusables.includes(active) || active === last) {
          event.preventDefault();
          first.focus();
        }
      };

      window.addEventListener("keydown", onKeyDown);
      return () => {
        window.clearTimeout(timer);
        window.removeEventListener("keydown", onKeyDown);
        siblings.forEach((el, idx) => {
          el.inert = prevInert[idx] ?? false;
        });
      };
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      burgerButtonRef.current?.focus();
    }
  }, [menuOpen, handleCloseMenu]);

  return (
    <>
      <header
        ref={headerRef}
        className="salon-nav fixed inset-x-0 top-0 z-50"
        data-light={isLight && !menuOpen ? "true" : "false"}
        data-menu={menuOpen ? "true" : "false"}>
        <div className="salon-nav-inner flex w-full items-center">
          <button
            ref={burgerButtonRef}
            type="button"
            onClick={handleToggleMenu}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="salon-fullscreen-menu"
            className="salon-burger salon-load-rise relative shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D2A65A]"
            style={
              {
                "--reveal-dur": "1s",
                "--reveal-delay": "0s",
              } as CSSProperties
            }>
            <span
              className="salon-burger-bar top-0"
              style={{
                transform:
                  menuOpen ?
                    "translate3d(0, var(--burger-shift), 0) rotate(45deg)"
                  : "translate3d(0, 0, 0) rotate(0deg)",
              }}
            />
            <span
              className="salon-burger-bar top-1/2 -translate-y-1/2"
              style={{
                opacity: menuOpen ? 0 : 1,
              }}
            />
            <span
              className="salon-burger-bar bottom-0"
              style={{
                transform:
                  menuOpen ?
                    "translate3d(0, calc(-1 * var(--burger-shift)), 0) rotate(-45deg)"
                  : "translate3d(0, 0, 0) rotate(0deg)",
              }}
            />
          </button>

          <button
            type="button"
            onClick={() => handleNavigate("prices")}
            className="salon-display salon-nav-cta salon-load-rise font-bold transition-colors duration-300 hover:text-[#D2A65A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D2A65A]"
            style={
              {
                "--reveal-dur": "1.05s",
                "--reveal-delay": "0.12s",
              } as CSSProperties
            }>
            Book now
          </button>

          <span
            ref={wordmarkRef}
            className="salon-display salon-nav-wordmark ml-auto font-extrabold whitespace-nowrap select-none"
            style={{ opacity: 0 }}>
            {BRAND.name}
          </span>
        </div>
      </header>

      <nav
        ref={navRef}
        id="salon-fullscreen-menu"
        aria-label="Primary navigation"
        aria-hidden={!menuOpen}
        data-open={menuOpen ? "true" : "false"}
        className="salon-menu-overlay fixed inset-0 z-40 flex items-center bg-[#0F141E]">
        <ul className="salon-menu-list flex flex-col items-start gap-[calc(8*var(--u))]">
          {MENU_LINKS.map((link, index) => (
            <li
              key={link.target}
              className="overflow-hidden">
              <button
                ref={index === 0 ? firstMenuLinkRef : undefined}
                type="button"
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => handleNavigate(link.target)}
                className="salon-display salon-menu-link block text-left font-black text-[#F1EEE8] hover:text-[#D2A65A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D2A65A]"
                style={
                  {
                    "--menu-delay": `${0.18 + index * 0.06}s`,
                  } as CSSProperties
                }>
                {link.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
