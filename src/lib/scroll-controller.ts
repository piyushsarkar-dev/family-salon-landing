"use client";

import Lenis from "lenis";
import { easeOutQuart, LAYOUT } from "./constants";
import { gsap, ScrollTrigger } from "./gsap-setup";
import type { ScrollTarget } from "./types";

type NavLightListener = (isLight: boolean) => void;
type WordmarkListener = (opacity: number) => void;

let lenisInstance: Lenis | null = null;
let tickerHandler: ((time: number) => void) | null = null;
let resizeHandler: (() => void) | null = null;
let resizeTimer: number | null = null;
let mountCount = 0;
let fontsListenerAttached = false;
let fontsCancelled = false;

let heroVh = 900;
let lastWidth = 0;
let lastHeight = 0;
let currentIsLight = false;
let currentWordmarkOpacity = 0;

const navLightListeners = new Set<NavLightListener>();
const wordmarkListeners = new Set<WordmarkListener>();

export function computeU(width: number): number {
  if (width <= LAYOUT.MOBILE_MAX) return width / 420;
  if (width <= LAYOUT.TABLET_MAX) return width / 1000;
  return width / 1440;
}

export function getHeroVh(): number {
  return heroVh;
}

function syncViewportVars(): void {
  const w = window.innerWidth;
  const h = window.innerHeight;
  heroVh = h;
  lastWidth = w;
  lastHeight = h;
  document.documentElement.style.setProperty("--u", `${computeU(w)}px`);
  document.documentElement.style.setProperty("--hero-vh", `${h / 100}px`);
}

export function acquireScrollEngine(): () => void {
  if (typeof window === "undefined") return () => {};

  if (mountCount === 0) {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);

    syncViewportVars();

    const lenis = new Lenis({
      lerp: 0.1,
      wheelMultiplier: 1,
      smoothWheel: true,
    });
    lenisInstance = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    tickerHandler = onTick;
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const onResize = () => {
      const nextWidth = window.innerWidth;
      const nextHeight = window.innerHeight;
      const widthChanged = nextWidth !== lastWidth;
      const heightChangedSignificantly =
        Math.abs(nextHeight - lastHeight) > LAYOUT.RESIZE_HEIGHT_THRESHOLD_PX;
      if (!widthChanged && !heightChangedSignificantly) return;

      syncViewportVars();
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
        resizeTimer = null;
      }, 120);
    };
    resizeHandler = onResize;
    window.addEventListener("resize", onResize, { passive: true });

    fontsCancelled = false;
    if (!fontsListenerAttached && document.fonts && "ready" in document.fonts) {
      fontsListenerAttached = true;
      void document.fonts.ready.then(() => {
        fontsListenerAttached = false;
        if (!fontsCancelled) {
          ScrollTrigger.refresh();
        }
      });
    }
  }

  mountCount += 1;
  let released = false;

  return () => {
    if (released) return;
    released = true;
    mountCount = Math.max(0, mountCount - 1);
    if (mountCount !== 0) return;

    fontsCancelled = true;
    if (resizeTimer !== null) {
      window.clearTimeout(resizeTimer);
      resizeTimer = null;
    }
    if (resizeHandler) {
      window.removeEventListener("resize", resizeHandler);
      resizeHandler = null;
    }
    if (tickerHandler) {
      gsap.ticker.remove(tickerHandler);
      tickerHandler = null;
    }
    if (lenisInstance) {
      lenisInstance.destroy();
      lenisInstance = null;
    }
  };
}

export function setNavLightState(isLight: boolean): void {
  if (isLight === currentIsLight) return;
  currentIsLight = isLight;
  for (const listener of navLightListeners) {
    listener(isLight);
  }
}

export function subscribeNavLightState(listener: NavLightListener): () => void {
  navLightListeners.add(listener);
  listener(currentIsLight);
  return () => {
    navLightListeners.delete(listener);
  };
}

export function setWordmarkOpacity(opacity: number): void {
  currentWordmarkOpacity = opacity;
  for (const listener of wordmarkListeners) {
    listener(opacity);
  }
}

export function subscribeWordmarkOpacity(
  listener: WordmarkListener,
): () => void {
  wordmarkListeners.add(listener);
  listener(currentWordmarkOpacity);
  return () => {
    wordmarkListeners.delete(listener);
  };
}

export function pauseSmoothScroll(): void {
  lenisInstance?.stop();
}

export function resumeSmoothScroll(): void {
  lenisInstance?.start();
}

export function scrollToSection(target: ScrollTarget): void {
  if (typeof window === "undefined") return;

  const lenis = lenisInstance;
  lenis?.start();

  let destination: number | HTMLElement = 0;

  if (target === "top") {
    destination = 0;
  } else if (target === "story") {
    const heroTrigger = ScrollTrigger.getById("hero-walk");
    destination =
      heroTrigger ? heroTrigger.end : (document.getElementById("story") ?? 0);
  } else if (target === "services") {
    destination = document.getElementById("services") ?? 0;
  } else if (target === "faq") {
    destination = document.getElementById("faq") ?? 0;
  } else {
    const pricesTrigger = ScrollTrigger.getById("prices-pin");
    destination =
      pricesTrigger ?
        pricesTrigger.end
      : (document.getElementById("prices") ?? 0);
  }

  if (lenis) {
    lenis.scrollTo(destination, {
      duration: LAYOUT.LINK_SCROLL_DURATION_S,
      easing: easeOutQuart,
    });
  } else if (typeof destination === "number") {
    window.scrollTo({ top: destination, behavior: "smooth" });
  } else {
    destination.scrollIntoView({ behavior: "smooth" });
  }
}
