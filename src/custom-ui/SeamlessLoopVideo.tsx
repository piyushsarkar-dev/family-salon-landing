"use client";

import { cn } from "@/lib/utils";
import { useEffect, useRef } from "react";

type SeamlessLoopVideoProps = {
  src: string;
  playing: boolean;
  loopAt: number;
  resetSignal?: number;
  crossFadeMs?: number;
  className?: string;
  videoClassName?: string;
  ariaLabel?: string;
};

export function SeamlessLoopVideo({
  src,
  playing,
  loopAt,
  resetSignal = 0,
  crossFadeMs = 250,
  className,
  videoClassName,
  ariaLabel,
}: SeamlessLoopVideoProps) {
  const videoARef = useRef<HTMLVideoElement | null>(null);
  const videoBRef = useRef<HTMLVideoElement | null>(null);
  const activeSlotRef = useRef<0 | 1>(0);
  const switchingRef = useRef(false);
  const switchTimerRef = useRef<number | null>(null);
  const prevResetRef = useRef(resetSignal);

  useEffect(() => {
    const a = videoARef.current;
    const b = videoBRef.current;
    if (!a || !b) return;

    const resetBoth = () => {
      if (switchTimerRef.current !== null) {
        window.clearTimeout(switchTimerRef.current);
        switchTimerRef.current = null;
      }
      switchingRef.current = false;
      activeSlotRef.current = 0;

      a.pause();
      b.pause();
      try {
        a.currentTime = 0;
        b.currentTime = 0;
      } catch {
        // Ignore seek errors before metadata is ready
      }

      a.style.transition = "none";
      b.style.transition = "none";
      a.style.opacity = "1";
      b.style.opacity = "0";
      a.style.zIndex = "1";
      b.style.zIndex = "2";
    };

    if (resetSignal !== prevResetRef.current) {
      prevResetRef.current = resetSignal;
      resetBoth();
    }
  }, [resetSignal]);

  useEffect(() => {
    const a = videoARef.current;
    const b = videoBRef.current;
    if (!a || !b) return;

    const videos: [HTMLVideoElement, HTMLVideoElement] = [a, b];

    if (!playing) {
      a.pause();
      b.pause();
      return;
    }

    let rafId = 0;
    let cancelled = false;

    const active = videos[activeSlotRef.current];
    void active.play().catch(() => {
      // Browser may block autoplay until interaction or readiness
    });

    const tick = () => {
      if (cancelled) return;
      const currentSlot = activeSlotRef.current;
      const nextSlot: 0 | 1 = currentSlot === 0 ? 1 : 0;
      const current = videos[currentSlot];
      const next = videos[nextSlot];

      if (!switchingRef.current && current.currentTime >= loopAt) {
        switchingRef.current = true;
        try {
          next.currentTime = 0;
        } catch {
          // Ignore seek errors before metadata loads
        }
        next.style.transition = "none";
        next.style.opacity = "0";
        next.style.zIndex = "2";
        current.style.zIndex = "1";

        void next
          .play()
          .then(() => {
            if (cancelled) return;
            next.style.transition = `opacity ${crossFadeMs}ms linear`;
            requestAnimationFrame(() => {
              if (!cancelled) {
                next.style.opacity = "1";
              }
            });

            switchTimerRef.current = window.setTimeout(() => {
              if (cancelled) return;
              current.pause();
              try {
                current.currentTime = 0;
              } catch {
                // Ignore seek errors
              }
              current.style.transition = "none";
              current.style.opacity = "0";
              activeSlotRef.current = nextSlot;
              switchingRef.current = false;
              switchTimerRef.current = null;
            }, crossFadeMs);
          })
          .catch(() => {
            switchingRef.current = false;
          });
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      if (switchTimerRef.current !== null) {
        window.clearTimeout(switchTimerRef.current);
        switchTimerRef.current = null;
      }
      if (switchingRef.current) {
        const activeSlot = activeSlotRef.current;
        const standbySlot: 0 | 1 = activeSlot === 0 ? 1 : 0;
        const activeVideo = videos[activeSlot];
        const standbyVideo = videos[standbySlot];

        standbyVideo.pause();
        try {
          standbyVideo.currentTime = 0;
        } catch {
          // Ignore seek errors
        }
        standbyVideo.style.transition = "none";
        standbyVideo.style.opacity = "0";
        standbyVideo.style.zIndex = "2";

        activeVideo.style.transition = "none";
        activeVideo.style.opacity = "1";
        activeVideo.style.zIndex = "1";
        switchingRef.current = false;
      }
    };
  }, [playing, loopAt, crossFadeMs]);

  return (
    <div
      className={cn(
        "pointer-events-none relative isolate h-full w-full",
        className,
      )}
      aria-label={ariaLabel}
      aria-hidden={ariaLabel ? undefined : true}>
      <video
        ref={videoARef}
        src={src}
        muted
        playsInline
        preload="auto"
        className={cn(
          "absolute inset-0 h-full w-full object-cover",
          videoClassName,
        )}
        style={{ opacity: 1, zIndex: 1 }}
      />
      <video
        ref={videoBRef}
        src={src}
        muted
        playsInline
        preload="auto"
        className={cn(
          "absolute inset-0 h-full w-full object-cover",
          videoClassName,
        )}
        style={{ opacity: 0, zIndex: 2 }}
      />
    </div>
  );
}
