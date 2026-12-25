import { useEffect, useState } from "react";
import { needsAnswer, onConsentChange, readChoice, saveChoices } from "@/lib/consent";
import { syncSiteTracking } from "@/lib/site-tracking";
import "./CookieConsent.css";

const NOTICE_VERSION = "2026-12-25-avito-1";

export default function CookieConsent() {
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [advertising, setAdvertising] = useState(false);
  const gpc = (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;

  useEffect(() => {
    let active = true;
    const refresh = () => {
      void syncSiteTracking();
      void needsAnswer(["analytics", "advertising"]).then((needed) => { if (active) setOpen(needed); });
    };
    const showSettings = () => {
      setAnalytics(readChoice("analytics") === "granted");
      setAdvertising(readChoice("advertising") === "granted");
      setSettings(true);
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
    setSettings(false);
  };

  if (!open) return null;
  return <section className="site-cookie-panel" aria-label="Настройки cookies">
    <button className="site-cookie-close" type="button" aria-label="Закрыть уведомление cookies" onClick={() => setOpen(false)}>×</button>
    <h2>{settings ? "Настройки cookies" : "Cookies и отслеживание"}</h2>
    <p>Используем cookies и счётчики для аналитики посещений и оценки рекламы. Вы можете разрешить их отдельно или отказаться. Это помогает улучшать сайт и оценивать нашу рекламу.</p>
    <p><a href="/tracking-policy.html" target="_blank" rel="noopener noreferrer">Как используются данные и как отменить согласие</a></p>
    {gpc && <p>Сигнал конфиденциальности вашего браузера отключает отслеживание.</p>}
    {settings && <div className="site-cookie-settings">
      <p>Необходимые — всегда включены для работы сайта</p>
      <label><input type="checkbox" checked={analytics} disabled={gpc} onChange={(e) => setAnalytics(e.target.checked)} /> Аналитика — Lovable и Яндекс Метрика</label>
      <label><input type="checkbox" checked={advertising} disabled={gpc} onChange={(e) => setAdvertising(e.target.checked)} /> Рекламное отслеживание — Авито</label>
    </div>}
    <div className="site-cookie-actions">
      {settings ? <button type="button" onClick={() => save(analytics, advertising)}>Сохранить выбор</button> : <>
        <button type="button" onClick={() => save(false, false)}>Отклонить всё</button>
        <button type="button" onClick={() => save(true, true)}>Принять всё</button>
        <button type="button" className="site-cookie-secondary" onClick={() => { setAnalytics(readChoice("analytics") === "granted"); setAdvertising(readChoice("advertising") === "granted"); setSettings(true); }}>Настроить</button>
      </>}
    </div>
  </section>;
}
