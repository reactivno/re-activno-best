import { Link } from "react-router-dom";
import { AnimatedSection, StaggerChildren, StaggerItem } from "@/components/AnimatedSection";
import { GlowOrb } from "@/components/LightEffects";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const services = [
  { title: "Корпоративные сайты", desc: "Представительство компании в интернете с фокусом на конверсию и SEO-готовность." },
  { title: "Интернет-магазины", desc: "E-commerce решения с каталогом, корзиной и интеграцией с CRM и аналитикой." },
  { title: "Сайты-каталоги", desc: "Структурированные каталоги продукции с фильтрами и SEO-оптимизацией." },
  { title: "Landing pages", desc: "Посадочные страницы под конкретные рекламные кампании с максимальной конверсией." },
  { title: "Доработка и редизайн", desc: "Модернизация существующего сайта: скорость, UX, мобильная версия, SEO." },
  { title: "Интеграции", desc: "Подключение CRM, аналитики, коллтрекинга, платёжных систем и 1С." },
];

const approach = [
  { step: "Анализ", desc: "Изучаем бизнес, конкурентов, целевую аудиторию и текущий сайт" },
  { step: "Прототип", desc: "Проектируем структуру и UX с фокусом на конверсию" },
  { step: "Дизайн", desc: "Создаём уникальный дизайн, согласованный с бренд-стратегией" },
  { step: "Разработка", desc: "Верстаем и программируем с учётом SEO, скорости и безопасности" },
  { step: "Тестирование", desc: "Проверяем на всех устройствах, нагрузочное тестирование" },
  { step: "Запуск и поддержка", desc: "Деплой, аналитика, мониторинг, оперативная поддержка" },
];

const DevelopmentPage = () => {
  return (
    <div className="page-wrapper">
      <SiteHeader variant="subpage" onCtaClick={() => window.dispatchEvent(new CustomEvent("open-modal-form", { detail: { buttonLabel: "Обсудить проект" } }))} />

      <main className="pt-32">
        <section className="px-6 md:px-16 lg:px-24 xl:px-32 py-20 md:py-28 relative overflow-hidden">
          <GlowOrb color="270 80% 60%" size={800} position="center-right" />
          <div className="relative z-10 max-w-7xl mx-auto">
            <AnimatedSection>
              <span className="mono-text text-primary text-base tracking-widest uppercase mb-6 block">Разработка</span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black leading-tight mb-8">
                Разработка сайтов <span className="gradient-text">под трафик и конверсию</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-3xl leading-relaxed">
                Создаём сайты, которые решают бизнес-задачи: приводят клиентов, конвертируют трафик и готовы к масштабированию.
              </p>
            </AnimatedSection>
          </div>
        </section>

        {/* Services */}
        <section className="px-6 md:px-16 lg:px-24 xl:px-32 py-20 section-divider">
          <div className="max-w-7xl mx-auto">
            <AnimatedSection>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-14">Что разрабатываем</h2>
            </AnimatedSection>
            <StaggerChildren className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((s, i) => (
                <StaggerItem key={i}>
                  <div className="glass-card p-6 md:p-8 h-full transition-all duration-300 hover:-translate-y-1 hover:border-primary/30">
                    <h3 className="text-foreground font-semibold text-xl mb-3">{s.title}</h3>
                    <p className="text-muted-foreground text-base leading-relaxed">{s.desc}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerChildren>
          </div>
        </section>

        {/* Approach */}
        <section className="px-6 md:px-16 lg:px-24 xl:px-32 py-20 section-divider">
          <div className="max-w-7xl mx-auto">
            <AnimatedSection>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-14">Процесс <span className="gradient-text">разработки</span></h2>
            </AnimatedSection>
            <StaggerChildren className="space-y-6">
              {approach.map((a, i) => (
                <StaggerItem key={i}>
                  <div className="glass-card p-6 md:p-8 flex items-start gap-6">
                    <span className="w-10 h-10 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center mono-text text-primary font-bold shrink-0">{i + 1}</span>
                    <div>
                      <h3 className="text-foreground font-semibold text-xl mb-1">{a.step}</h3>
                      <p className="text-muted-foreground text-base md:text-lg">{a.desc}</p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerChildren>
          </div>
        </section>

        {/* CTA */}
        <section className="px-6 md:px-16 lg:px-24 xl:px-32 py-20 section-divider">
          <div className="max-w-3xl mx-auto text-center">
            <AnimatedSection>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">Нужен сайт, который <span className="gradient-text">приносит клиентов?</span></h2>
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

export default DevelopmentPage;
