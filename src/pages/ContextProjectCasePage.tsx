import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { contextProjectCases } from "@/data/contextProjectCases";
import "./ContextProjectCasePage.css";

export default function ContextProjectCasePage() {
  const { slug } = useParams();
  const [projectFormOpen, setProjectFormOpen] = useState(false);
  const index = contextProjectCases.findIndex((item) => item.slug === slug);
  const c = contextProjectCases[index];

  useEffect(() => {
    window.scrollTo(0, 0);
    const previousTitle = document.title;
    document.title = c ? `${c.name} — кейс Яндекс Директ | Re-Activno` : "Кейс не найден | Re-Activno";
    return () => { document.title = previousTitle; };
  }, [c]);

  if (!c) return <div className="page-wrapper ctx-project-page"><SiteHeader variant="subpage" /><main className="ctx-project-not-found"><h1>Кейс не найден</h1><Link to="/cases?category=context" className="btn-primary">Все кейсы контекстной рекламы</Link></main><SiteFooter /></div>;

  const next = contextProjectCases[(index + 1) % contextProjectCases.length];

  return (
    <div className="page-wrapper ctx-project-page">
      <SiteHeader variant="subpage" projectFormOpen={projectFormOpen} onProjectFormOpenChange={setProjectFormOpen} />
      <main>
        <nav className="ctx-project-breadcrumbs" aria-label="Хлебные крошки">
          <Link to="/">Главная</Link><span aria-hidden="true">/</span>
          <Link to="/cases?category=context">Кейсы контекстной рекламы</Link><span aria-hidden="true">/</span><span>{c.name}</span>
        </nav>
        <section className="ctx-project-hero">
          <div className="ctx-project-intro">
            <p className="ctx-project-category">Яндекс Директ</p>
            <h1>{c.name}</h1>
            <p className="ctx-project-task">{c.task}</p>
            <dl className="ctx-project-facts">
              <div><dt>Период результатов в кейсе</dt><dd>{c.period}</dd></div>
              <div><dt>География</dt><dd>{c.geo}</dd></div>
              {c.site && <div><dt>Сайт проекта</dt><dd>{c.site}</dd></div>}
            </dl>
            <a href="#results" className="btn-primary">К результатам</a>
          </div>
          <figure className="ctx-project-cover"><img src={c.image} alt={`Иллюстрация тематики: ${c.name}`} /></figure>
        </section>
        <dl className="ctx-project-highlights">
          {c.highlights.map((h) => <div key={h.label}><dt>{h.label}</dt><dd>{h.value}</dd></div>)}
        </dl>
        <nav className="ctx-project-toc" aria-label="Разделы кейса">
          <a href="#situation">Исходная ситуация</a><a href="#work">Что сделали</a><a href="#results">Результаты</a><a href="#insights">Что особенно важно</a>
        </nav>
        <article>
          <section className="ctx-project-section" id="situation">
            <h2>С чем пришёл клиент</h2>
            <div className="ctx-project-copy">{c.situation.map((p) => <p key={p}>{p}</p>)}<h3>Задачи проекта</h3><ul>{c.goals.map((g) => <li key={g}>{g}</li>)}</ul></div>
          </section>
          <section className="ctx-project-section ctx-project-work" id="work">
            <h2>Что сделали и почему</h2>
            <div>{c.work.map((w, i) => <div className="ctx-project-step" key={w.title}><span className="ctx-step-number" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span><div><h3>{w.title}</h3><p>{w.text}</p></div></div>)}</div>
          </section>
          <section className="ctx-project-results" id="results">
            <h2>Результаты в цифрах</h2>
            <p>Показатели за период, описанный в кейсе: {c.period}</p>
            <div className="ctx-project-table-wrap" role="region" aria-label="Таблица результатов" tabIndex={0}>
              <table><caption>Динамика показателей — {c.name}</caption><thead><tr>{c.table.columns.map((col) => <th scope="col" key={col}>{col}</th>)}</tr></thead><tbody>{c.table.rows.map((row) => <tr key={row[0]}>{row.map((cell, i) => i === 0 ? <th scope="row" key={i}>{cell}</th> : <td key={i}>{cell}</td>)}</tr>)}</tbody></table>
            </div>
          </section>
          <section className="ctx-project-section" id="insights">
            <h2>Что особенно повлияло на результат</h2>
            <div className="ctx-project-copy"><ul>{c.insights.map((p) => <li key={p}>{p}</li>)}</ul></div>
          </section>
          <section className="ctx-project-conclusion"><h2>Главный вывод</h2><p>{c.conclusion}</p></section>
        </article>
        <section className="ctx-project-ending"><div><h2>Разберём вашу рекламу по существу</h2><p>Обсудим цели, ограничения и точки роста вашего проекта</p><button type="button" onClick={() => setProjectFormOpen(true)} className="btn-primary">Обсудить проект</button></div><Link className="ctx-next-case" to={next.route!}><span>Следующий кейс</span><strong>{next.name}</strong></Link></section>
        <div className="ctx-project-back"><Link to="/cases?category=context">Все кейсы контекстной рекламы</Link><Link to="/context">Услуга «Контекстная реклама»</Link></div>
      </main>
      <SiteFooter />
    </div>
  );
}