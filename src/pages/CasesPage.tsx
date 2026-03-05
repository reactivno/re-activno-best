import { Link } from "react-router-dom";
import { AnimatedSection, StaggerChildren, StaggerItem } from "@/components/AnimatedSection";
import { GlowOrb } from "@/components/LightEffects";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const projects = [
  { name: "Светоцентр", desc: "Сайт интернет-магазина для сети «Светоцентр»", type: "Интернет-магазин", image: "/images/cases/lumfer.webp" },
  { name: "Ренессанс", desc: "Корпоративный сайт для мебельной фабрики «Ренессанс»", type: "Корпоративный сайт", image: "/images/cases/renessans.webp" },
  { name: "Оли Руссия", desc: "Корпоративный сайт для сервисной компании Оли Руссия", type: "Корпоративный сайт", image: "/images/cases/dmt.webp" },
  { name: "Сила Качества", desc: "Разработка сайта-каталога для бренда «Сила Качества»", type: "Сайт-каталог", image: "/images/cases/polevoy.webp" },
  { name: "MV-OPTICA", desc: "Интернет-магазин оптики MV-OPTICA", type: "Интернет-магазин", image: "/images/cases/avrora.webp" },
  { name: "Артмари", desc: "Сайт стоматологической клиники «Артмари»", type: "Корпоративный сайт", image: "/images/cases/artmari.webp" },
];

const CasesPage = () => {
  return (
    <div className="page-wrapper">
      <SiteHeader variant="subpage" onCtaClick={() => window.dispatchEvent(new CustomEvent("open-modal-form", { detail: { buttonLabel: "Обсудить проект" } }))} />

      <main className="pt-32">
        <section className="px-6 md:px-16 lg:px-24 xl:px-32 py-20 md:py-28 relative overflow-hidden">
          <GlowOrb color="45 95% 58%" size={800} position="center-right" />
          <div className="relative z-10 max-w-7xl mx-auto">
            <AnimatedSection>
              <span className="mono-text text-primary text-base tracking-widest uppercase mb-6 block">Проекты</span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black leading-tight mb-8">
                Наши <span className="gradient-text">проекты</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-3xl leading-relaxed">
                Разработка, продвижение и комплексный digital-маркетинг для компаний разных отраслей.
              </p>
            </AnimatedSection>
          </div>
        </section>

        <section className="px-6 md:px-16 lg:px-24 xl:px-32 py-20 section-divider">
          <div className="max-w-7xl mx-auto">
            <StaggerChildren className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((p, i) => (
                <StaggerItem key={i}>
                  <div className="glass-card overflow-hidden group transition-all duration-300 hover:-translate-y-1 hover:border-primary/30">
                    <div className="aspect-video overflow-hidden bg-muted">
                      <img
                        src={p.image}
                        alt={p.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-6">
                      <span className="text-xs text-primary font-medium uppercase tracking-wider">{p.type}</span>
                      <h3 className="text-foreground font-bold text-xl mt-2 mb-2">{p.name}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{p.desc}</p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerChildren>
          </div>
        </section>

        <section className="px-6 md:px-16 lg:px-24 xl:px-32 py-20 section-divider">
          <div className="max-w-3xl mx-auto text-center">
            <AnimatedSection>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">Хотите <span className="gradient-text">такой же результат?</span></h2>
              <Link to="/#cta" className="inline-flex px-10 py-5 bg-primary text-primary-foreground font-semibold text-xl rounded-full transition-all duration-300 hover:scale-[1.03]">
                Обсудить проект →
              </Link>
            </AnimatedSection>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
};

export default CasesPage;
