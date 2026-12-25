import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import BitrixForm from './BitrixForm';

const TelegramIcon = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
  </svg>
);

export default function SiteFooter({ removeDots = true }: { removeDots?: boolean }) {
  const [modalOpen, setModalOpen] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);

  
  return (
    <>
      <footer className="site-footer" id="contacts">
        <div className="footer-inner">
          <div>
            <p className="footer-copy">{removeDots ? "© 2026 Re:activno, digital-продвижение, которое окупается" : "© 2026 Re:activno. Digital-продвижение, которое окупается."}</p>
            <p className="footer-address">{removeDots ? "Пенза, улица Красная, 9" : "г. Пенза, ул. Красная, 9"}</p>
            <div className="footer-contacts">
              <a href="tel:+78412461415" className="footer-contact-link">+7 (8412) 46-14-15</a>
              <a href="tel:+79699663348" className="footer-contact-link">+7 (969) 966-33-48</a>
              <a href="mailto:info@re-activno.ru" className="footer-contact-link">info@re-activno.ru</a>
            </div>
            <div className="footer-contacts">
              <p className="footer-copy"><a href="/docs/privacy-policy.pdf" target="_blank" rel="nofollow noreferer noopener">Политика конфиденциальности</a></p>
              <p className="footer-copy"><a href="/docs/user-agreement.pdf" target="_blank" rel="nofollow noreferer noopener">Соглашение об обработке ПД</a></p>
            </div>
          </div>
          <div className="footer-links">
            <button type="button" className="footer-link" onClick={() => window.dispatchEvent(new Event("open-cookie-settings"))}>Настройки cookies</button>
            <Link to="/seo" className="footer-link">Поисковая оптимизация (SEO)</Link>
            <Link to="/context" className="footer-link">Контекст</Link>
            <Link to="/development" className="footer-link">Разработка</Link>
            <Link to="/site-support" className="footer-link">Техническое сопровождение сайтов</Link>
            <Link to="/vnedrenie-bitrix24" className="footer-link">Битрикс24</Link>
            <Link to="/cases" className="footer-link">Кейсы</Link>
            <Link to="/contacts" className="footer-link">Контакты</Link>
            <div className="footer-actions-group">
              <div className="footer-messengers">
                <a href="https://telegram.me/By_Dyapina" target="_blank" rel="noopener noreferrer" className="footer-tg-btn" aria-label="Telegram">
                  <TelegramIcon />
                </a>
                <a href="https://max.ru/u/f9LHodD0cOJb0KkRi0EEVFmUMrYAgYQLqb_5jP3x0uOwbNX6Cspg_RO1UR8" target="_blank" rel="noopener noreferrer" className="footer-tg-btn" aria-label="Max">
                  <svg width="40" height="40" viewBox="0 0 720 720" fill="currentColor"><path d="M350.4,9.6C141.8,20.5,4.1,184.1,12.8,390.4c3.8,90.3,40.1,168,48.7,253.7,2.2,22.2-4.2,49.6,21.4,59.3,31.5,11.9,79.8-8.1,106.2-26.4,9-6.1,17.6-13.2,24.2-22,27.3,18.1,53.2,35.6,85.7,43.4,143.1,34.3,299.9-44.2,369.6-170.3C799.6,291.2,622.5-4.6,350.4,9.6h0ZM269.4,504c-11.3,8.8-22.2,20.8-34.7,27.7-18.1,9.7-23.7-.4-30.5-16.4-21.4-50.9-24-137.6-11.5-190.9,16.8-72.5,72.9-136.3,150-143.1,78-6.9,150.4,32.7,183.1,104.2,72.4,159.1-112.9,316.2-256.4,218.6h0Z"/></svg>
                </a>
              </div>
              <button onClick={ () => setModalOpen(true) } className="footer-cta" type="button">Обсудить проект →</button>
            </div>
          </div>
        </div>
      </footer>
      {/* Modal form */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <motion.div
              ref={modalRef}
              className="modal-card"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25 }}
            >
              <button className="modal-close" onClick={() => setModalOpen(false)} aria-label="Закрыть">✕</button>
              <h3 className="modal-heading">Обсудить <span className="gradient-text">ваш проект</span></h3>
              <p className="modal-subtitle">{removeDots ? "Покажем, где теряются деньги и что реально окупится" : "Покажем, где теряются деньги и что реально окупится."}</p>
              <div className="cta-checklist modal-checklist">
                {["Найдём главное ограничение роста", "Оценим канал по экономике", "Предложим сценарий масштабирования"].map((item, i) => (
                  <div key={i} className="cta-check-item">
                    <svg viewBox="0 0 24 24" fill="none" className="cta-check-svg"><circle cx="12" cy="12" r="10" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.3"/><path d="M8 12L11 15L16 9" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    <span className="cta-check-text">{item}</span>
                  </div>
                ))}
              </div>              
              <BitrixForm src="https://cdn-ru.bitrix24.ru/b2952919/crm/form/loader_150.js" data="inline/150/phobwd"/>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
