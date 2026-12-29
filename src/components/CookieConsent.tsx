import { useEffect, useState } from "react";
import { needsAnswer, onConsentChange, saveChoices } from "@/lib/consent";
import { syncSiteTracking } from "@/lib/site-tracking";
import "./CookieConsent.css";

const NOTICE_VERSION = "cookies-metrika-4";

export default function CookieConsent() {
  const [open, setOpen] = useState(false);
  const gpc = (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;

  useEffect(() => {
    let active = true;
    const refresh = () => {
      void syncSiteTracking();
      void needsAnswer(["analytics", "advertising"]).then((needed) => { if (active) setOpen(needed); });
    };
    const showSettings = () => {
      setOpen(true);
    };
    refresh();
    const unsubscribe = onConsentChange(refresh);
    window.addEventListener("open-cookie-settings", showSettings);
    return () => { active = false; unsubscribe(); window.removeEventListener("open-cookie-settings", showSettings); };
  }, []);

  const save = (a: boolean, ad: boolean) => {
    const choices = { analytics: a && !gpc ? "granted" : "denied", advertising: ad && !gpc ? "granted" : "denied" } as const;
    // Record the notice and choices shown alongside the per-purpose permission records.
    try {
      const history = JSON.parse(localStorage.getItem("site_consent_records") || "[]");
      localStorage.setItem("site_consent_records", JSON.stringify([...(Array.isArray(history) ? history : []), { at: Date.now(), notice: NOTICE_VERSION, choices, source: "visitor", recipients: ["Lovable", "Яндекс Метрика", "Авито"] }].slice(-20)));
    } catch { /* Permission module retains an in-memory answer when storage is unavailable. */ }
    saveChoices(choices);
    setOpen(false);
  };

  if (!open) return null;
  return <section className="site-cookie-panel" aria-label="Согласие на cookies">
    <button className="site-cookie-close" type="button" aria-label="Закрыть уведомление cookies" onClick={() => setOpen(false)}>×</button>
    <h2>Cookies</h2>
    <p>Яндекс Метрика учитывает посещения с открытия сайта, если вы не отказались от аналитики. «Хорошо» разрешает запись сеансов Вебвизором, карту кликов и рекламное отслеживание Авито. «Не разрешать» отключает оба счётчика.</p>
    <p><a href="/tracking-policy.html" target="_blank" rel="noopener noreferrer">Подробнее об использовании данных</a></p>
    {gpc && <p>Сигнал конфиденциальности вашего браузера отключает отслеживание.</p>}
    <div className="site-cookie-actions">
      <button type="button" onClick={() => save(false, false)}>Не разрешать</button>
      <button type="button" onClick={() => save(true, true)}>Хорошо</button>
    </div>
  </section>;
}
