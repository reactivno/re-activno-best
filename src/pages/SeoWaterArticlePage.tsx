import { Link, useNavigate, useParams } from "react-router-dom";
import { useEffect } from "react";
import { ARTICLES, getArticle } from "@/lib/waterArticles";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export default function SeoWaterArticlePage() {
  const { slug = "" } = useParams();
  const navigate = useNavigate();
  const article = getArticle(slug);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (article) document.title = `${article.title} — Re:активно`;
  }, [article]);

  if (!article) {
    return (
      <div className="min-h-screen bg-navy text-offwhite">
        <SiteHeader variant="subpage" />
        <div className="min-h-[60vh] grid place-items-center px-6">
          <div className="text-center">
            <div className="text-[10px] font-mono uppercase tracking-widest text-orange mb-4">// 404</div>
            <h1 className="text-3xl font-bold uppercase mb-6">Статья не найдена</h1>
            <Link to="/seo/water-treatment#Статьи" className="btn-orange inline-flex">← К статьям</Link>
          </div>
        </div>
        <SiteFooter />
      </div>
    );
  }

  const related = ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <div className="min-h-screen bg-navy text-offwhite">
      <SiteHeader variant="subpage" />
      <div className="pt-[72px] bg-navy border-b border-white/5">
        <div className="max-w-[1600px] mx-auto px-6 py-4 flex flex-wrap items-center gap-3 md:gap-5">
          <nav aria-label="breadcrumb" className="text-[11px] font-mono uppercase tracking-widest text-offwhite/50 flex flex-wrap items-center gap-2">
            <Link to="/" className="hover:text-orange transition-colors">Главная</Link>
            <span className="text-offwhite/30">/</span>
            <Link to="/seo" className="hover:text-orange transition-colors">Поисковая оптимизация (SEO)</Link>
            <span className="text-offwhite/30">/</span>
            <Link to="/seo/water-treatment" className="hover:text-orange transition-colors">Поисковая оптимизация (SEO) для компаний по водоочистке</Link>
            <span className="text-offwhite/30">/</span>
            <Link to={`/seo/water-treatment/blog/${article.slug}`} className="text-offwhite/80 hover:text-orange transition-colors">Статья</Link>
          </nav>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-offwhite/70 hover:text-orange transition-colors border-l border-white/10 pl-4"
          >
            <span aria-hidden>←</span> Назад
          </button>
        </div>
      </div>

      <article className="max-w-[1600px] mx-auto px-6 py-16 md:py-24">
        <div className="flex items-center gap-3 mb-6 text-[10px] font-mono uppercase tracking-widest">
          <span className="text-orange">// {article.category}</span>
          <span className="text-offwhite/40">
            {new Date(article.date).toLocaleDateString("ru-RU", { day: "numeric", month: "long", year: "numeric" })}
          </span>
          <span className="text-offwhite/40">· {article.readMinutes} мин чтения</span>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-[1.05] text-balance mb-8">{article.title}</h1>
        <p className="text-lg text-offwhite/70 leading-relaxed border-l-2 border-orange pl-5 mb-12">{article.excerpt}</p>

        <div className="space-y-6">
          {article.content.map((block, i) =>
            block.startsWith("## ") ? (
              <h2 key={i} className="text-2xl md:text-3xl font-bold tracking-tight mt-10 mb-2">{block.slice(3)}</h2>
            ) : (
              <p key={i} className="text-base md:text-lg text-offwhite/80 leading-relaxed">{block}</p>
            ),
          )}
        </div>

        <div className="mt-16 pt-10 border-t border-white/10">
          <a href="/seo/water-treatment#Калькулятор" className="btn-orange inline-flex">
            Рассчитать потенциал вашего проекта →
          </a>
        </div>

        {related.length > 0 && (
          <div className="mt-20">
            <div className="text-[10px] font-mono uppercase tracking-widest text-orange mb-6">// Читать дальше</div>
            <div className="grid md:grid-cols-2 gap-4">
              {related.map((a) => (
                <Link
                  key={a.slug}
                  to={`/seo/water-treatment/blog/${a.slug}`}
                  className="block bg-surface ring-1 ring-white/10 hover:ring-orange/40 p-6 rounded-md transition-colors"
                >
                  <div className="text-[10px] font-mono uppercase tracking-widest text-orange mb-3">{a.category}</div>
                  <div className="font-bold leading-snug mb-2">{a.title}</div>
                  <div className="text-sm text-offwhite/60 line-clamp-2">{a.excerpt}</div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>
      <SiteFooter />
    </div>
  );
}
