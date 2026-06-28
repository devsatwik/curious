"use client";

import { useEffect, useMemo, useRef, useState, type ElementType } from "react";

type Props = {
  text: string;
  as?: ElementType;
  className?: string;
  /** dim + bright colors (CSS color strings) */
  dim?: string;
  bright?: string;
  accent?: string;
  /** word tokens (lowercased, punctuation-stripped) to render italic */
  italicWords?: string[];
  /** word tokens to render in the accent color once lit */
  accentWords?: string[];
};

const strip = (w: string) => w.toLowerCase().replace(/[^a-z0-9→]/g, "");

export default function ScrollHighlight({
  text,
  as: Tag = "p",
  className = "",
  dim = "rgba(0,0,0,0.18)",
  bright = "#161413",
  accent = "#de3b2f",
  italicWords = [],
  accentWords = [],
}: Props) {
  const ref = useRef<HTMLElement | null>(null);
  const words = useMemo(() => text.split(" "), [text]);
  const [lit, setLit] = useState(0);

  const italicSet = useMemo(() => new Set(italicWords.map(strip)), [italicWords]);
  const accentSet = useMemo(() => new Set(accentWords.map(strip)), [accentWords]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLit(words.length);
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.82;
      const end = vh * 0.32;
      const p = Math.max(0, Math.min(1, (start - rect.top) / (start - end)));
      setLit(Math.round(p * words.length));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [words.length]);

  return (
    <Tag ref={ref as never} className={className}>
      {words.map((w, i) => {
        const token = strip(w);
        const isLit = i < lit;
        const color = isLit ? (accentSet.has(token) ? accent : bright) : dim;
        return (
          <span
            key={i}
            className="cur-hl-word"
            style={{
              color,
              fontStyle: italicSet.has(token) ? "italic" : undefined,
            }}
          >
            {w}
            {i < words.length - 1 ? " " : ""}
          </span>
        );
      })}
    </Tag>
  );
}
