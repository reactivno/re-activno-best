import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

export function useCountUp(
  end: number,
  duration: number = 2000,
  options?: { prefix?: string; suffix?: string; decimals?: number }
) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!isInView || hasAnimated.current) return;
    hasAnimated.current = true;

    const startTime = performance.now();
    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(eased * end);
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [isInView, end, duration]);

  const decimals = options?.decimals ?? 0;
  const display = `${options?.prefix ?? ""}${value.toFixed(decimals)}${options?.suffix ?? ""}`;

  return { ref, display, value, isInView };
}
