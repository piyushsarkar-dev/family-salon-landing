"use client";

import { BRAND, CALC_KEYS, clamp, formatCurrency } from "@/lib/constants";
import type { PriceColumn, ReceiptHandle } from "@/lib/types";
import { type Ref, useImperativeHandle, useRef } from "react";

type CalculatorReceiptProps = {
  ref?: Ref<ReceiptHandle>;
  column: PriceColumn;
};

export function CalculatorReceipt({ ref, column }: CalculatorReceiptProps) {
  const columnRef = useRef<HTMLDivElement | null>(null);
  const receiptWrapRef = useRef<HTMLDivElement | null>(null);
  const receiptRef = useRef<HTMLDivElement | null>(null);
  const lcdRef = useRef<HTMLDivElement | null>(null);
  const lineRefs = useRef<(HTMLDivElement | null)[]>([]);
  const totalRef = useRef<HTMLDivElement | null>(null);

  const lineThresholdsRef = useRef<number[]>([]);
  const totalThresholdRef = useRef(0.95);
  const lastDisplayRef = useRef("$0.00");

  useImperativeHandle(
    ref,
    () => ({
      measure: () => {
        const receipt = receiptRef.current;
        if (!receipt) return;
        const receiptRect = receipt.getBoundingClientRect();
        const height = receiptRect.height;
        if (height <= 0) return;

        lineThresholdsRef.current = column.lines.map((_, idx) => {
          const el = lineRefs.current[idx];
          if (!el) return 1;
          const rect = el.getBoundingClientRect();
          return (rect.bottom - receiptRect.top) / height;
        });

        if (totalRef.current) {
          const rect = totalRef.current.getBoundingClientRect();
          totalThresholdRef.current = (rect.bottom - receiptRect.top) / height;
        }
      },
      getColumnElement: () => columnRef.current,
      setPrint: (rawProgress: number) => {
        const p = clamp(rawProgress, 0, 1);
        const receiptWrap = receiptWrapRef.current;
        if (receiptWrap) {
          const clipBottom = (1 - p) * 100;
          const slideY = (1 - p) * -8;
          receiptWrap.style.clipPath = `inset(0 -16px ${clipBottom.toFixed(2)}% -16px)`;
          receiptWrap.style.transform = `translate3d(0, ${slideY.toFixed(2)}px, 0)`;
        }

        const lcd = lcdRef.current;
        if (!lcd) return;

        let nextAmount = 0;
        if (p >= totalThresholdRef.current || p >= 0.99) {
          nextAmount = column.total;
        } else {
          const thresholds = lineThresholdsRef.current;
          for (let i = 0; i < column.lines.length; i++) {
            const threshold = thresholds[i] ?? 1;
            if (p >= threshold) {
              nextAmount += column.lines[i].amount;
            }
          }
        }

        const formatted = formatCurrency(nextAmount);
        if (formatted !== lastDisplayRef.current) {
          lastDisplayRef.current = formatted;
          lcd.textContent = formatted;
        }
      },
    }),
    [column],
  );

  return (
    <div
      ref={columnRef}
      className="salon-calc-col flex flex-col">
      {/* Desk calculator body */}
      <div
        className="salon-calc-body relative z-10 w-full select-none"
        style={{
          borderRadius:
            "calc(12 * var(--u)) calc(12 * var(--u)) calc(7 * var(--u)) calc(7 * var(--u))",
          padding: "calc(12 * var(--u))",
          paddingBottom: "calc(16 * var(--u))",
        }}>
        {/* LCD display */}
        <div
          ref={lcdRef}
          aria-hidden="true"
          className="salon-calc-lcd salon-mono flex w-full items-center justify-end text-[#182018]"
          style={{
            height: "calc(40 * var(--u))",
            fontSize: "calc(21 * var(--u))",
            paddingInline: "calc(10 * var(--u))",
            borderRadius: "calc(3 * var(--u))",
            marginBottom: "calc(10 * var(--u))",
            letterSpacing: "0.02em",
          }}>
          $0.00
        </div>

        {/* 4×3 keypad + tall TOTAL key in 5th column (1.45×) */}
        <div
          aria-hidden="true"
          className="grid w-full"
          style={{
            gridTemplateColumns: "repeat(4, 1fr) 1.45fr",
            gridTemplateRows: "repeat(3, calc(22 * var(--u)))",
            gap: "calc(5 * var(--u))",
          }}>
          {CALC_KEYS.map((keyLabel, idx) => {
            const row = Math.floor(idx / 4) + 1;
            const col = (idx % 4) + 1;
            return (
              <div
                key={keyLabel}
                className="salon-calc-key salon-mono flex items-center justify-center font-medium"
                style={{
                  gridRow: row,
                  gridColumn: col,
                  fontSize: "calc(13 * var(--u))",
                  borderRadius: "calc(3 * var(--u))",
                }}>
                {keyLabel}
              </div>
            );
          })}
          <div
            className="salon-calc-key salon-display flex items-center justify-center font-semibold"
            style={{
              gridRow: "1 / span 3",
              gridColumn: 5,
              fontSize: "calc(11 * var(--u))",
              letterSpacing: "0.04em",
              borderRadius: "calc(3 * var(--u))",
            }}>
            Total
          </div>
        </div>

        {/* Paper exit slot along the bottom edge */}
        <div
          aria-hidden="true"
          className="absolute bottom-[calc(4*var(--u))] left-1/2 -translate-x-1/2 rounded-full bg-[#07090D]"
          style={{
            height: "calc(5 * var(--u))",
            width: "calc(100% - 24 * var(--u))",
            boxShadow: "inset 0 1px 2px rgba(0, 0, 0, 0.9)",
          }}
        />
      </div>

      {/* Receipt shadow & scroll-print clip wrapper */}
      <div
        ref={receiptWrapRef}
        className="salon-receipt-shadow relative z-0 will-change-[clip-path,transform]"
        style={{
          marginTop: "calc(-14 * var(--u))",
          marginInline: "calc(14 * var(--u))",
          clipPath: "inset(0 -16px 100% -16px)",
          transform: "translate3d(0, -8px, 0)",
        }}>
        {/* Receipt paper with crisp SVG sawtooth torn bottom edge */}
        <div
          ref={receiptRef}
          className="salon-receipt-paper salon-mono bg-[#F7F4ED] text-[#141821]"
          style={{
            paddingTop: "calc(30 * var(--u))",
            paddingBottom: "calc(38 * var(--u))",
            paddingInline: "calc(16 * var(--u))",
            fontSize: "calc(13.5 * var(--u))",
            lineHeight: 1.45,
          }}>
          <div className="text-center">
            <div
              className="font-medium uppercase"
              style={{
                fontSize: "calc(15 * var(--u))",
                letterSpacing: "0.12em",
              }}>
              {BRAND.name}
            </div>
            <div
              className="text-[#433A2D] uppercase"
              style={{
                fontSize: "calc(11.5 * var(--u))",
                letterSpacing: "0.14em",
                marginTop: "calc(2 * var(--u))",
              }}>
              {BRAND.subtitle}
            </div>
            <div
              className="mt-[calc(4*var(--u))] font-medium text-[#B8893A] uppercase"
              style={{
                fontSize: "calc(11 * var(--u))",
                letterSpacing: "0.14em",
              }}>
              {column.id}
            </div>
          </div>

          <hr
            aria-hidden="true"
            className="border-0 border-t border-dashed border-[#141821]/35"
            style={{ marginBlock: "calc(14 * var(--u))" }}
          />

          <div className="flex flex-col gap-[calc(8*var(--u))]">
            {column.lines.map((line, idx) => (
              <div
                key={line.label}
                ref={(el) => {
                  lineRefs.current[idx] = el;
                }}
                className="flex items-baseline justify-between gap-[calc(8*var(--u))]">
                <span className="truncate">{line.label}</span>
                <span className="shrink-0 tabular-nums">${line.amount}</span>
              </div>
            ))}
          </div>

          <hr
            aria-hidden="true"
            className="border-0 border-t border-dashed border-[#141821]/35"
            style={{ marginBlock: "calc(14 * var(--u))" }}
          />

          <div
            ref={totalRef}
            className="flex items-baseline justify-between font-medium uppercase">
            <span>Total</span>
            <span className="tabular-nums">${column.total}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
