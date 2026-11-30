"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  /** Final number. Use a string like "12,000" if you want a formatted value. */
  to: number;
  duration?: number;
  className?: string;
  /** Text prefix, e.g. "+" */
  prefix?: string;
  /** Text suffix, e.g. "K" */
  suffix?: string;
  /** Locale for number formatting. */
  locale?: string;
};

export default function CountUp({
  to,
  duration = 1.8,
  className = "",
  prefix = "",
  suffix = "",
  locale = "en-US",
}: Props) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const start = () => {
      if (started.current) return;
      started.current = true;
      const t0 = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - t0) / (duration * 1000));
        // ease-out cubic
        const eased = 1 - Math.pow(1 - t, 3);
        setValue(Math.round(to * eased));
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && start());
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to, duration]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {value.toLocaleString(locale)}
      {suffix}
    </span>
  );
}
