import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { GlowOrb, FloatingParticles } from "@/components/LightEffects";

type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readingTime: string;
  cover: string;
  featured?: boolean;
  author?: string;
};

// Placeholder articles — заменяйте по мере публикации новых материалов
const articles: Article[] = [
  {
    slug: "seo-2026-strategy",
    title: "SEO-2026: как расти, когда AI-поиск съедает клики",
    excerpt:
      "Разбираем, что изменилось в выдаче Яндекса и Google после появления AI-ответов, и какие тактики продвижения продолжают приводить лиды.",
    category: "SEO",
    date: "07 июля 2026",
    readingTime: "8 мин",
    cover:
      "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?auto=format&fit=crop&w=1600&q=80",
    featured: true,
    author: "Дарья Дяпина",
  },
  {
    slug: "b2b-content-blog",
    title: "B2B-блог, который приносит заявки: 7 форматов, работающих в 2026",
    excerpt:
      "Кейсы, экспертиза, чек-листы, сравнения. Показываем, какие форматы статей стабильно генерируют лиды в промышленных и услуговых нишах.",
    category: "Контент",
    date: "01 июля 2026",
    readingTime: "6 мин",
    cover:
      "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1600&q=80",
    author: "Редакция Re:activno",
  },
  {
    slug: "yandex-direct-economy",
    title: "Экономика Яндекс.Директа: считаем CPL до запуска",
    excerpt:
      "Формула, по которой мы прогнозируем стоимость заявки для клиента ещё на пресейле — и почему это защищает бюджет от слива.",
    category: "Контекст",
    date: "24 июня 2026",
    readingTime: "5 мин",
    cover:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=80",
    author: "Отдел контекста",
  },
  {
    slug: "site-speed-conversion",
    title: "Скорость сайта и конверсия: что реально влияет на заявки",
    excerpt:
      "Разбираем Core Web Vitals без воды: какие метрики двигают выдачу, а какие — только тешат самолюбие разработчика.",
    category: "Разработка",
    date: "12 июня 2026",
    readingTime: "7 мин",
    cover:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=80",
    author: "Технический отдел",
  },
  {
    slug: "brief-that-works",
    title: "Бриф, после которого агентство даёт вменяемую смету",
    excerpt:
      "Список вопросов, которые снимают 80% рисков проекта. Шаблон можно забрать и использовать у себя.",
    category: "Процессы",
    date: "03 июня 2026",
    readingTime: "4 мин",
    cover:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1600&q=80",
    author: "Дарья Дяпина",
  },
  {
    slug: "landing-vs-multipage",
    title: "Лендинг или многостраничник: как выбрать без религии",
    excerpt:
      "Матрица решений по нише, циклу сделки и источнику трафика. Плюс — когда лендинг убивает SEO, а когда наоборот.",
    category: "Разработка",
    date: "20 мая 2026",
    readingTime: "6 мин",
    cover:
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1600&q=80",
    author: "Редакция Re:activno",
  },
  {
    slug: "seo-for-industrial",
    title: "SEO для промышленности: как вырасти в узкой нише",
    excerpt:
      "Что делать, когда частотность запросов низкая, а конкуренты — федеральные заводы. Разбор на реальных проектах.",
    category: "SEO",
    date: "08 мая 2026",
    readingTime: "9 мин",
    cover:
      "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1600&q=80",
    author: "SEO-отдел",
  },
];

const categories = ["Все", "SEO", "Контекст", "Разработка", "Контент", "Процессы"];

export default function ArticlesPage() {
  const [active, setActive] = useState<string>("Все");

  useEffect(() => {
    document.title = "Статьи и блог — Re:activno";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute(
        "content",
        "Экспертный блог агентства Re:activno: SEO, контекстная реклама, разработка. Практика, кейсы и разборы для маркетологов и владельцев бизнеса."
      );
    }
    window.scrollTo({ top: 0 });
  }, []);

  const featured = articles.find((a) => a.featured);
  const filtered = useMemo(
    () =>
      articles.filter(
        (a) => !a.featured && (active === "Все" || a.category === active)
      ),
    [active]
  );

  return (
    <div className="page-wrapper">
      <SiteHeader variant="subpage" />

      {/* Hero */}
      <section className="relative overflow-hidden pt-40 pb-20 md:pt-48 md:pb-28">
        <GlowOrb className="absolute -top-24 -left-24 w-[520px] h-[520px] opacity-40" />
        <FloatingParticles />
        <div className="relative z-10 mx-auto px-6 max-w-[90rem]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex items-center gap-4 mb-8"
          >
            <span className="mono-text text-primary text-sm font-semibold">
              /01
            </span>
            <div className="h-px w-12 bg-primary/40" />
            <span className="text-sm text-muted-foreground uppercase tracking-widest">
              Блог агентства
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.05 }}
            className="text-4xl md:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.05] text-foreground max-w-5xl"
          >
            Статьи, которые{" "}
            <span className="gradient-text">двигают бизнес</span>, а не
            метрики ради метрик
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="mt-8 text-lg md:text-xl text-muted-foreground max-w-3xl leading-relaxed"
          >
            Разборы кейсов, практика SEO, экономика контекстной рекламы и опыт
            разработки — материалы, которые мы применяем в клиентских проектах
            каждый день.
          </motion.p>

          {/* Category filter */}
          <div className="mt-12 flex flex-wrap gap-2">
            {categories.map((c) => {
              const isActive = active === c;
              return (
                <button
                  key={c}
                  onClick={() => setActive(c)}
                  className={`px-5 py-2.5 rounded-full text-sm font-medium border transition-all duration-300 ${
                    isActive
                      ? "bg-primary text-primary-foreground border-primary shadow-[0_8px_24px_-8px_hsl(28,100%,50%,0.6)]"
                      : "bg-transparent text-muted-foreground border-border hover:text-foreground hover:border-primary/50"
                  }`}
                >
                  {c}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured article */}
      {featured && active === "Все" && (
        <section className="relative pb-16 md:pb-24">
          <div className="mx-auto px-6 max-w-[90rem]">
            <motion.a
              href={`#${featured.slug}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="group relative grid md:grid-cols-2 gap-0 rounded-3xl overflow-hidden border border-border bg-card/40 backdrop-blur-sm hover:border-primary/50 transition-all duration-500"
            >
              <div className="relative aspect-[16/10] md:aspect-auto md:min-h-[480px] overflow-hidden">
                <img
                  src={featured.cover}
                  alt={featured.title}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/10 to-transparent md:bg-gradient-to-r md:from-transparent md:via-transparent md:to-background/60" />
                <div className="absolute top-6 left-6 flex items-center gap-3">
                  <span className="px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-primary text-primary-foreground">
                    Главное
                  </span>
                  <span className="px-3 py-1.5 rounded-full text-xs font-medium bg-background/70 backdrop-blur-md text-foreground border border-border">
                    {featured.category}
                  </span>
                </div>
              </div>
              <div className="p-8 md:p-14 flex flex-col justify-center">
                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-6 uppercase tracking-widest">
                  <span>{featured.date}</span>
                  <span className="w-1 h-1 rounded-full bg-muted-foreground/50" />
                  <span>{featured.readingTime} чтения</span>
                </div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.1] text-foreground mb-6 group-hover:text-primary transition-colors duration-300">
                  {featured.title}
                </h2>
                <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-8">
                  {featured.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    {featured.author}
                  </span>
                  <span className="inline-flex items-center gap-2 text-primary font-medium text-sm group-hover:gap-4 transition-all duration-300">
                    Читать материал
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M5 12H19M19 12L12 5M19 12L12 19"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </div>
              </div>
            </motion.a>
          </div>
        </section>
      )}

      {/* Grid */}
      <section className="relative pb-32">
        <div className="mx-auto px-6 max-w-[90rem]">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((a, i) => (
              <motion.a
                key={a.slug}
                href={`#${a.slug}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.06 }}
                className="group flex flex-col rounded-2xl overflow-hidden border border-border bg-card/40 backdrop-blur-sm hover:border-primary/50 hover:-translate-y-1 transition-all duration-500"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={a.cover}
                    alt={a.title}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-[900ms] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 px-3 py-1.5 rounded-full text-xs font-medium bg-background/70 backdrop-blur-md text-foreground border border-border">
                    {a.category}
                  </span>
                </div>
                <div className="p-7 flex flex-col flex-1">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground mb-4 uppercase tracking-widest">
                    <span>{a.date}</span>
                    <span className="w-1 h-1 rounded-full bg-muted-foreground/50" />
                    <span>{a.readingTime}</span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-semibold leading-snug text-foreground mb-4 group-hover:text-primary transition-colors duration-300">
                    {a.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6 flex-1">
                    {a.excerpt}
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <span className="text-xs text-muted-foreground">
                      {a.author}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-primary text-sm font-medium group-hover:gap-3 transition-all duration-300">
                      Читать
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M5 12H19M19 12L12 5M19 12L12 19"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-muted-foreground py-20">
              В этой рубрике пока нет статей. Скоро появятся.
            </p>
          )}
        </div>
      </section>

      <SiteFooter />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Blog",
            name: "Блог Re:activno",
            description:
              "Экспертные статьи агентства Re:activno о SEO, контекстной рекламе и разработке сайтов.",
            blogPost: articles.map((a) => ({
              "@type": "BlogPosting",
              headline: a.title,
              description: a.excerpt,
              datePublished: a.date,
              author: { "@type": "Person", name: a.author || "Re:activno" },
              image: a.cover,
            })),
          }),
        }}
      />
    </div>
  );
}
