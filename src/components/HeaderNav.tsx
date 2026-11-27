import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

export interface PageNavAnchor {
  href: string;
  label: string;
  /** When set, the item navigates to this page instead of scrolling to a section. */
  to?: string;
}

export const MAIN_HEADER_LINKS = [
  { to: "/seo", label: "Поисковая оптимизация", match: (p: string) => p === "/seo" || p.startsWith("/seo/") },
  { to: "/context", label: "Контекстная реклама", match: (p: string) => p === "/context" || p.startsWith("/context/") },
  { to: "/development", label: "Разработка", match: (p: string) => p === "/development" },
  { to: "/site-support", label: "Сопровождение сайтов", match: (p: string) => p === "/site-support" },
  { to: "/vnedrenie-bitrix24", label: "Внедрение Битрикс24", match: (p: string) => p === "/vnedrenie-bitrix24" },
  { to: "/cases", label: "Кейсы", match: (p: string) => p === "/cases" },
] as const;

export function MainHeaderNav() {
  const { pathname } = useLocation();

  const scrollToContacts = () => {
    const el = document.getElementById("contacts");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav className="main-header-nav" aria-label="Основные разделы">
      {MAIN_HEADER_LINKS.map((item) => {
        const active = item.match(pathname);
        return (
          <Link
            key={item.to}
            to={item.to}
            className={`main-header-nav-link${active ? " is-active" : ""}`}
          >
            {item.label}
          </Link>
        );
      })}
      <button
        type="button"
        onClick={scrollToContacts}
        className="main-header-nav-link main-header-nav-btn"
      >
        Контакты
      </button>
    </nav>
  );
}

export function PageSectionTabs({ links }: { links: PageNavAnchor[] }) {
  const scrollLinks = links.filter((l) => !l.to);
  const [activeHref, setActiveHref] = useState<string>(scrollLinks[0]?.href ?? "");

  useEffect(() => {
    setActiveHref(scrollLinks[0]?.href ?? "");
  }, [links]);

  useEffect(() => {
    if (!scrollLinks.length) return;
    const ids = scrollLinks.map((l) => l.href.replace(/^#/, ""));

    const onScroll = () => {
      const offset = 160;
      let current = scrollLinks[0]?.href ?? "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= offset) {
          current = `#${id}`;
        }
      }
      setActiveHref(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [links]);

  if (!links.length) return null;

  const handleClick = (href: string) => {
    const id = href.replace(/^#/, "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveHref(href);
    }
  };

  return (
    <>
      <nav className="page-section-tabs" aria-label="Разделы страницы">
        <div className="page-section-tabs-inner">
          {links.map((link) =>
            link.to ? (
              <Link key={link.href} to={link.to} className="page-section-tab">
                {link.label}
              </Link>
            ) : (
              <button
                key={link.href}
                type="button"
                onClick={() => handleClick(link.href)}
                className={`page-section-tab${activeHref === link.href ? " is-active" : ""}`}
              >
                {link.label}
              </button>
            ),
          )}
        </div>
      </nav>
      <nav className="page-section-index" aria-label="Указатель разделов">
        <div className="psi-rail">
          {links.map((link) =>
            link.to ? (
              <Link key={link.href} to={link.to} className="psi-item">
                <span className="psi-label">{link.label}</span>
                <span className="psi-dot" aria-hidden="true" />
              </Link>
            ) : (
              <button
                key={link.href}
                type="button"
                onClick={() => handleClick(link.href)}
                aria-current={activeHref === link.href ? "true" : undefined}
                className={`psi-item${activeHref === link.href ? " is-active" : ""}`}
              >
                <span className="psi-label">{link.label}</span>
                <span className="psi-dot" aria-hidden="true" />
              </button>
            ),
          )}
        </div>
      </nav>
    </>
  );
}