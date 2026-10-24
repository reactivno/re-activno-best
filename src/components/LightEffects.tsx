import { motion } from "framer-motion";
import { useMemo } from "react";

/* ─── Animated gradient orb (pure CSS) ─── */
export function GlowOrb({
  color = "165 80% 48%",
  size = 600,
  position = "center",
  delay = 0,
}: {
  color?: string;
  size?: number;
  position?: string;
  delay?: number;
}) {
  const posStyle = useMemo(() => {
    switch (position) {
      case "top-right": return { top: "-20%", right: "-10%" };
      case "top-left": return { top: "-20%", left: "-10%" };
      case "bottom-right": return { bottom: "-20%", right: "-10%" };
      case "bottom-left": return { bottom: "-20%", left: "-10%" };
      case "center-right": return { top: "20%", right: "-5%" };
      case "center-left": return { top: "20%", left: "-5%" };
      default: return { top: "50%", left: "50%", transform: "translate(-50%, -50%)" };
    }
  }, [position]);

  return (
    <motion.div
      className="site-glow absolute rounded-full pointer-events-none z-0"
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle, hsl(${color} / 0.06) 0%, hsl(${color} / 0.02) 40%, transparent 70%)`,
        filter: "blur(80px)",
        ...posStyle,
      }}
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1.5, delay, ease: "easeOut" }}
      animate={{
        scale: [1, 1.05, 1],
        opacity: [0.7, 1, 0.7],
      }}
      // @ts-ignore - framer-motion transition for animate
    />
  );
}

/* ─── Floating CSS particles ─── */
export function FloatingParticles({
  count = 20,
  color = "165 80% 48%",
}: {
  count?: number;
  color?: string;
}) {
  const particles = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: 2 + Math.random() * 3,
      duration: 4 + Math.random() * 6,
      delay: Math.random() * 5,
    }));
  }, [count]);

  return (
    <div className="site-particles absolute inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            background: `hsl(${color} / 0.25)`,
            boxShadow: `0 0 ${p.size * 3}px hsl(${color} / 0.12)`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

/* ─── Animated line divider ─── */
export function AnimatedDivider() {
  return (
    <motion.div
      className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.2, ease: "easeOut" }}
    />
  );
}

/* ─── Gradient text shimmer ─── */
export function ShimmerText({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={`inline-block bg-clip-text text-transparent bg-[length:200%_100%] animate-[shimmer_3s_ease-in-out_infinite] ${className}`}
      style={{
        backgroundImage: "linear-gradient(90deg, hsl(28 100% 50%), hsl(35 100% 60%), hsl(28 100% 50%))",
      }}
    >
      {children}
    </span>
  );
}
