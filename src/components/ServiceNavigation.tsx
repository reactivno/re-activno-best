import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const groups = [
  { to: "/seo", label: "Поисковая оптимизация (SEO)", children: [
    { to: "/seo/water-treatment", label: "Для компаний по водоочистке" },
    { to: "/seo/agro-machinery", label: "Для производителей сельхозтехники и запчастей" },
    { to: "/seo/china-delivery", label: "Для доставки грузов из Китая" },
    { to: "/seo/certification-centers", label: "Для сертификационных центров" },
  ] },
  { to: "/context", label: "Контекстная реклама", children: [
    { to: "/context/landscape-design", label: "Для компаний по ландшафтному дизайну" },
  ] },
  { to: "/development", label: "Разработка сайтов", children: [] },
  { to: "/site-support", label: "Техническое сопровождение сайтов", children: [] },
  { to: "/vnedrenie-bitrix24", label: "Внедрение и сопровождение Битрикс24", children: [] },
  { to: "/cases", label: "Кейсы", children: [
    { to: "/cases?category=development", label: "Кейсы Разработка сайтов" },
    { to: "/cases?category=seo", label: "Кейсы Поисковое продвижение SEO" },
    { to: "/cases?category=context", label: "Кейсы Контекстная реклама" },
  ] },
];

export default function ServiceNavigation() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const { pathname, search } = useLocation();

  useEffect(() => { setOpen(false); setExpanded(null); setHovered(null); }, [pathname, search]);
  useEffect(() => {
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); trigger.current?.focus(); }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("pointerdown", outside); document.removeEventListener("keydown", escape); };
  }, []);

  const hoverTimer = useRef<number>();
  const hoverTo = (to: string | null) => {
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setHovered(to), to ? 120 : 280);
  };
  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);
  const close = () => setOpen(false);
  return <div className="service-navigation" ref={root}>
    <Button ref={trigger} variant="ghost" size="icon" className="service-menu-trigger" aria-label="Меню разделов" aria-expanded={open} aria-controls="service-navigation-panel" onClick={() => { setOpen(!open); setExpanded(null); setHovered(null); }}>
      {open ? <X /> : <Menu />}
    </Button>
    {open && <nav id="service-navigation-panel" className="service-menu-panel" aria-label="Разделы сайта">
      <div className="service-menu-heading"><span>Услуги</span><Button variant="ghost" size="icon" aria-label="Закрыть меню" onClick={() => { close(); trigger.current?.focus(); }}><X /></Button></div>
      {groups.map(group => {
        const revealed = expanded === group.to || hovered === group.to;
        return <div key={group.to} className="service-menu-group" onPointerEnter={event => { if (event.pointerType === "mouse") hoverTo(group.to); }} onPointerLeave={event => { if (event.pointerType === "mouse") hoverTo(null); }}>
          <div className="service-menu-row">
            <NavLink to={group.to} end onClick={close}>{group.label}</NavLink>
            {group.children.length > 0 && <Button variant="ghost" size="icon" aria-label={`Подразделы: ${group.label}`} aria-expanded={revealed} aria-controls={`submenu-${group.to.slice(1)}`} onClick={() => { setHovered(null); setExpanded(revealed ? null : group.to); }}><ChevronDown className={revealed ? "service-chevron-open" : ""} /></Button>}
          </div>
          {group.children.length > 0 && <div id={`submenu-${group.to.slice(1)}`} className="service-menu-children" data-open={revealed} aria-hidden={!revealed}>
            <div className="service-menu-children-inner">{group.children.map(child => {
              const hasQuery = child.to.includes("?");
              return <NavLink
                key={child.to}
                to={child.to}
                onClick={close}
                tabIndex={revealed ? undefined : -1}
                className={({ isActive }) => (hasQuery ? pathname + search === child.to : isActive) ? "active" : ""}
              >{child.label}</NavLink>;
            })}</div>
          </div>}
        </div>;
      })}
      <div className="service-menu-secondary">
        <NavLink to="/articles" onClick={close}>Статьи и блог</NavLink>
        <NavLink to="/contacts" onClick={close}>Контакты</NavLink>
        <NavLink to="/" end onClick={close}>Главная</NavLink>
      </div>
    </nav>}
  </div>;
}