import { useEffect, useState } from "react";
import { useIsMobile } from "./use-mobile";

export function useMouseParallax(amplitude: number = 20) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const isMobile = useIsMobile();

  useEffect(() => {
    if (isMobile) return;

    const handleMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * amplitude;
      const y = (e.clientY / window.innerHeight - 0.5) * amplitude;
      setPosition({ x, y });
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [amplitude, isMobile]);

  return isMobile ? { x: 0, y: 0 } : position;
}
