"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export type RevealVariant = "unroll" | "brush" | "seal" | "card" | "gold-rule";

interface ChineseRevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  delayMs?: number;
  lazy?: boolean;
  minHeightClass?: string;
  className?: string;
}

const VARIANT_CLASS: Record<RevealVariant, string> = {
  unroll: "cn-unroll",
  brush: "cn-brush",
  seal: "cn-seal",
  card: "cn-card",
  "gold-rule": "cn-gold-rule",
};

export default function ChineseReveal({
  children,
  variant = "unroll",
  delayMs = 0,
  lazy = false,
  minHeightClass = "",
  className = "",
}: ChineseRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [shouldMount, setShouldMount] = useState(!lazy);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setShouldMount(true);
      setInView(true);
      return;
    }

    let mountObserver: IntersectionObserver | undefined;
    if (lazy) {
      mountObserver = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            setShouldMount(true);
            mountObserver?.disconnect();
          }
        },
        { rootMargin: "240px 0px" },
      );
      mountObserver.observe(el);
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          revealObserver.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -50px 0px" },
    );
    revealObserver.observe(el);

    return () => {
      mountObserver?.disconnect();
      revealObserver.disconnect();
    };
  }, [lazy]);

  return (
    <div
      ref={ref}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`${VARIANT_CLASS[variant]} ${inView ? "cn-in" : ""} ${
        !shouldMount ? minHeightClass : ""
      } ${className}`}
    >
      {shouldMount ? children : null}
    </div>
  );
}
