import React, { useEffect, useMemo, useRef } from "react";

interface ProjectCardProps {
  name: string;
  industry: string;
  task: string;
  result: string;
  url?: string;
  screenshots: string[];
  tags?: string[];
  metrics?: { label: string; value: string; text: string }[];
  tickerItems?: string[];
  highlightTicker?: string;
  accentColor?: string;
  index: number;
}

const layerBase = {
  top: { z: 90, r: 8 },
  left: { z: 65, r: -11 },
  bottom: { z: 55, r: 6 },
  main: { z: 40, r: 0 },
  ring1: { z: 0, r: 0 },
  ring2: { z: 0, r: 0 },
  burst: { z: 18, r: 0 },
} as const;

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export function AnimatedProjectCard({
  name,
  industry,
  task,
  result,
  url,
  screenshots,
  tags,
  metrics,
  tickerItems,
  highlightTicker,
  accentColor = "#d9ff57",
  index,
}: ProjectCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const sceneRef = useRef<HTMLDivElement | null>(null);

  const layerRefs = useMemo(
    () => ({
      top: React.createRef<HTMLDivElement>(),
      left: React.createRef<HTMLDivElement>(),
      bottom: React.createRef<HTMLDivElement>(),
      main: React.createRef<HTMLDivElement>(),
      ring1: React.createRef<HTMLDivElement>(),
      ring2: React.createRef<HTMLDivElement>(),
      burst: React.createRef<HTMLDivElement>(),
    }),
    []
  );

  const defaultTicker = tickerItems || [name, industry, task.split(".")[0]];
  const defaultMetrics = metrics || [
    { label: "Направление", value: industry.split(" ")[0], text: task },
    { label: "Задача", value: "→", text: task },
    { label: "Результат", value: "✓", text: result },
  ];
  const defaultTags = tags || [industry];

  const mainImg = screenshots[0];
  const topImg = screenshots[1] || screenshots[0];
  const leftImg = screenshots[2] || screenshots[0];
  const bottomImg = screenshots[3] || screenshots[1] || screenshots[0];

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) card.classList.add("is-visible");
        });
      },
      { threshold: 0.18 }
    );
    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    const layers = [
      { key: "ring1", ref: layerRefs.ring1, depth: 6 },
      { key: "ring2", ref: layerRefs.ring2, depth: 9 },
      { key: "burst", ref: layerRefs.burst, depth: 18 },
      { key: "top", ref: layerRefs.top, depth: 14 },
      { key: "left", ref: layerRefs.left, depth: 20 },
      { key: "main", ref: layerRefs.main, depth: 10 },
      { key: "bottom", ref: layerRefs.bottom, depth: 26 },
    ] as const;

    let raf: number | null = null;
    let autoRaf: number | null = null;
    let currentX = 0, currentY = 0, targetX = 0, targetY = 0, autoAngle = 0;

    const animate = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      scene.style.transform = `rotateX(${currentY * 0.55}deg) rotateY(${currentX * 0.65}deg)`;

      layers.forEach(({ key, ref, depth }) => {
        const el = ref.current;
        if (!el) return;
        const base = layerBase[key as keyof typeof layerBase];
        const moveX = currentX * depth;
        const moveY = currentY * depth;
        const rotZ = base.r + currentX * 0.18;

        if (key === "ring1" || key === "ring2") {
          el.style.transform = `translate3d(${moveX * 0.35}px, ${moveY * 0.35}px, ${base.z}px) rotateZ(${rotZ}deg)`;
          return;
        }
        if (key === "burst") {
          el.style.transform = `translate3d(${moveX * 0.8}px, ${moveY * 0.8}px, ${base.z}px) rotateZ(${rotZ * 1.4}deg)`;
          return;
        }
        if (key === "main") {
          el.style.transform = `translate3d(${moveX * 0.45}px, ${moveY * 0.45}px, ${base.z}px) rotateX(${currentY * -0.8}deg) rotateY(${currentX * 0.8}deg)`;
          return;
        }
        el.style.transform = `translate3d(${moveX}px, ${moveY}px, ${base.z}px) rotateZ(${rotZ}deg)`;
      });
      raf = window.requestAnimationFrame(animate);
    };

    const start = () => { if (!raf) raf = window.requestAnimationFrame(animate); };
    const stop = () => { if (raf) window.cancelAnimationFrame(raf); raf = null; };

    const handleMouseMove = (event: MouseEvent) => {
      const rect = scene.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      targetX = clamp((px - 0.5) * 20, -10, 10);
      targetY = clamp((0.5 - py) * 18, -9, 9);
      start();
    };

    const handleMouseLeave = () => {
      targetX = 0; targetY = 0; start();
      window.setTimeout(() => {
        if (Math.abs(currentX) < 0.08 && Math.abs(currentY) < 0.08) stop();
      }, 900);
    };

    const runAutoMotion = () => {
      if (!document.hidden && Math.abs(targetX) < 0.12 && Math.abs(targetY) < 0.12) {
        autoAngle += 0.012;
        targetX = Math.sin(autoAngle) * 3.2;
        targetY = Math.cos(autoAngle * 1.2) * 2.4;
        start();
      }
      autoRaf = window.requestAnimationFrame(runAutoMotion);
    };

    scene.addEventListener("mousemove", handleMouseMove);
    scene.addEventListener("mouseenter", start);
    scene.addEventListener("mouseleave", handleMouseLeave);
    autoRaf = window.requestAnimationFrame(runAutoMotion);

    return () => {
      scene.removeEventListener("mousemove", handleMouseMove);
      scene.removeEventListener("mouseenter", start);
      scene.removeEventListener("mouseleave", handleMouseLeave);
      if (raf) window.cancelAnimationFrame(raf);
      if (autoRaf) window.cancelAnimationFrame(autoRaf);
    };
  }, [layerRefs]);

  return (
    <article
      ref={cardRef}
      className="gaoksa-card"
      aria-label={`Карточка кейса ${name}`}
    >
      <div className="gaoksa-card-bg-overlay" />
      <div className="gaoksa-card-aura" />
      <div className="gaoksa-card-grid" />
      <div className="gaoksa-card-dots" />
      <div className="gaoksa-card-drift" />

      <div className="gaoksa-card-content">
        <div className="gaoksa-info">
          <div>
            <div className="gaoksa-info-top">
              <div className="gaoksa-badge">
                <span className="gaoksa-pulse-dot" style={{ backgroundColor: accentColor, boxShadow: `0 0 18px ${accentColor}` }} />
                кейс / {industry.toLowerCase()}
              </div>
              {url && (
                <a href={`https://${url}`} target="_blank" rel="noreferrer" className="gaoksa-site-link">
                  Смотреть сайт ↗
                </a>
              )}
            </div>

            <div className="gaoksa-reveal">
              <h2 className="gaoksa-title">{name}</h2>
              <p className="gaoksa-description">{task}</p>
            </div>
          </div>

          <div className="gaoksa-reveal gaoksa-delay-1">
            <div className="gaoksa-tags">
              {defaultTags.map((tag) => (
                <div key={tag} className="gaoksa-tag">{tag}</div>
              ))}
            </div>
          </div>

          <div className="gaoksa-reveal gaoksa-delay-2 gaoksa-metrics-grid">
            {defaultMetrics.map((item) => (
              <div key={item.label} className="gaoksa-metric">
                <div className="gaoksa-metric-glow" />
                <div className="gaoksa-metric-label">{item.label}</div>
                <div className="gaoksa-metric-value">{item.value}</div>
                <div className="gaoksa-metric-text">{item.text}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="gaoksa-scene-wrapper">
          <div ref={sceneRef} className="gaoksa-reveal gaoksa-delay-3 gaoksa-scene" style={{ transformStyle: "preserve-3d", perspective: "1600px" }}>
            <div ref={layerRefs.ring1} className="gaoksa-ring gaoksa-ring-1" />
            <div ref={layerRefs.ring2} className="gaoksa-ring gaoksa-ring-2" />

            <div className="gaoksa-blob gaoksa-blob-1" />
            <div className="gaoksa-blob gaoksa-blob-2" />

            <div ref={layerRefs.burst} className="gaoksa-burst" />

            <div className="gaoksa-reveal gaoksa-delay-4 gaoksa-scene-chips">
              <div className="gaoksa-chip">
                Сайт: <strong style={{ color: accentColor }}>{url || name.toLowerCase() + ".ru"}</strong>
              </div>
              <div className="gaoksa-chip">{industry}</div>
            </div>

            <div ref={layerRefs.top} className="gaoksa-top-card gaoksa-sat-card" style={{ transformStyle: "preserve-3d", transform: "translate3d(0,0,90px) rotateZ(8deg)" }}>
              <img src={topImg} alt={`${name} - превью`} className="gaoksa-sat-img" />
              <div className="gaoksa-sat-overlay" />
            </div>

            <div ref={layerRefs.left} className="gaoksa-left-card gaoksa-sat-card-left" style={{ transformStyle: "preserve-3d", transform: "translate3d(0,0,65px) rotateZ(-11deg)" }}>
              <img src={leftImg} alt={`${name} - страница`} className="gaoksa-sat-img" />
              <div className="gaoksa-sat-overlay" />
            </div>

            <div ref={layerRefs.main} className="gaoksa-main-shot" style={{ transformStyle: "preserve-3d", transform: "translate3d(0,0,40px)" }}>
              <img src={mainImg} alt={`${name} - главный экран`} className="gaoksa-sat-img" />
              <div className="gaoksa-shine-sweep" />
              <div className="gaoksa-main-gradient" />
              <div className="gaoksa-main-info">
                <div>
                  <strong className="gaoksa-main-title">{name}</strong>
                  <span className="gaoksa-main-sub">{result}</span>
                </div>
                <div className="gaoksa-year-badge">2025</div>
              </div>
            </div>

            <div ref={layerRefs.bottom} className="gaoksa-bottom-card gaoksa-sat-card-bottom" style={{ transformStyle: "preserve-3d", transform: "translate3d(0,0,55px) rotateZ(6deg)" }}>
              <img src={bottomImg} alt={`${name} - доп`} className="gaoksa-sat-img" />
              <div className="gaoksa-sat-overlay" />
            </div>
          </div>
        </div>
      </div>

      <div className="gaoksa-ticker">
        <div className="gaoksa-ticker-track">
          {[...defaultTicker, ...defaultTicker].map((item, i) => (
            <div key={`${item}-${i}`} className="gaoksa-ticker-item">
              {item === highlightTicker ? <strong style={{ color: "#77d3ff" }}>{item}</strong> : item}
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}

export default AnimatedProjectCard;
