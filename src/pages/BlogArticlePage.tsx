import { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { BLOG_ARTICLES, getBlogArticle, type Block } from "@/lib/blogArticles";

function renderInline(text: string) {
  // support **bold**
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((p, i) =>
    p.startsWith("**") && p.endsWith("**") ? (
      <strong key={i} className="text-foreground font-semibold">
        {p.slice(2, -2)}
      </strong>
    ) : (
      <span key={i}>{p}</span>
    )
  );
}

function renderBlock(block: Block, i: number) {
  switch (block.type) {
    case "h2":
      return (
        <h2
          key={i}
          className="text-2xl md:text-3xl font-semibold tracking-tight text-foreground mt-14 mb-5"
        >
          {block.text}
        </h2>
      );
    case "h3":
      return (
        <h3
          key={i}
          className="text-lg md:text-xl font-semibold tracking-tight text-foreground mt-10 mb-3"
        >
          {block.text}
        </h3>
      );
    case "p":
      return (
        <p
          key={i}
          className="text-base md:text-lg text-muted-foreground leading-relaxed mb-5"
        >
          {renderInline(block.text)}
        </p>
      );
    case "list":
      return (
        <ul key={i} className="my-6 space-y-3">
          {block.items.map((it, k) => (
            <li
              key={k}
              className="flex gap-3 text-base md:text-lg text-muted-foreground leading-relaxed"
            >
              <span
                aria-hidden
                className="mt-2.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0"
              />
              <span>{renderInline(it)}</span>
            </li>
          ))}
        </ul>
      );
    case "table":
      return (
        <div key={i} className="my-8 w-full overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-sm md:text-base">
            <thead>
              <tr>
                {block.rows[0].map((c, k) => (
                  <th
                    key={k}
                    className="border-b border-border px-4 py-3 text-left font-semibold text-foreground"
                  >
                    {renderInline(c)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.slice(1).map((r, k) => (
                <tr key={k}>
                  {r.map((c, j) => (
                    <td
                      key={j}
                      className="border-b border-border/50 px-4 py-3 text-muted-foreground align-top"
                    >
                      {renderInline(c)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "quote":
      return (
        <blockquote
          key={i}
          className="my-8 border-l-2 border-primary pl-6 py-2 text-lg md:text-xl text-foreground/90 italic leading-relaxed"
        >
          {renderInline(block.text)}
        </blockquote>
      );
  }
}

export default function BlogArticlePage() {
  const { slug = "" } = useParams();
  const navigate = useNavigate();
  const article = getBlogArticle(slug);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (article) {
      document.title = `${article.title} — Re:activno`;
      const meta = document.querySelector('meta[name="description"]');
      if (meta) meta.setAttribute("content", article.excerpt);
    }
  }, [article]);

  if (!article) {
    return (
      <div className="page-wrapper">
        <SiteHeader variant="subpage" />
        <div className="min-h-[60vh] grid place-items-center px-6 pt-40">
          <div className="text-center">
            <div className="mono-text text-primary text-sm font-semibold mb-4">
              // 404
            </div>
            <h1 className="text-3xl font-semibold mb-6">Статья не найдена</h1>
            <Link
              to="/articles"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-medium"
            >
              ← Ко всем статьям
            </Link>
          </div>
        </div>
        <SiteFooter />
      </div>
    );
  }

  const others = BLOG_ARTICLES.filter((a) => a.slug !== article.slug);
  const related = [
    ...others.filter((a) => a.category === article.category),
    ...others.filter((a) => a.category !== article.category),
  ].slice(0, 3);

  return (
    <div className="page-wrapper">
      <SiteHeader variant="subpage" />

      {/* Breadcrumbs */}
      <div className="pt-[92px] border-b border-border/50">
        <div className="mx-auto px-6 py-4 flex flex-wrap items-center gap-3 md:gap-5">
          <nav
            aria-label="breadcrumb"
            className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground flex flex-wrap items-center gap-2"
          >
            <Link to="/" className="hover:text-primary transition-colors">
              Главная
            </Link>
            <span className="opacity-40">/</span>
            <Link to="/articles" className="hover:text-primary transition-colors">
              Статьи
            </Link>
            <span className="opacity-40">/</span>
            <span className="text-foreground/80 line-clamp-1 max-w-[50ch]">
              {article.category}
            </span>
          </nav>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors border-l border-border pl-4"
          >
            <span aria-hidden>←</span> Назад
          </button>
        </div>
      </div>

      {/* Article */}
      <article className="w-full px-6 md:px-12 lg:px-20 py-16 md:py-24">
        <div className="mono-text text-primary text-sm font-semibold mb-6">
          // {article.category}
        </div>
        <h1 className="text-3xl md:text-5xl font-semibold tracking-tight leading-[1.1] text-foreground mb-8">
          {article.title}
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed border-l-2 border-primary pl-5 mb-12">
          {article.excerpt}
        </p>




        <div>{article.content.map(renderBlock)}</div>

        <div className="mt-16 pt-10 border-t border-border">
          <Link
            to="/articles"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-border text-foreground hover:border-primary hover:text-primary transition-all duration-300"
          >
            ← Ко всем статьям
          </Link>
        </div>
      </article>

      {/* Related */}
      {related.length > 0 && (
        <section className="pb-24">
          <div className="mx-auto px-6">
            <div className="mono-text text-primary text-sm font-semibold mb-6">
              // Читать дальше
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {related.map((a) => (
                <Link
                  key={a.slug}
                  to={`/blog/${a.slug}`}
                  className="group block rounded-2xl overflow-hidden border border-border bg-card/40 hover:border-primary/50 transition-all duration-500"
                >
                  {a.cover && (
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={a.cover}
                      alt={a.title}
                      loading="lazy"
                      width={1280}
                      height={800}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-[900ms] group-hover:scale-110"
                    />
                  </div>
                  )}
                  <div className="p-6">
                    <h3 className="text-lg font-semibold leading-snug text-foreground group-hover:text-primary transition-colors mb-3">
                      {a.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-3">
                      {a.excerpt}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <SiteFooter />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: article.title,
            description: article.excerpt,
            ...(article.cover ? { image: article.cover } : {}),
            articleSection: article.category,
          }),
        }}
      />
    </div>
  );
}
