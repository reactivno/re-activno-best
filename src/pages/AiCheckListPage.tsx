import { useEffect } from "react";
import "./AiCheckListPage.css";
import SiteHeader from "@/components/SiteHeader";

const PAGE_TITLE = "Самоаудит бизнеса в ответах ИИ — Пенза · Re:activno";
const PAGE_DESCRIPTION =
  "Практический чек-лист: проверьте, что искусственный интеллект знает о вашем бизнесе, и найдите первую важную правку на сайте.";

const steps = [
  {
    title: "Запишите задачу клиента.",
    text: "Уберите название своей компании, добавьте Пензу или нужный район области и два критерия выбора.",
  },
  {
    title: "Задайте вопрос в двух сервисах.",
    text: "Используйте новый диалог, сохраните дату, полный ответ и открытые ссылки.",
  },
  {
    title: "Проверьте факты.",
    text: "Назвали ли компанию? Что верно, что устарело, на какие страницы сослались?",
  },
  {
    title: "Исправьте главное.",
    text: "Сначала опасные ошибки в адресе, услуге и условиях; затем страницу под задачу и доказательства.",
  },
  {
    title: "Повторите проверку.",
    text: "Оставьте формулировку запроса той же и сравните ответы после исправлений.",
  },
];

function setMeta(selector: string, attribute: "content" | "href", value: string) {
  const element = document.querySelector<HTMLMetaElement | HTMLLinkElement>(selector);
  const previous = element?.getAttribute(attribute);
  element?.setAttribute(attribute, value);
  return () => {
    if (!element) return;
    if (previous === null) element.removeAttribute(attribute);
    else element.setAttribute(attribute, previous);
  };
}

export default function AiCheckListPage() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = PAGE_TITLE;
    const restore = [
      setMeta('meta[name="description"]', "content", PAGE_DESCRIPTION),
      setMeta('meta[property="og:title"]', "content", PAGE_TITLE),
      setMeta('meta[property="og:description"]', "content", PAGE_DESCRIPTION),
      setMeta('meta[property="og:url"]', "content", "https://re-activno.ru/ai-check-list"),
      setMeta('meta[name="twitter:title"]', "content", PAGE_TITLE),
      setMeta('meta[name="twitter:description"]', "content", PAGE_DESCRIPTION),
      setMeta('link[rel="canonical"]', "href", "https://re-activno.ru/ai-check-list"),
    ];

    return () => {
      document.title = previousTitle;
      restore.forEach((restoreValue) => restoreValue());
    };
  }, []);

  return (
    <div className="aic-page">
      <SiteHeader variant="subpage" />
      <main className="aic-document">
        <header className="aic-intro">
          <p className="aic-eyebrow">Re:activno · конференция в Пензе</p>
          <h1>Что ИИ знает о вашем бизнесе?</h1>
          <p className="aic-lead">
            Практический чек-лист к выступлению Дарьи Дяпиной «Бизнес как ответ». Возьмите один запрос клиента и пройдите путь от ответа нейросети до первой правки на сайте.
          </p>
          <a
            href="/pdf/AI_checklist_Reactivno.pdf"
            download="Re-activno_AI-check-list.pdf"
            className="aic-download"
            role="button"
          >
            Скачать чек-лист в PDF
          </a>
        </header>

        <section className="aic-steps" aria-labelledby="aic-steps-title">
          <h2 id="aic-steps-title">С чего начать</h2>
          <ol>
            {steps.map((step) => (
              <li key={step.title}>
                <p>
                  <strong>{step.title}</strong> {step.text}
                </p>
              </li>
            ))}
          </ol>

          <aside className="aic-note">
            Чек-лист включает примеры для стоматологии, строительства, перевозок и B2B. Один ответ ИИ — наблюдение, а не рейтинг рынка или гарантия будущей рекомендации.
          </aside>
        </section>

        <footer className="aic-signature">Дарья Дяпина · Re:activno · Пенза</footer>
      </main>
    </div>
  );
}