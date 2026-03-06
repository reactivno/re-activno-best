import { useState, useRef, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

interface AnimatedProjectCardProps {
  name: string;
  industry: string;
  task: string;
  result: string;
  screenshots: string[];
  url?: string;
  index: number;
}

export function AnimatedProjectCard({
  name,
  industry,
  task,
  result,
  screenshots,
  url,
  index,
}: AnimatedProjectCardProps) {
  const [hovered, setHovered] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Auto-cycle screenshots
  useEffect(() => {
    if (screenshots.length <= 1) return;

    const speed = hovered ? 1800 : 3200;
    intervalRef.current = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % screenshots.length);
    }, speed);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [hovered, screenshots.length]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="anim-project-card"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Browser mockup frame */}
        <div className="anim-browser-frame">
          <div className="anim-browser-bar">
            <div className="anim-browser-dots">
              <span /><span /><span />
            </div>
            <div className="anim-browser-url">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" /><path d="M2 12h20" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
              <span>{url || name.toLowerCase() + ".ru"}</span>
            </div>
          </div>

          {/* Screenshot viewport with scroll animation */}
          <div className="anim-viewport">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeSlide}
                src={screenshots[activeSlide]}
                alt={`${name} — страница ${activeSlide + 1}`}
                className="anim-screenshot"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                loading="lazy"
              />
            </AnimatePresence>

            {/* Slide indicators */}
            {screenshots.length > 1 && (
              <div className="anim-indicators">
                {screenshots.map((_, i) => (
                  <motion.button
                    key={i}
                    className={`anim-indicator ${i === activeSlide ? "active" : ""}`}
                    onClick={() => setActiveSlide(i)}
                    whileHover={{ scale: 1.3 }}
                  />
                ))}
              </div>
            )}

            {/* Hover overlay */}
            <motion.div
              className="anim-overlay"
              animate={{ opacity: hovered ? 1 : 0 }}
              transition={{ duration: 0.35 }}
            >
              <div className="anim-overlay-content">
                <span className="anim-tag">{industry}</span>
                <p className="anim-task">{task}</p>
                <p className="anim-result">{result}</p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Card footer */}
        <div className="anim-card-footer">
          <div>
            <h3 className="anim-card-name">{name}</h3>
            <span className="anim-card-industry">{industry}</span>
          </div>
          <motion.div
            className="anim-card-arrow"
            animate={{ x: hovered ? 4 : 0, opacity: hovered ? 1 : 0.4 }}
            transition={{ duration: 0.3 }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 17l9.2-9.2M17 17V7H7" />
            </svg>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}
