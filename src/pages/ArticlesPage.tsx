import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { GlowOrb, FloatingParticles } from "@/components/LightEffects";
import { BLOG_ARTICLES } from "@/lib/blogArticles";

const categories = [
  "Все",
  "Поисковая оптимизация (SEO) для компаний по водоочистке",
  "Поисковая оптимизация (SEO) для производителей сельскохозяйственной техники и запчастей",
  "Поисковая оптимизация (SEO) для компаний по доставке грузов из Китая",
  "SEO для сертификационных центров",
  "Контекстная реклама для компаний по ландшафтному дизайну",
];

const CATEGORY_MAP: Record<string, string> = {
  "Поисковая оптимизация (SEO) для компаний по водоочистке": "Водоочистка",
  "Поисковая оптимизация (SEO) для производителей сельскохозяйственной техники и запчастей": "Сельхозтехника",
  "Поисковая оптимизация (SEO) для компаний по доставке грузов из Китая": "Доставка из Китая",
  "SEO для сертификационных центров": "Сертификационные центры",
  "Контекстная реклама для компаний по ландшафтному дизайну": "Ландшафтный дизайн",
};

export default function ArticlesPage() {
  const [searchParams] = useSearchParams();
  const initial = searchParams.get("category") ?? "";
  const [active, setActive] = useState<string>(
    categories.includes(initial) ? initial : "Все"
  );

  useEffect(() => {
    document.title = "Статьи и блог — Re:activno";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute(
        "content",
        "Блог агентства Re:activno: SEO для компаний по водоочистке — стратегия, экономика, структура сайта, кейсы и путь клиента."
      );
    }
    window.scrollTo({ top: 0 });
  }, []);

  const filtered = useMemo(
    () =>
      BLOG_ARTICLES.filter(
        (a) => active === "Все" || a.category === CATEGORY_MAP[active]
      ),
    [active]
  );

  return (
    <div className="page-wrapper">
      <SiteHeader variant="subpage" />

      {/* Hero */}
      <section className="relative overflow-hidden pt-40 pb-16 md:pt-48 md:pb-20 site-hero">
        <GlowOrb position="top-left" />
        <FloatingParticles />
        <div className="relative z-10 mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex items-center gap-4 mb-8"
          >
            <span className="mono-text text-primary text-sm font-semibold">/01</span>
            <div className="h-px w-12 bg-primary/40" />
            <span className="text-sm text-muted-foreground uppercase tracking-widest">
              Блог агентства
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.05 }}
            className="w-full text-4xl md:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.05] text-foreground"
          >
            Практические материалы для <span className="gradient-text">роста бизнеса</span>
          </motion.h1>

          {/* Category filter */}
          <div className="mt-12 -mx-6 px-6 overflow-x-auto no-scrollbar">
            <div className="flex gap-2 min-w-max md:min-w-0 md:flex-wrap">
              {categories.map((c) => {
                const isActive = active === c;
                return (
                  <button
                    key={c}
                    onClick={() => setActive(c)}
                    className={`whitespace-nowrap shrink-0 px-5 py-2.5 rounded-full text-sm font-medium border transition-all duration-300 ${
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
        </div>
      </section>


      {/* Grid */}
      <section className="relative pb-32">
        <div className="mx-auto px-6">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((a, i) => {
              const cardImg = a.cover || a.cardImage;
              return (
              <motion.div
                key={a.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.06 }}
                className="group flex flex-col rounded-2xl overflow-hidden border border-border bg-card/40 backdrop-blur-sm hover:border-primary/50 hover:-translate-y-1 transition-all duration-500"
              >
                {cardImg && (
                  <Link to={`/blog/${a.slug}`} className="relative aspect-[16/10] overflow-hidden block">
                    <img
                      src={cardImg}
                      alt={a.cardImageAlt || a.title}
                      loading="lazy"
                      width={1280}
                      height={800}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-[900ms] group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
                    <span className="absolute top-4 left-4 px-3 py-1.5 rounded-full text-xs font-medium bg-background/70 backdrop-blur-md text-foreground border border-border">
                      {a.category}
                    </span>
                  </Link>
                )}
                <div className="p-7 flex flex-col flex-1">
                  {!cardImg && (
                    <span className="self-start mb-4 px-3 py-1.5 rounded-full text-xs font-medium bg-background/70 backdrop-blur-md text-foreground border border-border">
                      {a.category}
                    </span>
                  )}

                  <Link to={`/blog/${a.slug}`}>
                    <h3 className="text-xl md:text-2xl font-semibold leading-snug text-foreground mb-4 group-hover:text-primary transition-colors duration-300">
                      {a.title}
                    </h3>
                  </Link>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6 flex-1">
                    {a.excerpt}
                  </p>
                  <Link
                    to={`/blog/${a.slug}`}
                    className="mt-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-primary text-primary-foreground font-medium text-sm hover:bg-primary/90 hover:gap-3 transition-all duration-300"
                  >
                    Читать статью
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M5 12H19M19 12L12 5M19 12L12 19"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Link>
                </div>
              </motion.div>
              );
            })}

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
              "Экспертные статьи агентства Re:activno о SEO для компаний по водоочистке.",
            blogPost: BLOG_ARTICLES.map((a) => ({
              "@type": "BlogPosting",
              headline: a.title,
              description: a.excerpt,
              image: a.cover,
              url: `/blog/${a.slug}`,
            })),
          }),
        }}
      />
    </div>
  );
}
