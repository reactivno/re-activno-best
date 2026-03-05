import { Link } from "react-router-dom";
import { AnimatedSection, StaggerChildren, StaggerItem } from "@/components/AnimatedSection";
import { GlowOrb } from "@/components/LightEffects";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const problems = [
  "Баланс расходуется, а заявок нет",
  "Звонят нецелевые клиенты",
  "Не понятно, куда идут заявки и откуда",
  "Очень дорогие лиды",
  "Очень мало лидов",
  "Не ясно как управлять рекламой и как ее улучшить",
  "Только хотите начать привлекать клиентов",
  "Пробовали сами, но ничего не поняли",
];

const stages = [
  { title: "Аудит", desc: "Изучение ниши, конкурентов, целевой аудитории. Выстраиваем стратегию.", items: ["Анализ продукта", "Анализ рынка и конкурентов", "Проработка структуры кампании"] },
  { title: "Семантика", desc: "Сбор и кластеризация ключевых слов, проработка минус-фраз.", items: ["Сбор ключевых слов", "Фильтрация и кластеризация", "Согласование с заказчиком"] },
  { title: "Настройка", desc: "Написание объявлений, настройка параметров, UTM-метки.", items: ["Тексты объявлений", "Заголовки и быстрые ссылки", "Настройка гео и дополнений"] },
  { title: "Запуск и оптимизация", desc: "Работа с модерацией, аналитика, оптимизация расходов.", items: ["Интеграция аналитики", "Отключение неэффективных объявлений", "Работа с поисковыми запросами"] },
  { title: "Отчёты", desc: "Детальная статистика, рекомендации, корректировки стратегии.", items: ["Выгрузка статистики", "Анализ результатов", "Рекомендации по работе"] },
];

const cases = [
  { name: "Ремонт от Валерия Корнеева", region: "Пенза", leads: "59 заявок/мес", budget: "49 288 ₽", cpl: "918 ₽", avgCheck: "200 000 ₽" },
  { name: "Helix — медицинские анализы", region: "Саратов", leads: "6 заявок/мес", budget: "1 587 ₽", cpl: "264,5 ₽", avgCheck: "4 900 ₽" },
  { name: "Фалькон — автосвет", region: "Пенза", leads: "70 заявок/мес", budget: "19 875 ₽", cpl: "283,90 ₽", avgCheck: "30 000 ₽" },
  { name: "Grand Thai SPA", region: "Пенза", leads: "60 заявок/мес (28 клиентов)", budget: "9 684 ₽", cpl: "161 ₽", avgCheck: "3 890 ₽" },
  { name: "МФ Ренессанс — мебель", region: "Пенза, Москва, МО", leads: "12 заявок/мес", budget: "90 000 ₽", cpl: "9 167 ₽", avgCheck: "200 000 ₽" },
  { name: "Главбух 58", region: "Пенза", leads: "10 заявок/мес", budget: "20 000 ₽", cpl: "2 000 ₽", avgCheck: "5 000 ₽" },
];

const ContextPage = () => {
  return (
    <div className="page-wrapper">
      <SiteHeader variant="subpage" onCtaClick={() => window.dispatchEvent(new CustomEvent("open-modal-form", { detail: { buttonLabel: "Обсудить проект" } }))} />

      <main className="pt-32">
        {/* Hero */}
        <section className="px-6 md:px-16 lg:px-24 xl:px-32 py-20 md:py-28 relative overflow-hidden">
          <GlowOrb color="190 90% 50%" size={800} position="center-right" />
          <div className="relative z-10 max-w-7xl mx-auto">
            <AnimatedSection>
              <span className="mono-text text-primary text-base tracking-widest uppercase mb-6 block">Контекстная реклама</span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black leading-tight mb-8">
                Настройка и ведение рекламы <span className="gradient-text">Яндекс.Директ</span> от сертифицированного агентства
              </h1>
              <ul className="space-y-3 text-lg md:text-xl text-muted-foreground mb-10">
                <li className="flex items-start gap-3"><span className="text-primary shrink-0">✓</span>Первые клиенты в течение 5 дней</li>
                <li className="flex items-start gap-3"><span className="text-primary shrink-0">✓</span>Опыт более чем в 150+ нишах</li>
                <li className="flex items-start gap-3"><span className="text-primary shrink-0">✓</span>Работаем на ваши KPI: стоимость лида и покупки</li>
              </ul>
            </AnimatedSection>
          </div>
        </section>

        {/* Problems */}
        <section className="px-6 md:px-16 lg:px-24 xl:px-32 py-20 section-divider">
          <div className="max-w-7xl mx-auto">
            <AnimatedSection>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-10">Знакомые <span className="gradient-text">проблемы?</span></h2>
            </AnimatedSection>
            <StaggerChildren className="grid md:grid-cols-2 gap-4">
              {problems.map((p, i) => (
                <StaggerItem key={i}>
                  <div className="glass-card p-5 md:p-6 flex items-start gap-3">
                    <span className="mono-text text-primary/60 shrink-0">{i + 1}.</span>
                    <p className="text-foreground text-base md:text-lg">{p}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerChildren>
          </div>
        </section>

        {/* Stages */}
        <section className="px-6 md:px-16 lg:px-24 xl:px-32 py-20 section-divider">
          <div className="max-w-7xl mx-auto">
            <AnimatedSection>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-14">Что входит в <span className="gradient-text">настройку и ведение</span></h2>
            </AnimatedSection>
            <StaggerChildren className="space-y-6">
              {stages.map((s, i) => (
                <StaggerItem key={i}>
                  <div className="glass-card p-6 md:p-8">
                    <div className="flex items-start gap-6">
                      <span className="w-10 h-10 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center mono-text text-primary font-bold shrink-0">{i + 1}</span>
                      <div>
                        <h3 className="text-foreground font-semibold text-xl mb-2">{s.title}</h3>
                        <p className="text-muted-foreground text-base md:text-lg mb-3">{s.desc}</p>
                        <ul className="flex flex-wrap gap-2">
                          {s.items.map((item, j) => (
                            <li key={j} className="text-xs text-muted-foreground bg-muted/50 px-3 py-1.5 rounded-full">{item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerChildren>
          </div>
        </section>

        {/* Pricing */}
        <section className="px-6 md:px-16 lg:px-24 xl:px-32 py-20 section-divider">
          <div className="max-w-7xl mx-auto">
            <AnimatedSection>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">Стоимость</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="glass-card p-8">
                  <h3 className="text-foreground font-bold text-xl mb-2">Настройка Яндекс Директ</h3>
                  <p className="text-primary font-bold text-3xl mb-2">от 0 ₽</p>
                  <p className="text-muted-foreground text-sm">При заключении договора на сопровождение</p>
                </div>
                <div className="glass-card p-8">
                  <h3 className="text-foreground font-bold text-xl mb-2">Сопровождение</h3>
                  <p className="text-primary font-bold text-3xl mb-2">от 30 000 ₽/мес</p>
                  <p className="text-muted-foreground text-sm">Мин. рекламный бюджет от 50 000 ₽</p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* Cases */}
        <section className="px-6 md:px-16 lg:px-24 xl:px-32 py-20 section-divider">
          <div className="max-w-7xl mx-auto">
            <AnimatedSection>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-14">Кейсы и <span className="gradient-text">результаты</span></h2>
            </AnimatedSection>
            <StaggerChildren className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cases.map((c, i) => (
                <StaggerItem key={i}>
                  <div className="glass-card p-6 md:p-8 h-full">
                    <h3 className="text-foreground font-bold text-lg mb-1">{c.name}</h3>
                    <p className="text-muted-foreground text-xs mb-4">Регион: {c.region}</p>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between"><span className="text-muted-foreground">Заявки</span><span className="text-foreground font-medium">{c.leads}</span></div>
                      <div className="flex justify-between"><span className="text-muted-foreground">Бюджет</span><span className="text-foreground font-medium">{c.budget}</span></div>
                      <div className="flex justify-between"><span className="text-muted-foreground">Цена лида</span><span className="text-primary font-bold">{c.cpl}</span></div>
                      <div className="flex justify-between"><span className="text-muted-foreground">Ср. чек</span><span className="text-foreground font-medium">{c.avgCheck}</span></div>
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
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">Готовы к <span className="gradient-text">результату?</span></h2>
              <p className="text-muted-foreground text-lg md:text-xl mb-10">Оставьте заявку — мы проведём аудит вашей текущей рекламы бесплатно</p>
              <Link to="/#cta" className="inline-flex px-10 py-5 bg-primary text-primary-foreground font-semibold text-xl rounded-full transition-all duration-300 hover:scale-[1.03]">
                Получить аудит →
              </Link>
            </AnimatedSection>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
};

export default ContextPage;
