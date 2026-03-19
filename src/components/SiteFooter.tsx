import { Link } from "react-router-dom";

const TelegramIcon = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
  </svg>
);

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <p className="footer-copy">© 2026 Re:activno. Digital-продвижение, которое окупается.</p>
          <p className="footer-address">г. Пенза, ул. Красная, 9</p>
          <div className="footer-contacts">
            <a href="tel:+78412461415" className="footer-contact-link">+7 (841) 246-14-15</a>
            <a href="mailto:info@re-activno.ru" className="footer-contact-link">info@re-activno.ru</a>
          </div>
        </div>
        <div className="footer-links">
          <Link to="/seo" className="footer-link">SEO</Link>
          <Link to="/context" className="footer-link">Контекст</Link>
          <Link to="/development" className="footer-link">Разработка</Link>
          <Link to="/cases" className="footer-link">Проекты</Link>
          <a href="https://t.me/+79630986135" target="_blank" rel="noopener noreferrer" className="footer-tg-btn" aria-label="Telegram">
            <TelegramIcon />
          </a>
          <a href="https://max.ru/u/f9LHodD0cOJb0KkRi0EEVFmUMrYAgYQLqb_5jP3x0uOwbNX6Cspg_RO1UR8" target="_blank" rel="noopener noreferrer" className="footer-tg-btn" aria-label="Max">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="12"/><text x="12" y="16.5" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#1a1a2e" fontFamily="Arial,sans-serif">M</text></svg>
          </a>
          <a href="#cta" className="footer-cta">Обсудить проект →</a>
        </div>
      </div>
    </footer>
  );
}
