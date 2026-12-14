import { useEffect } from "react";
import { Phone, Mail, Clock, MapPin } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import BitrixForm from "@/components/BitrixForm";
import "./ContactsPage.css";

const TG_URL = "https://telegram.me/By_Dyapina";
const MAX_URL = "https://max.ru/u/f9LHodD0cOJb0KkRi0EEVFmUMrYAgYQLqb_5jP3x0uOwbNX6Cspg_RO1UR8";

const TelegramIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0h-.056zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
  </svg>
);

const MaxIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 720 720" fill="currentColor" aria-hidden="true">
    <path d="M350.4,9.6C141.8,20.5,4.1,184.1,12.8,390.4c3.8,90.3,40.1,168,48.7,253.7,2.2,22.2-4.2,49.6,21.4,59.3,31.5,11.9,79.8-8.1,106.2-26.4,9-6.1,17.6-13.2,24.2-22,27.3,18.1,53.2,35.6,85.7,43.4,143.1,34.3,299.9-44.2,369.6-170.3C799.6,291.2,622.5-4.6,350.4,9.6h0ZM269.4,504c-11.3,8.8-22.2,20.8-34.7,27.7-18.1,9.7-23.7-.4-30.5-16.4-21.4-50.9-24-137.6-11.5-190.9,16.8-72.5,72.9-136.3,150-143.1,78-6.9,150.4,32.7,183.1,104.2,72.4,159.1-112.9,316.2-256.4,218.6h0Z" />
  </svg>
);

export default function ContactsPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Контакты — Re:activno | Digital-агентство в Пензе";
    const desc = document.querySelector('meta[name="description"]');
    if (desc) {
      desc.setAttribute(
        "content",
        "Контакты digital-агентства Re:activno в Пензе: телефоны +7 (8412) 46-14-15 и +7 (969) 966-33-48, Telegram, MAX, адрес офиса и форма заявки на консультацию."
      );
    }
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute("href", "https://re-activno.ru/contacts");
    }
  }, []);

  const scrollToForm = () => {
    document.getElementById("contacts-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="ct-page">
      <SiteHeader variant="subpage" />

      <main className="ct-main">
        <section className="ct-section">
          <div className="ct-inner">
            <span className="ct-eyebrow">Контакты</span>
            <h1 className="ct-h1">Как с нами связаться</h1>

            <div className="ct-cards">
              <a href="tel:+78412461415" className="ct-card">
                <span className="ct-card-icon"><Phone size={20} /></span>
                <span className="ct-card-value">+7 (8412) 46-14-15</span>
                <span className="ct-card-label">Контактный номер для связи</span>
              </a>

              <a href="tel:+79699663348" className="ct-card">
                <span className="ct-card-icon"><Phone size={20} /></span>
                <span className="ct-card-value">+7 (969) 966-33-48</span>
                <span className="ct-card-label">Мобильный номер для связи</span>
              </a>

              <a href="mailto:info@re-activno.ru" className="ct-card">
                <span className="ct-card-icon"><Mail size={20} /></span>
                <span className="ct-card-value">info@re-activno.ru</span>
                <span className="ct-card-label">По любому вопросу на почту</span>
              </a>

              <div className="ct-card">
                <span className="ct-card-icon"><Clock size={20} /></span>
                <span className="ct-card-value">Пн–пт с 9:00 до 18:00</span>
                <span className="ct-card-label">Расписание работы</span>
              </div>
            </div>

            <div className="ct-cta-bar">
              <p className="ct-cta-text">
                Напишите нам в мессенджер или оставьте заявку на сайте и получите консультацию эксперта
              </p>
              <div className="ct-cta-actions">
                <div className="ct-messengers">
                  <a href={TG_URL} target="_blank" rel="noopener noreferrer" className="ct-messenger-btn" aria-label="Написать в Telegram">
                    <TelegramIcon size={20} />
                    <span>Telegram</span>
                  </a>
                  <a href={MAX_URL} target="_blank" rel="noopener noreferrer" className="ct-messenger-btn" aria-label="Написать в MAX">
                    <MaxIcon size={20} />
                    <span>MAX</span>
                  </a>
                </div>
                <button type="button" onClick={scrollToForm} className="ct-primary-btn">
                  Получить консультацию
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="ct-section ct-section--surface">
          <div className="ct-inner">
            <h2 className="ct-h2">Ждём вас в нашем офисе</h2>
            <div className="ct-office-grid">
              <div className="ct-office-info">
                <div className="ct-office-row">
                  <span className="ct-office-label">Фактический адрес</span>
                  <span className="ct-office-value">
                    <MapPin size={16} style={{ display: "inline", verticalAlign: "-2px", marginRight: "0.4rem" }} />
                    Пенза, улица Красная, 9
                  </span>
                </div>

                <div className="ct-office-row">
                  <span className="ct-office-label">Часы работы</span>
                  <span className="ct-office-value">Пн–пт с 9:00 до 18:00</span>
                </div>

                <div className="ct-office-row">
                  <span className="ct-office-label">Почта по любому вопросу</span>
                  <a href="mailto:info@re-activno.ru" className="ct-office-value">info@re-activno.ru</a>
                </div>

                <div className="ct-office-row">
                  <span className="ct-office-label">Телефоны</span>
                  <div className="ct-office-phones">
                    <a href="tel:+78412461415" className="ct-office-value">+7 (8412) 46-14-15</a>
                    <a href="tel:+79699663348" className="ct-office-value">+7 (969) 966-33-48</a>
                  </div>
                </div>

                <div className="ct-office-row">
                  <span className="ct-office-label">Мессенджеры</span>
                  <div className="ct-messengers" style={{ marginTop: "0.35rem" }}>
                    <a href={TG_URL} target="_blank" rel="noopener noreferrer" className="ct-messenger-btn" aria-label="Telegram">
                      <TelegramIcon size={18} />
                      <span>Telegram</span>
                    </a>
                    <a href={MAX_URL} target="_blank" rel="noopener noreferrer" className="ct-messenger-btn" aria-label="MAX">
                      <MaxIcon size={18} />
                      <span>MAX</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="ct-map-wrap">
                <iframe
                  title="Офис Re:activno на карте — Пенза, улица Красная, 9"
                  className="ct-map-iframe"
                  loading="lazy"
                  src="https://yandex.ru/map-widget/v1/?text=%D0%9F%D0%B5%D0%BD%D0%B7%D0%B0%2C%20%D1%83%D0%BB%D0%B8%D1%86%D0%B0%20%D0%9A%D1%80%D0%B0%D1%81%D0%BD%D0%B0%D1%8F%2C%209&z=16"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="ct-section" id="contacts-form">
          <div className="ct-inner">
            <div className="ct-form-grid">
              <div>
                <h2 className="ct-h2">Заявка на консультацию по интернет-маркетингу и разработке</h2>
                <p className="ct-form-lead">
                  Оставьте контакты — обсудим задачу, посмотрим текущую ситуацию и предложим план действий. Или напишите нам напрямую в Telegram или MAX.
                </p>
                <div className="ct-messengers">
                  <a href={TG_URL} target="_blank" rel="noopener noreferrer" className="ct-messenger-btn" aria-label="Telegram">
                    <TelegramIcon size={20} />
                    <span>Написать в Telegram</span>
                  </a>
                  <a href={MAX_URL} target="_blank" rel="noopener noreferrer" className="ct-messenger-btn" aria-label="MAX">
                    <MaxIcon size={20} />
                    <span>Написать в MAX</span>
                  </a>
                </div>
              </div>

              <div className="ct-form-card">
                <BitrixForm src="https://cdn-ru.bitrix24.ru/b2952919/crm/form/loader_150.js" data="inline/150/phobwd" />
              </div>
            </div>
          </div>
        </section>

        <section className="ct-section ct-section--surface">
          <div className="ct-inner">
            <h2 className="ct-h2">Реквизиты</h2>
            <div className="ct-requisites-grid">
              {[
                { label: "Полное наименование", value: "ИП Губанов Виталий Алексеевич" },
                { label: "ИНН", value: "583403427525" },
                { label: "Почтовый адрес", value: "улица 8 Марта, д. 29, кв./оф. 27, Пензенская область, г. Пенза" },
                { label: "Фактический адрес", value: "г. Пенза, улица Красная, 9" },
                { label: "Расчётный счёт", value: "40802810229840003179" },
                { label: "Валюта", value: "RUR" },
                { label: "Банк", value: "ФИЛИАЛ «НИЖЕГОРОДСКИЙ» АО «АЛЬФА-БАНК»" },
                { label: "ИНН банка", value: "7728168971" },
                { label: "БИК", value: "042202824" },
                { label: "Корр. счёт", value: "30101810200000000824" },
                { label: "Адрес банка", value: "440008, Пензенская область, г. Пенза, ул. Суворова, д. 139" },
              ].map((item) => (
                <div key={item.label} className="ct-req-item">
                  <span className="ct-req-label">{item.label}</span>
                  <span className="ct-req-value">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}