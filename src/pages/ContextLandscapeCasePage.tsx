import { useEffect, useRef, type ReactNode } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import { getLandCase, getLandCaseNav, type CaseSection, type CaseChart, type MediaPlan } from "@/lib/landscapeCases";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const B24_FORM_ID = "click/240/uwbjjg";
const B24_LOADER_URL = "https://cdn-ru.bitrix24.ru/b2952919/crm/form/loader_240.js";

const NUM_RE =
  /ТОП-\d+|×\d+(?:[.,]\d+)?|-?\d[\d\u00A0 ]*(?:[.,]\d+)?(?:\s?[–-]\s?\d[\d\u00A0 ]*(?:[.,]\d+)?)?\s?(?:%|₽|тыс\.?(?:\s?₽)?|млн\.?(?:\s?₽)?|k|К|раз|месяцев|месяца|мес\.?)|\d{1,3}(?:[\u00A0 ]\d{3})+|\b\d{2,}(?:[.,]\d+)?\b/g;

function highlight(text: string) {
  const parts: Array<string | { n: string }> = [];
  let last = 0;
  for (const match of text.matchAll(NUM_RE)) {
    const m = match[0];
    const offset = match.index ?? 0;
    if (offset > last) parts.push(text.slice(last, offset));
    parts.push({ n: m });
    last = offset + m.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts.map((p, i) =>
    typeof p === "string" ? (
      <span key={i}>{p}</span>
    ) : (
      <strong key={i} className="text-orange font-bold tabular-nums whitespace-nowrap">{p.n}</strong>
    ),
  );
}

function SectionBlock({ items }: { items: CaseSection[] | undefined }) {
  if (!items || items.length === 0) return null;
  return (
    <div className="space-y-10">
      {items.map((s, i) => (
        <div key={i}>
          {s.heading && (
            <h3 className="text-xl md:text-2xl font-bold tracking-tight mb-5 text-offwhite flex items-baseline gap-3">
              <span className="inline-block w-1.5 h-5 md:h-6 bg-orange rounded-sm shrink-0 translate-y-[2px]" />
              <span>{s.heading}</span>
            </h3>
          )}
          {s.paragraphs?.map((p, j) => (
            <p key={j} className="text-lg md:text-xl text-offwhite/85 leading-[1.75] mb-6 last:mb-0">
              {highlight(p)}
            </p>
          ))}
          {s.bullets && (
            <ul className="space-y-3 mt-2">
              {s.bullets.map((b, j) => (
                <li key={j} className="flex gap-4 text-lg md:text-xl text-offwhite/85 leading-[1.65]">
                  <span className="text-orange font-mono select-none mt-1 shrink-0">→</span>
                  <span>{highlight(b)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}

function MediaPlanBlock({ plan }: { plan: MediaPlan }) {
  return (
    <div className="mt-10 bg-surface ring-1 ring-white/10 rounded-[24px] p-6 md:p-8">
      {plan.title && (
        <div className="flex items-baseline gap-3 mb-6 flex-wrap">
          <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-orange">// Аналитика</span>
          <h3 className="text-xl md:text-2xl font-bold tracking-tight text-offwhite">{plan.title}</h3>
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
        {plan.items.map((it, i) => (
          <div key={i} className="bg-navy-deep/60 ring-1 ring-white/10 hover:ring-orange/40 transition-all rounded-2xl p-5 md:p-6">
            <div className="text-2xl md:text-3xl font-extrabold text-orange tabular-nums tracking-tighter leading-none whitespace-nowrap">{it.value}</div>
            <div className="text-sm text-offwhite/70 mt-3 leading-snug">{it.label}</div>
          </div>
        ))}
      </div>
      {plan.caption && (
        <p className="mt-6 text-base md:text-lg text-offwhite/70 leading-relaxed">{plan.caption}</p>
      )}
    </div>
  );
}

function Chart({ title, unit, data, caption }: CaseChart) {
  const isCategorical = data.length > 0 && !/нед|мес|До/i.test(data[0].month) || data.some((d) => /Казань|Челны|Чебокс|Йошкар|Ульяновск/i.test(d.month));
  return (
    <div className="bg-surface ring-1 ring-white/10 p-6 md:p-8 rounded-[20px]">
      <div className="flex items-baseline justify-between mb-6 gap-4 flex-wrap">
        <h4 className="text-base md:text-lg font-bold tracking-tight">{title}</h4>
        {unit && <span className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40">{unit}</span>}
      </div>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          {isCategorical ? (
            <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
              <XAxis dataKey="month" stroke="rgba(255,255,255,0.4)" tick={{ fontSize: 11, fontFamily: "JetBrains Mono, monospace" }} tickLine={false} axisLine={{ stroke: "rgba(255,255,255,0.1)" }} interval={0} />
              <YAxis stroke="rgba(255,255,255,0.4)" tick={{ fontSize: 11, fontFamily: "JetBrains Mono, monospace" }} tickLine={false} axisLine={{ stroke: "rgba(255,255,255,0.1)" }} width={50} />
              <Tooltip
                contentStyle={{ background: "#080f36", border: "1px solid rgba(255,119,0,0.4)", borderRadius: 12, color: "#fff", fontSize: 12 }}
                labelStyle={{ color: "rgba(255,255,255,0.6)" }}
                formatter={(v: number) => [v.toLocaleString("ru-RU") + (unit ? ` ${unit}` : ""), title]}
              />
              <Bar dataKey="value" fill="#ff7700" radius={[6, 6, 0, 0]} />
            </BarChart>
          ) : (
            <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id={`grad-${title}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ff7700" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#ff7700" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
              <XAxis dataKey="month" stroke="rgba(255,255,255,0.4)" tick={{ fontSize: 11, fontFamily: "JetBrains Mono, monospace" }} tickLine={false} axisLine={{ stroke: "rgba(255,255,255,0.1)" }} />
              <YAxis stroke="rgba(255,255,255,0.4)" tick={{ fontSize: 11, fontFamily: "JetBrains Mono, monospace" }} tickLine={false} axisLine={{ stroke: "rgba(255,255,255,0.1)" }} width={50} />
              <Tooltip
                contentStyle={{ background: "#080f36", border: "1px solid rgba(255,119,0,0.4)", borderRadius: 12, color: "#fff", fontSize: 12 }}
                labelStyle={{ color: "rgba(255,255,255,0.6)" }}
                formatter={(v: number) => [v.toLocaleString("ru-RU") + (unit ? ` ${unit}` : ""), title]}
              />
              <Area type="monotone" dataKey="value" stroke="#ff7700" strokeWidth={2.5} fill={`url(#grad-${title})`} />
            </AreaChart>
          )}
        </ResponsiveContainer>
      </div>
      {caption && <p className="mt-5 text-base text-offwhite/70 leading-relaxed">{highlight(caption)}</p>}
    </div>
  );
}

function SectionHeader({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="mb-10 md:mb-12">
      <div className="text-[11px] md:text-xs font-mono uppercase tracking-[0.2em] text-orange mb-3">// {kicker}</div>
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold uppercase tracking-tighter leading-[1.05] text-balance">{title}</h2>
      <div className="mt-5 h-[2px] w-16 bg-orange/70" />
    </div>
  );
}

function heroTitleClass(len: number) {
  if (len <= 60) return "text-4xl md:text-6xl lg:text-7xl";
  if (len <= 90) return "text-3xl md:text-5xl lg:text-[3.75rem]";
  if (len <= 130) return "text-[26px] md:text-4xl lg:text-5xl";
  return "text-2xl md:text-[32px] lg:text-[40px]";
}

function Bitrix24ClickButton({ children, className }: { children: ReactNode; className: string }) {
  const wrapperRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper || wrapper.querySelector("script[data-b24-form]")) return;

    const script = document.createElement("script");
    script.async = true;
    script.setAttribute("data-b24-form", B24_FORM_ID);
    script.setAttribute("data-skip-moving", "true");
    script.src = `${B24_LOADER_URL}?${(Date.now() / 180000) | 0}`;
    wrapper.insertBefore(script, wrapper.firstElementChild);
  }, []);

  return (
    <span ref={wrapperRef} className="contents">
      <button type="button" className={className}>{children}</button>
    </span>
  );
}

export default function ContextLandscapeCasePage() {
  const { slug = "" } = useParams();
  const navigate = useNavigate();
  const c = getLandCase(slug);
  const nav = getLandCaseNav(slug);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (c) document.title = c.seo.title;
  }, [c]);

  if (!c) {
    return (
      <div className="min-h-screen bg-navy text-offwhite">
        <SiteHeader variant="subpage" />
        <div className="min-h-[60vh] grid place-items-center px-6">
          <div className="text-center">
            <div className="text-[10px] font-mono uppercase tracking-widest text-orange mb-4">// 404</div>
            <h1 className="text-3xl font-bold uppercase mb-6">Кейс не найден</h1>
            <Link to="/context/landscape-design#Кейсы" className="btn-orange inline-flex">← К кейсам</Link>
          </div>
        </div>
        <SiteFooter />
      </div>
    );
  }

  const titleClass = heroTitleClass(c.title.length);

  return (
    <div className="min-h-screen bg-navy text-offwhite">
      <SiteHeader variant="subpage" />

      <div className="pt-[72px] bg-navy border-b border-white/5">
        <div className="max-w-[1600px] mx-auto px-6 py-4 flex flex-wrap items-center gap-3 md:gap-5">
          <nav aria-label="breadcrumb" className="text-[11px] font-mono uppercase tracking-widest text-offwhite/50 flex flex-wrap items-center gap-2">
            <Link to="/" className="hover:text-orange transition-colors">Главная</Link>
            <span className="text-offwhite/30">/</span>
            <Link to="/context" className="hover:text-orange transition-colors">Контекст</Link>
            <span className="text-offwhite/30">/</span>
            <Link to="/context/landscape-design" className="hover:text-orange transition-colors">Ландшафтный дизайн</Link>
            <span className="text-offwhite/30">/</span>
            <Link to="/context/landscape-design#Кейсы" className="hover:text-orange transition-colors">Кейсы</Link>
            <span className="text-offwhite/30">/</span>
            <span className="text-offwhite/80">{c.tag}</span>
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

      <section className="max-w-[1600px] mx-auto px-6 pt-10 pb-20 md:pt-16 md:pb-28">
        <div className="flex items-center gap-3 mb-6 flex-wrap">
          <span className="inline-block px-2.5 py-1 bg-orange/10 text-orange text-[10px] font-mono uppercase tracking-widest rounded">{c.tag}</span>
          {c.nda && <span className="inline-block px-2.5 py-1 bg-white/5 text-offwhite/60 text-[10px] font-mono uppercase tracking-widest rounded">NDA</span>}
        </div>
        <h1 className={`${titleClass} font-extrabold uppercase tracking-tighter leading-[1.05] text-balance mb-8 max-w-5xl`}>{c.title}</h1>
        <p className="text-xl md:text-2xl text-offwhite/75 leading-[1.55] border-l-2 border-orange pl-5 md:pl-6 max-w-4xl mb-12">{c.subtitle}</p>

        <div className={`grid gap-4 md:gap-5 mb-10 grid-cols-1 sm:grid-cols-2 ${c.hero.highlights.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
          {c.hero.highlights.map((h, i) => (
            <div key={i} className="bg-surface ring-1 ring-white/10 hover:ring-orange/40 transition-all p-6 md:p-7 rounded-[20px]">
              <div className="text-4xl md:text-5xl font-extrabold text-orange tabular-nums tracking-tighter leading-none">{h.value}</div>
              <div className="text-[11px] font-mono uppercase tracking-widest text-offwhite/55 mt-3">{h.label}</div>
            </div>
          ))}
        </div>

        <Bitrix24ClickButton className="btn-orange inline-flex">Получить экспертный разбор →</Bitrix24ClickButton>
      </section>

      <article className="max-w-[1600px] mx-auto px-4 md:px-6 space-y-20 md:space-y-24 pb-20">
        <section>
          <SectionHeader kicker="01" title="Исходная ситуация" />
          <SectionBlock items={c.sections.situation} />
        </section>

        {c.sections.tasks && (
          <section>
            <SectionHeader kicker="02" title="Задачи проекта" />
            <SectionBlock items={c.sections.tasks} />
          </section>
        )}

        {c.sections.preAnalytics && (
          <section>
            <SectionHeader kicker="03" title="Предпроектная аналитика" />
            <SectionBlock items={c.sections.preAnalytics} />
            {c.mediaPlan && <MediaPlanBlock plan={c.mediaPlan} />}
          </section>
        )}

        <section>
          <SectionHeader kicker="04" title="Что было сделано" />
          <SectionBlock items={c.sections.whatWeDid} />
        </section>

        <section>
          <SectionHeader kicker="05" title="Результаты" />
          {c.resultsHighlights && c.resultsHighlights.length > 0 && (
            <div className="mb-10 bg-surface ring-1 ring-orange/30 rounded-[24px] p-6 md:p-8">
              <div className="flex items-baseline justify-between gap-4 flex-wrap mb-6">
                <h3 className="text-xl md:text-2xl font-extrabold uppercase tracking-tighter text-offwhite">Ключевые показатели</h3>
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-orange">// измеримый результат</span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5">
                {c.resultsHighlights.map((h, i) => (
                  <div key={i} className="bg-navy-deep/60 ring-1 ring-white/10 hover:ring-orange/60 transition-all rounded-2xl p-5 md:p-7">
                    <div className="text-3xl md:text-5xl font-extrabold text-orange tabular-nums tracking-tighter leading-none whitespace-nowrap">{h.value}</div>
                    <div className="text-sm md:text-base text-offwhite/80 mt-4 leading-snug">{h.label}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
          <SectionBlock items={c.sections.results} />
        </section>
      </article>

      {c.charts.length > 0 && (
        <section className="max-w-[1600px] mx-auto px-4 md:px-6 pb-20">
          <SectionHeader kicker="06" title="Графики и динамика" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {c.charts.map((ch) => (<Chart key={ch.title} {...ch} />))}
          </div>
        </section>
      )}

      {c.sections.influence && (
        <section className="max-w-[1600px] mx-auto px-4 md:px-6 pb-20">
          <SectionHeader kicker="07" title="Что особенно повлияло на результат" />
          <SectionBlock items={c.sections.influence} />
        </section>
      )}

      <section className="max-w-[1600px] mx-auto px-4 md:px-6 pb-20">
        <div className="bg-gradient-to-br from-orange/15 to-orange/[0.02] ring-1 ring-orange/30 p-8 md:p-12 rounded-[24px]">
          <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-orange mb-5">// Главный вывод</div>
          <p className="text-xl md:text-3xl font-bold tracking-tight leading-[1.25] text-balance text-offwhite">{c.sections.conclusion}</p>
        </div>
      </section>

      <section className="max-w-[1600px] mx-auto px-4 md:px-6 pb-20">
        <div className="bg-surface ring-1 ring-white/10 p-8 md:p-14 rounded-[24px] text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold uppercase tracking-tighter leading-[1.05] mb-5 text-balance">Хотите получить похожий результат?</h2>
          <p className="text-lg md:text-xl text-offwhite/75 mb-8 max-w-2xl mx-auto leading-[1.6]">
            Покажем, где сейчас теряются заявки и какой потенциал роста есть у вашей рекламной системы.
          </p>
          <Bitrix24ClickButton className="btn-orange inline-flex">Получить экспертный разбор →</Bitrix24ClickButton>
        </div>
      </section>

      <section className="max-w-[1600px] mx-auto px-4 md:px-6 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {nav.prev && (
            <Link to={`/context/landscape-design/cases/${nav.prev.slug}`} className="bg-surface ring-1 ring-white/10 hover:ring-orange/40 p-6 rounded-[20px] transition-all group">
              <div className="text-[10px] font-mono uppercase tracking-widest text-offwhite/50 mb-3">← Предыдущий кейс</div>
              <div className="text-orange text-[11px] font-mono uppercase tracking-widest mb-2">{nav.prev.tag}</div>
              <div className="font-bold tracking-tight leading-snug text-lg group-hover:text-orange transition-colors">{nav.prev.name}</div>
            </Link>
          )}
          {nav.next && (
            <Link to={`/context/landscape-design/cases/${nav.next.slug}`} className="bg-surface ring-1 ring-white/10 hover:ring-orange/40 p-6 rounded-[20px] transition-all group md:text-right">
              <div className="text-[10px] font-mono uppercase tracking-widest text-offwhite/50 mb-3">Следующий кейс →</div>
              <div className="text-orange text-[11px] font-mono uppercase tracking-widest mb-2">{nav.next.tag}</div>
              <div className="font-bold tracking-tight leading-snug text-lg group-hover:text-orange transition-colors">{nav.next.name}</div>
            </Link>
          )}
        </div>
        <div className="mt-8 text-center">
          <Link to="/context/landscape-design#Кейсы" className="text-[13px] font-bold text-offwhite/70 hover:text-orange transition-colors">← Назад ко всем кейсам</Link>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
