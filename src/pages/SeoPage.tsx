import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { AnimatedSection, StaggerChildren, StaggerItem } from "@/components/AnimatedSection";
import { GlowOrb, FloatingParticles } from "@/components/LightEffects";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import BitrixForm from '@/components/BitrixForm';

/* ─── Reusable SVG Icons ─── */

const CheckSvg = () => (
  <svg viewBox="0 0 24 24" fill="none" className="branded-check-icon">
    <circle cx="12" cy="12" r="10" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.3"/>
    <path d="M8 12L11 15L16 9" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const problemIcons = [
  // Empty inbox
  <svg key="0" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><rect x="14" y="16" width="20" height="16" rx="3" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><path d="M14 22H34" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><circle cx="24" cy="28" r="2" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.4"/></svg>,
  // Money down
  <svg key="1" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><path d="M24 14V34" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round"/><path d="M18 28L24 34L30 28" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="24" cy="20" r="6" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeDasharray="3 3"/></svg>,
  // Single channel
  <svg key="2" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><circle cx="24" cy="20" r="6" stroke="hsl(28,100%,50%)" strokeWidth="2"/><circle cx="14" cy="34" r="3" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.3"/><circle cx="34" cy="34" r="3" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.3"/><line x1="21" y1="25" x2="16" y2="31" stroke="hsl(28,100%,50%)" strokeWidth="1" strokeDasharray="3 3" opacity="0.3"/><line x1="27" y1="25" x2="32" y2="31" stroke="hsl(28,100%,50%)" strokeWidth="1" strokeDasharray="3 3" opacity="0.3"/></svg>,
  // Clipboard checklist
  <svg key="3" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><rect x="16" y="14" width="16" height="20" rx="2" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><line x1="20" y1="20" x2="28" y2="20" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.5"/><line x1="20" y1="24" x2="28" y2="24" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.5"/><line x1="20" y1="28" x2="25" y2="28" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.5"/></svg>,
  // Broken site
  <svg key="4" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><rect x="14" y="14" width="20" height="20" rx="3" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><path d="M14 20H34" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><path d="M20 26L28 30M28 26L20 30" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeLinecap="round" opacity="0.6"/></svg>,
  // Rising bars competitor
  <svg key="5" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><rect x="13" y="28" width="4" height="8" rx="1" fill="hsl(28,100%,50%)" opacity="0.3"/><rect x="20" y="22" width="4" height="14" rx="1" fill="hsl(28,100%,50%)" opacity="0.5"/><rect x="27" y="16" width="4" height="20" rx="1" fill="hsl(28,100%,50%)" opacity="0.7"/><path d="M34 12L36 14L34 16" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><line x1="28" y1="14" x2="36" y2="14" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeLinecap="round"/></svg>,
];

const whyIcons = [
  // No structure
  <svg key="0" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><rect x="14" y="14" width="20" height="20" rx="3" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><path d="M14 22H34" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><path d="M22 14V34" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/></svg>,
  // Tech errors
  <svg key="1" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><path d="M16 16L32 32M32 16L16 32" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round"/><circle cx="24" cy="24" r="10" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeDasharray="4 3"/></svg>,
  // No analytics
  <svg key="2" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><rect x="14" y="30" width="4" height="6" rx="1" fill="hsl(28,100%,50%)" opacity="0.3"/><rect x="21" y="24" width="4" height="12" rx="1" fill="hsl(28,100%,50%)" opacity="0.4"/><rect x="28" y="18" width="4" height="18" rx="1" fill="hsl(28,100%,50%)" opacity="0.3"/><path d="M14 16H36" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.3"/></svg>,
  // Leaking funnel
  <svg key="3" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><path d="M14 14H34L28 24V34L20 34V24L14 14Z" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="30" cy="30" r="1.5" fill="hsl(28,100%,50%)" opacity="0.6"/><circle cx="33" cy="34" r="1" fill="hsl(28,100%,50%)" opacity="0.4"/></svg>,
];

const approachIcons = [
  // Calculator/forecast
  <svg key="calc" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><rect x="14" y="12" width="20" height="24" rx="3" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><rect x="18" y="16" width="12" height="5" rx="1" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.6"/><circle cx="20" cy="26" r="1.5" fill="hsl(28,100%,50%)" opacity="0.5"/><circle cx="24" cy="26" r="1.5" fill="hsl(28,100%,50%)" opacity="0.5"/><circle cx="28" cy="26" r="1.5" fill="hsl(28,100%,50%)" opacity="0.5"/><circle cx="20" cy="31" r="1.5" fill="hsl(28,100%,50%)" opacity="0.5"/><circle cx="24" cy="31" r="1.5" fill="hsl(28,100%,50%)" opacity="0.5"/><circle cx="28" cy="31" r="1.5" fill="hsl(28,100%,50%)" opacity="0.5"/></svg>,
  // Target/diagnostics
  <svg key="0" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><circle cx="24" cy="24" r="14" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeDasharray="4 3"/><circle cx="24" cy="24" r="6" stroke="hsl(28,100%,50%)" strokeWidth="2"/><circle cx="24" cy="24" r="2" fill="hsl(28,100%,50%)"/></svg>,
  // Foundation/build
  <svg key="1" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><rect x="14" y="14" width="20" height="20" rx="3" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><path d="M14 22H34" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><path d="M22 14V34" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/></svg>,
  // Growth chart
  <svg key="2" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><path d="M12 34L18 26L24 30L30 18L36 14" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="36" cy="14" r="2.5" fill="hsl(28,100%,50%)"/></svg>,
];

const deliverableIcons = [
  <svg key="0" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><path d="M14 34L20 26L26 30L34 16" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="34" cy="16" r="2.5" fill="hsl(28,100%,50%)"/></svg>,
  <svg key="1" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><path d="M18 18L30 30M30 18L18 30" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round"/><circle cx="24" cy="24" r="8" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/></svg>,
  <svg key="2" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><rect x="14" y="14" width="20" height="20" rx="3" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><path d="M14 22H34" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><path d="M22 14V34" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/></svg>,
  <svg key="3" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><rect x="16" y="14" width="16" height="20" rx="2" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><line x1="20" y1="20" x2="28" y2="20" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><line x1="20" y1="24" x2="28" y2="24" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><line x1="20" y1="28" x2="25" y2="28" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/></svg>,
  <svg key="4" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><rect x="14" y="30" width="4" height="6" rx="1" fill="hsl(28,100%,50%)" opacity="0.4"/><rect x="21" y="24" width="4" height="12" rx="1" fill="hsl(28,100%,50%)" opacity="0.6"/><rect x="28" y="16" width="4" height="20" rx="1" fill="hsl(28,100%,50%)" opacity="0.8"/></svg>,
  <svg key="5" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><path d="M24 12V24L32 28" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="24" cy="24" r="14" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><circle cx="24" cy="24" r="2" fill="hsl(28,100%,50%)"/></svg>,
  <svg key="6" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><circle cx="20" cy="20" r="5" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><circle cx="28" cy="20" r="5" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><circle cx="24" cy="28" r="5" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><path d="M24 14V34" stroke="hsl(28,100%,50%)" strokeWidth="1" opacity="0.3"/></svg>,
  <svg key="7" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><path d="M16 32L24 16L32 32" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><line x1="19" y1="26" x2="29" y2="26" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeLinecap="round"/><circle cx="24" cy="20" r="2" fill="hsl(28,100%,50%)"/></svg>,
];

const trustIcons = [
  <svg key="0" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><path d="M14 34L20 26L26 30L34 16" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="34" cy="16" r="2.5" fill="hsl(28,100%,50%)"/><line x1="14" y1="14" x2="14" y2="36" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeLinecap="round"/><line x1="14" y1="36" x2="36" y2="36" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeLinecap="round"/></svg>,
  <svg key="1" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><rect x="14" y="14" width="20" height="20" rx="3" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><line x1="14" y1="20" x2="34" y2="20" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><circle cx="24" cy="28" r="4" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><circle cx="24" cy="28" r="1.5" fill="hsl(28,100%,50%)"/></svg>,
  <svg key="2" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><circle cx="24" cy="24" r="14" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeDasharray="4 3"/><circle cx="24" cy="24" r="6" stroke="hsl(28,100%,50%)" strokeWidth="2"/><circle cx="24" cy="24" r="2" fill="hsl(28,100%,50%)"/></svg>,
  <svg key="3" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><circle cx="18" cy="18" r="4" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><circle cx="30" cy="18" r="4" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><circle cx="24" cy="32" r="4" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><line x1="21" y1="20" x2="27" y2="20" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><line x1="20" y1="21" x2="22" y2="29" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><line x1="28" y1="21" x2="26" y2="29" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/></svg>,
  <svg key="4" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><path d="M24 12L30 20H18L24 12Z" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeLinejoin="round"/><rect x="16" y="24" width="16" height="12" rx="2" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><path d="M20 28L22 30L28 26" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
];

/* ─── Data ─── */

const navAnchors = [
  { href: "#problems", label: "Проблемы" },
  { href: "#why", label: "Почему не работает" },
  { href: "#approach", label: "Подход" },
  { href: "#cases", label: "Кейсы" },
  { href: "#faq", label: "FAQ" },
];

const problems = [
  { title: "Лидов мало", desc: "Сайт есть, SEO вроде делается, но заявок почти нет." },
  { title: "Лиды дорогие", desc: "Трафик растёт, но экономика канала не сходится." },
  { title: "Работает только один канал", desc: "Контекст или Авито дают заявки, но для роста этого недостаточно." },
  { title: "Подрядчик делает «по списку»", desc: "Работы ведутся, но роста бизнеса не происходит." },
  { title: "Сайт не приносит клиентов", desc: "Красивый сайт есть, но поисковый трафик не растёт." },
  { title: "Конкуренты растут быстрее", desc: "Они получают заявки из поиска, а ваш сайт остаётся внизу выдачи." },
];

const whyReasons = [
  { title: "Нет структуры под поисковый спрос", desc: "Семантика не превращена в страницы сайта. В результате сайт просто не может ранжироваться." },
  { title: "Сайт технически не готов", desc: "Ошибки индексации, дубли страниц, медленная загрузка, неправильная архитектура каталога." },
  { title: "Нет аналитики", desc: "Невозможно понять: какой трафик приносит заявки и какие страницы работают." },
  { title: "Сайт не конвертирует трафик", desc: "Трафик есть, но посетители не становятся клиентами." },
];

const approachSteps = [
  {
    title: "Расчёт прогноза трафика и юнит-экономики",
    desc: "Перед началом работ мы оцениваем реальный потенциал SEO для вашей ниши. Анализируем поисковый спрос, прогнозируем трафик, заявки и рассчитываем стоимость лида. На основе этих данных строим модель окупаемости SEO.",
    bullets: [
      "Прогноз потенциального трафика из поиска",
      "Прогноз количества заявок и клиентов",
      "Расчёт стоимости лида из SEO",
      "Понимание сроков окупаемости SEO-канала",
    ],
  },
  {
    title: "Диагностика сайта и рынка",
    desc: "Проводим комплексный анализ сайта, конкурентов и поискового спроса. Изучаем структуру сайта, текущий трафик, конверсию и позиции, чтобы определить точки роста и ограничения.",
    bullets: [
      "Понимание потенциала роста SEO-трафика",
      "Анализ конкурентов и их стратегии продвижения",
      "Список ключевых точек роста сайта",
      "Понятную стратегию SEO-развития",
    ],
  },
  {
    title: "Создание SEO-фундамента",
    desc: "Подготавливаем сайт к масштабированию трафика. Исправляем технические ошибки, выстраиваем структуру страниц под поисковый спрос, настраиваем аналитику и усиливаем коммерческие факторы сайта.",
    bullets: [
      "Технически оптимизированный сайт",
      "Правильную структуру страниц под поисковые запросы",
      "Настроенную аналитику и отслеживание заявок",
      "Сайт, готовый к росту трафика и конверсии",
    ],
  },
  {
    title: "Масштабирование трафика и заявок",
    desc: "После подготовки фундамента начинаем развивать сайт как канал привлечения клиентов: расширяем семантику, создаём новые страницы под спрос, усиливаем авторитет сайта и работаем над конверсией.",
    bullets: [
      "Стабильный рост органического трафика",
      "Увеличение количества заявок с сайта",
      "Рост видимости сайта в поиске",
      "SEO как управляемый канал привлечения клиентов",
    ],
  },
];

const deliverables = [
  { title: "SEO-стратегию", desc: "План развития сайта и роста трафика на 6–12 месяцев." },
  { title: "Техническое SEO", desc: "Исправление всех ошибок, которые мешают росту позиций." },
  { title: "Структуру сайта под спрос", desc: "Создаём страницы, которые ищут ваши клиенты." },
  { title: "Контент и страницы", desc: "Категории, услуги, статьи и посадочные страницы." },
  { title: "Аналитику", desc: "Отслеживаем трафик, заявки и эффективность канала." },
  { title: "Рост заявок", desc: "SEO становится управляемым каналом привлечения клиентов." },
  { title: "Прогноз клиентов с SEO", desc: "Сколько клиентов получите с SEO, когда ждать первые заявки и в какие сроки." },
  { title: "Понимание окупаемости", desc: "Через сколько окупятся вложения в SEO — расчёт на основе вашей ниши и юнит-экономики." },
];

const cases = [
  {
    context: "Производитель персональных видеорегистраторов",
    task: "Выйти на 1 место по ВЧ-запросам и обогнать ключевого конкурента в поисковой выдаче.",
    diagnosis: "244 грубые технические ошибки, 220 страниц со смешанным контентом, 2 866 изображений без alt, 52 страницы с noindex, дублирование контента 95–98%.",
    actions: ["Исправили 244 грубые технические ошибки и настроили индексацию", "Добавили alt и title для всех изображений, внедрили микроразметку schema.org", "Оптимизировали метатеги и написали уникальный контент для страниц", "Разместили 135 ссылок и провели работу над поведенческими факторами"],
    result: "Органический трафик вырос на 120% (с 1 529 до 3 370), заявки из SEO — на 82% (с 33 до 60), запросы в ТОП-3 выросли более чем в 2 раза.",
    metrics: { before: "1 529 визитов, 33 заявки, ТОП-3: 12", after: "3 370 визитов, 60 заявок, ТОП-3: 27" },
  },
  {
    context: "Корпоративный мерч и бизнес-подарки (Москва)",
    task: "Остановить спад SEO-трафика, увеличить коммерческий трафик и заявки минимум на 30%.",
    diagnosis: "64 739 грубых технических ошибок, 74 страницы с ошибками 4xx, 67 страниц с одинаковым Title, медленная загрузка на 1С-Битрикс, отсутствие UTM-меток.",
    actions: ["Провели техническую оптимизацию и настроили robots.txt", "Оптимизировали метатеги для 30 страниц разделов и карточек товаров", "Очистили индекс от страниц с 404 и обновили sitemap.xml", "Начали работу с ссылочной массой и внедрили llms.txt"],
    result: "Органический трафик вырос на 26%, заявки из поиска — на 28%, запросы в ТОП-3 выросли на 39 позиций.",
    metrics: { before: "20 837 визитов, 232 заявки, ТОП-3: 156", after: "26 400 визитов, 298 заявок, ТОП-3: 195" },
  },
  {
    context: "Продажа и установка лифтов",
    task: "Вывести сайт с нулевых показателей, обеспечить стабильный поток лидов из SEO.",
    diagnosis: "576 грубых технических ошибок, 143 страницы с noindex, отсутствие robots.txt и sitemap.xml, 407 SEO-ошибок, 144 страницы с одинаковым DESCRIPTION.",
    actions: ["Провели полный аудит и настроили robots.txt, sitemap.xml", "Оптимизировали метатеги для 49 разделов и 92 карточек товаров", "Написали уникальный контент для 16 страниц сайта", "Удалили 40+ страниц с ошибкой 404 и улучшили перелинковку"],
    result: "Рост трафика на 837% (с 312 до 2 923), появились первые 15 заявок из SEO, выход в ТОП-10 по 16 запросам.",
    metrics: { before: "312 визитов, 0 заявок, ТОП-10: 0", after: "2 923 визита, 15 заявок, ТОП-10: 16" },
  },
  {
    context: "Подбор и установка систем очистки воды",
    task: "Вырастить небрендовый трафик, выйти в ТОП-10, начать получать заявки из органического поиска.",
    diagnosis: "6 498 грубых технических ошибок, 6 493 ошибки в HTML-разметке, проблемы с robots.txt и sitemap.xml, 262 точных дубля страниц, 1 233 страницы с похожим текстом.",
    actions: ["Доработали robots.txt и актуализировали sitemap.xml", "Оптимизировали метатеги для 38 страниц сайта", "Доработали контент для 7 страниц и дополнили семантическое ядро", "Сформировали ссылочную массу (91 ссылка) и провели работу с ПФ"],
    result: "Рост трафика с 0 до 1 287 посетителей, появились первые 16 заявок из SEO, выход в ТОП-10 по 30 запросам.",
    metrics: { before: "0 визитов, 0 заявок, ТОП-10: 0", after: "1 287 визитов, 16 заявок, ТОП-10: 30" },
  },
  {
    context: "Запчасти для сельскохозяйственной техники",
    task: "Построить стабильный поток заявок из органического поиска при самописной CMS без поддержки разработчика.",
    diagnosis: "Самописная CMS без документации, отсутствие поддержки разработчика, проблемы с Google reCAPTCHA, отсутствие интеграции с Яндекс.Товарами.",
    actions: ["Сформировали ссылочную массу и запустили социальные сигналы", "Очистили индекс от дублей и актуализировали sitemap.xml", "Исправили reCAPTCHA и разработали скрипт для Яндекс.Товаров", "Создали бекап сервера и адаптировали сайт под маркетплейсы"],
    result: "Рост трафика в 18,7 раз (с 193 до 3 612), заявки выросли в 25 раз (с 6 до 150), ТОП-10 расширился на 91 позицию.",
    metrics: { before: "193 визита, 6 заявок, ТОП-10: 16", after: "3 612 визитов, 150 заявок, ТОП-10: 107" },
  },
  {
    context: "Премиум-бренд медицинской одежды",
    task: "Увеличить трафик и заявки, удержать позиции в ТОП-3 на минимальном тарифе поддержки.",
    diagnosis: "1 918 критических ошибок и 83 560 предупреждений, каталог через GET-параметры, отсутствие robots.txt и sitemap.xml, 319 страниц с дублирующимися TITLE.",
    actions: ["Устранили критические ошибки 4xx и оптимизировали мета-теги для 130+ страниц", "Уникализировали дублирующиеся DESCRIPTION, внедрили микроразметку", "Усилили ссылочный вес посадочных страниц и оптимизировали навигацию", "Запустили мониторинг и еженедельный контроль позиций"],
    result: "Рост трафика на 44% (с 23 200 до 33 500), заявки выросли более чем в 2 раза (с 190 до 401), +56 запросов в ТОП-3.",
    metrics: { before: "23 200 визитов, 190 заявок, ТОП-3: 175", after: "33 500 визитов, 401 заявка, ТОП-3: 231" },
  },
  {
    context: "Интернет-магазин газового оборудования",
    task: "Увеличить трафик из поиска и превратить сайт в полноценный канал продаж.",
    diagnosis: "Структура каталога недостаточно глубокая, часть целевых запросов без посадочных страниц, проседала скорость загрузки и конверсия на этапе оформления заказа.",
    actions: ["Собрали семантическое ядро на 3 351 ключевую фразу", "Перестроили посадочные страницы каталога под реальные сценарии поиска", "Загрузили товарный фид для Яндекс Вебмастера", "Переработали интерфейс оформления заказа и ускорили загрузку страниц"],
    result: "Органический трафик вырос на 275%, онлайн-продажи — в 4 раза, в ТОП-10 дополнительно вышло 956 запросов.",
    metrics: { before: "1 800 визитов, 45 заявок, ТОП-3: 38", after: "6 750 визитов, 180 заявок, ТОП-3: 994" },
  },
  {
    context: "Интернет-магазин автосвета и тюнинга",
    task: "Увеличить трафик из поиска и удвоить конверсию сайта.",
    diagnosis: "Слабая SEO-проработка страниц, медленная загрузка, недостаточно сильная коммерческая упаковка. Сайт не добирал ни по позициям, ни по заявкам.",
    actions: ["Собрали семантическое ядро на 1 000+ запросов", "Переписали тексты, заголовки и SEO-элементы страниц", "Ускорили загрузку страниц и усилили оформление заказа", "Провели работу с конверсионными точками на сайте"],
    result: "Трафик вырос на 400%, конверсия увеличилась с 2% до 4%, в ТОП-5 дополнительно вышло 158 запросов.",
    metrics: { before: "1 200 визитов, 24 заявки, ТОП-3: 15", after: "4 800 визитов, 96 заявок, ТОП-3: 173" },
  },
  {
    context: "Розничная сеть табачной продукции",
    task: "Выстроить SEO как основной источник клиентов в нише без контекстной рекламы.",
    diagnosis: "Яндекс Директ не пропускал рекламу по тематике, технические проблемы на сайте, слабая проработка контента под поисковый спрос.",
    actions: ["Собрали семантическое ядро на 3 315 запросов", "Почистили сайт от битых ссылок, настроили редиректы и SSL", "Оптимизировали контент под целевые ключевые запросы", "Запустили развитие блога под информационные запросы"],
    result: "Органический трафик вырос на 179%, позиции в ТОП-50 выросли на 69%. SEO стало ключевым каналом привлечения.",
    metrics: { before: "1 635 визитов, 28 заявок, ТОП-3: 9", after: "4 568 визитов, 84 заявки, ТОП-3: 67" },
  },
  {
    context: "Производитель протезов",
    task: "Построить стабильный канал заявок из SEO и снизить зависимость от неокупаемой рекламы.",
    diagnosis: "Нет стабильного канала продаж, Директ перестал окупаться, сайт не закрывал весь спрос и был ограничен по структуре.",
    actions: ["Просчитали экономику проекта и зафиксировали KPI", "Пересобрали структуру сайта под всю релевантную семантику", "Подготовили уникальные тексты и метатеги на все ключевые страницы", "Сформировали ссылочную массу 200+ ссылок"],
    result: "Трафик вырос на 204%, конверсия — с 3,3% до 4,5%, запросы в ТОП-10 выросли на 266%, видимость — на 999%.",
    metrics: { before: "950 визитов, 31 заявка, ТОП-3: 12", after: "2 900 визитов, 130 заявок, ТОП-3: 98" },
  },
  {
    context: "Мебельная фабрика",
    task: "Вывести новый сайт в поиск с нуля и начать получать обращения от оптовых клиентов.",
    diagnosis: "Новый сайт на новом домене без накопленной видимости и поискового трафика. Поисковый канал фактически отсутствовал.",
    actions: ["Собрали семантическое ядро на ~1 000 запросов", "Провели технический SEO-аудит: устранили дубли, настроили canonical", "Оптимизировали метатеги и заголовки страниц", "Улучшили карточки продукции с точки зрения конверсии"],
    result: "Трафик вырос с 0 до 3 800 визитов в месяц, 17 запросов в ТОП-5 и 28 в ТОП-10 Яндекса.",
    metrics: { before: "0 визитов, 0 заявок, ТОП-3: 0", after: "3 800 визитов, 95 заявок, ТОП-3: 74" },
  },
  {
    context: "Официальный сайт санатория",
    task: "Увеличить поисковый трафик, количество обращений и усилить узнаваемость бренда.",
    diagnosis: "Сайт имел потенциал по брендовому и коммерческому спросу, но не добирал охват. Спрос сезонный и конкурентный.",
    actions: ["Собрали семантическое ядро на ~1 000 запросов", "Провели технический SEO-аудит: устранили дубли, настроили canonical", "Оптимизировали метатеги и ускорили загрузку страниц", "Написали тексты на продвигаемые страницы по медицинским направлениям"],
    result: "Органический трафик вырос на 71% — с 1 400 до 2 400 визитов, 205 запросов в ТОП-5, 220 в ТОП-10.",
    metrics: { before: "1 400 визитов, ТОП-3: 0", after: "2 400 визитов, ТОП-3: 205" },
  },
];

const forWhom = [
  { title: "Производственным компаниям", desc: "Чтобы получать заявки из поиска и не зависеть только от выставок." },
  { title: "E-commerce", desc: "Чтобы увеличивать продажи через категории и карточки товаров." },
  { title: "Сфера услуг", desc: "Чтобы получать стабильный поток заявок." },
];

const trustReasons = [
  { title: "Сначала считаем экономику", desc: "Перед запуском оцениваем потенциал SEO." },
  { title: "Делаем сайт под SEO", desc: "Мы не только продвигаем, но и дорабатываем сайт." },
  { title: "Работаем на результат", desc: "Фокус на заявках и продажах, а не только на позициях." },
  { title: "Прозрачная аналитика", desc: "Клиент понимает, какой результат приносит SEO." },
  { title: "Даём гарантии в договоре", desc: "Бонусную часть оплачиваете только если SEO приносит целевые лиды и продажи." },
];

const workFormat = [
  { period: "1 месяц", desc: "Диагностика, стратегия, технические работы." },
  { period: "2–4 месяц", desc: "Рост трафика и запуск новых страниц." },
  { period: "4–6 месяц", desc: "Рост позиций и увеличение заявок." },
];

const faqData = [
  { q: "Почему наши клиенты говорят, что заказать SEO у нас дешевле, чем не делать его?", a: "Потому что дешево = нерабочее. Мы экономим вам 300 000–500 000 ₽ в год за счёт точного трафика и аналитики. Наша цена окупается уже в первые 3–4 месяца работы." },
  { q: "Почему именно вы, а не другие агентства?", a: "Мы не обещаем «позиции». Мы считаем деньги. И работаем с производствами по всей России — знаем ваш рынок, конкурентов и специфику продвижения по РФ." },
  { q: "Когда будут первые результаты?", a: "Первые заявки — через 2–3 месяца. Стабильный поток лидов — через 4–6 месяцев. SEO — это не быстрая реклама, но эффект накапливается и работает долгосрочно." },
  { q: "Что, если не будет результата?", a: "С 4 месяца работы мы переходим на оплату за фактические лиды. Получили 50 заявок — платите за 50. Получили 10 — за 10. Нет лидов — нет оплаты. Это наша гарантия результата." },
  { q: "Сколько времени займёт продвижение?", a: "SEO — долгосрочная стратегия. Минимальный срок работы — 6 месяцев. Оптимальный — 12 месяцев. За это время мы выведем вас в ТОП и настроим стабильный поток клиентов." },
  { q: "Можно ли совмещать SEO с контекстной рекламой?", a: "Не только можно, но и нужно! SEO даёт качественный долгосрочный трафик, а реклама — быстрые результаты. Вместе они дают синергетический эффект и максимальную прибыль." },
  { q: "Что входит в стоимость продвижения?", a: "Полный комплекс: технический аудит, устранение ошибок, оптимизация контента, наращивание ссылочной массы, аналитика и отчёты. Никаких скрытых платежей — всё прозрачно." },
  { q: "Работаете ли вы с конкурентными нишами?", a: "Да, у нас есть опыт работы в самых конкурентных сферах: медицина, юриспруденция, строительство, автобизнес. Конкуренция — это вызов, который мы принимаем." },
];

/* ─── Roadmap helpers (same as main page) ─── */

function ScrollDrawnLine() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start center", "end center"] });
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <div ref={containerRef} className="roadmap-scroll-line-container">
      <svg className="roadmap-scroll-svg" preserveAspectRatio="none" viewBox="0 0 4 100" fill="none">
        <line x1="2" y1="0" x2="2" y2="100" stroke="hsl(28,100%,50%)" strokeWidth="0.5" opacity="0.15" />
        <motion.line x1="2" y1="0" x2="2" y2="100" stroke="hsl(28,100%,50%)" strokeWidth="1.5" style={{ pathLength }} strokeLinecap="round" />
      </svg>
      <motion.div className="roadmap-scroll-dot" style={{ top: useTransform(scrollYProgress, [0, 1], ["0%", "100%"]) }} />
    </div>
  );
}

function RoadmapStep({ step, index }: { step: typeof approachSteps[0]; index: number; }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, x: -30 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: index * 0.12 }} className="roadmap-step">
      <div className="roadmap-rail">
        <motion.div className="roadmap-circle" initial={{ scale: 0 }} animate={isInView ? { scale: 1 } : {}} transition={{ duration: 0.4, delay: index * 0.12 + 0.1, type: "spring" }}>
          <div className="roadmap-step-icon">{approachIcons[index]}</div>
        </motion.div>
      </div>
      <div className="roadmap-content">
        <div className="glass-card card-padding">
          <div className="roadmap-step-number">0{index}</div>
          <h3 className="roadmap-card-title">{step.title}</h3>
          <p className="roadmap-card-desc">{step.desc}</p>
          <p className="roadmap-card-result" style={{ marginBottom: "0.5rem" }}>Вы получаете:</p>
          <ul className="checklist" style={{ marginTop: 0 }}>
            {step.bullets.map((b, i) => (
              <li key={i} className="checklist-item">
                <span className="checklist-icon-svg">
                  <svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.3"/><path d="M8 12L11 15L16 9" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Cases carousel helpers (same as main page) ─── */

function CaseCard({ c, index }: { c: typeof cases[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: index * 0.08 }} className="glass-card case-card case-carousel-card">
      <div className="card-padding">
        <div className="case-header">
          <span className="case-label">Кейс {index + 1}</span>
          <div className="case-divider" />
        </div>
        <h3 className="case-title">{c.context}</h3>
        <p className="case-task">{c.task}</p>
        <div style={{ marginBottom: "1.25rem" }}>
          <p className="case-block-label">Что обнаружили:</p>
          <p className="case-task">{c.diagnosis}</p>
        </div>
        <div style={{ marginBottom: "1.25rem" }}>
          <p className="case-block-label" style={{ marginBottom: "0.5rem" }}>Что сделали:</p>
          <ul className="case-actions-list">
            {c.actions.map((a, i) => (
              <li key={i} className="case-action">
                <span className="case-action-arrow">→</span>
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="metrics-grid">
          <div className="metric-before">
            <p className="metric-label metric-label-before">Было</p>
            <p className="metric-value">{c.metrics.before}</p>
          </div>
          <div className="metric-after">
            <p className="metric-label metric-label-after">Стало</p>
            <p className="metric-value">{c.metrics.after}</p>
          </div>
        </div>
        <div className="case-result-box">
          <p className="case-block-label">Результат:</p>
          <p className="case-result-text">{c.result}</p>
        </div>
      </div>
    </motion.div>
  );
}

const NavArrows = ({ trackRef }: { trackRef: React.RefObject<HTMLDivElement> }) => {
  const scroll = (dir: "left" | "right") => {
    const el = trackRef.current;
    if (!el) return;
    const cardWidth = el.querySelector(".case-carousel-card")?.clientWidth || el.clientWidth * 0.3;
    const step = cardWidth + 24;
    if (dir === "right") {
      if (el.scrollLeft >= el.scrollWidth - el.clientWidth - 20) el.scrollTo({ left: 0, behavior: "smooth" });
      else el.scrollBy({ left: step, behavior: "smooth" });
    } else {
      if (el.scrollLeft < 20) el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
      else el.scrollBy({ left: -step, behavior: "smooth" });
    }
  };
  return (
    <div className="cases-nav-arrows">
      <button className="cases-arrow" onClick={() => scroll("left")} aria-label="Назад">←</button>
      <button className="cases-arrow" onClick={() => scroll("right")} aria-label="Вперёд">→</button>
    </div>
  );
};

/* ─── Hero bullets (same as main page feature cards) ─── */

const heroBullets = [
  "Рассчитываем, сколько заявок может приносить SEO",
  "Находим, где сайт теряет трафик и клиентов",
  "Дорабатываем сайт под SEO и конверсию",
  "Настраиваем аналитику и управляем ростом",
];

const heroBulletIcons = [
  <svg key="0" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.3"/><path d="M8 16L12 8L16 16" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><line x1="9.5" y1="13" x2="14.5" y2="13" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeLinecap="round"/></svg>,
  <svg key="1" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.3"/><path d="M7 17L10 10L14 14L17 7" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><circle cx="17" cy="7" r="1.5" fill="hsl(28,100%,50%)"/></svg>,
  <svg key="2" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.3"/><rect x="8" y="8" width="8" height="8" rx="2" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><circle cx="12" cy="12" r="2" fill="hsl(28,100%,50%)"/></svg>,
  <svg key="3" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.3"/><rect x="7" y="14" width="3" height="4" rx="0.5" fill="hsl(28,100%,50%)" opacity="0.4"/><rect x="11" y="11" width="3" height="7" rx="0.5" fill="hsl(28,100%,50%)" opacity="0.6"/><rect x="15" y="8" width="3" height="10" rx="0.5" fill="hsl(28,100%,50%)" opacity="0.8"/></svg>,
];

/* ─── Component ─── */

const SeoPage = () => {
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({ name: "", phone: "", site: "" });
  const [formSent, setFormSent] = useState(false);
  const casesTrackRef = useRef<HTMLDivElement>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.title = "Поисковая оптимизация (SEO), которая приносит заявки и продажи | Re:activno";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", "Поисковая оптимизация (SEO) как канал продаж для производства, e-commerce и компаний услуг. Считаем экономику, строим стратегию роста, приводим заявки.");
  }, []);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
      if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
        // setModalOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };


  return (
    <div className="page-wrapper seo-page">
      <SiteHeader variant="seo" navLinks={navAnchors} />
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
              <h3 className="modal-heading">Получите диагностику SEO <span className="gradient-text">и план роста</span></h3>
              <div className="cta-checklist modal-checklist">
                {["Потенциал SEO в вашей нише", "Главное ограничение роста", "План развития канала"].map((item, i) => (
                  <div key={i} className="cta-check-item">
                    <svg viewBox="0 0 24 24" fill="none" className="cta-check-svg"><circle cx="12" cy="12" r="10" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.3"/><path d="M8 12L11 15L16 9" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    <span className="cta-check-text">{item}</span>
                  </div>
                ))}
              </div>              
              <BitrixForm src="https://cdn-ru.bitrix24.ru/b2952919/crm/form/loader_128.js" data="inline/128/gw8kwn"/>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* ── 1. Hero ── */}
        <section className="seo-hero section-padding section-relative" id="hero">
          <GlowOrb color="28 100% 50%" size={800} position="center-right" />
          <div className="section-inner">
            <AnimatedSection>
              <div className="section-label">
                <div className="section-label-line" />
                <span className="section-label-text">Поисковая оптимизация (SEO)</span>
              </div>
            </AnimatedSection>
            <AnimatedSection>
              <h1 className="seo-hero-title">
                Поисковая оптимизация (SEO), которая приносит <span className="gradient-text">заявки и продажи</span>
              </h1>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <p className="text-sub" style={{ marginBottom: "2rem", maxWidth: "52rem" }}>
                Выстраиваем SEO как канал продаж для производства, e-commerce и компаний услуг.
                Сначала считаем экономику и потенциал спроса, потом строим стратегию роста.
              </p>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <div className="hero-features-grid" style={{ marginBottom: "2rem" }}>
                {heroBullets.map((b, i) => (
                  <motion.div key={i} className="hero-feature-card" whileHover={{ y: -4, borderColor: "hsl(28, 100%, 50%)" }}>
                    <span className="hero-feature-icon-svg">{heroBulletIcons[i]}</span>
                    <p className="hero-feature-text">{b}</p>
                  </motion.div>
                ))}
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.3}>
              <div className="hero-cta-group">
                <motion.button onClick={() => { setModalOpen(true); }} className="btn-primary" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                  Получить диагностику SEO и план роста <span className="animate-bounce-arrow">→</span>
                </motion.button>
                <p className="text-muted" style={{ fontSize: "0.9rem", lineHeight: 1.7, maxWidth: "28rem" }}>
                  Покажем: есть ли потенциал SEO в вашей нише, что мешает получать заявки сейчас и какие шаги дадут рост.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* ── 2. Узнавание проблемы ── */}
        <section className="section-padding section-alt-bg section-relative" id="problems">
          <GlowOrb color="28 100% 50%" size={600} position="top-right" />
          <div className="section-inner">
            <AnimatedSection>
              <div className="section-label">
                <div className="section-label-line" />
                <span className="section-label-text">Узнаёте себя?</span>
              </div>
            </AnimatedSection>
            <AnimatedSection>
              <h2 className="heading-lg">Если у вас так — SEO <span className="gradient-text">не будет приносить заявки</span></h2>
            </AnimatedSection>
            <StaggerChildren className="grid-2col">
              {problems.map((p, i) => (
                <StaggerItem key={i}>
                  <div className="icon-card">
                    <div className="problem-icon-svg">{problemIcons[i]}</div>
                    <h3 className="icon-card-title">{p.title}</h3>
                    <p className="icon-card-desc">{p.desc}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerChildren>
            <AnimatedSection delay={0.3}>
              <p className="problems-footer">Знакомо? Тогда проблема не в SEO — а в подходе.</p>
            </AnimatedSection>
          </div>
        </section>

        {/* ── 3. Почему SEO не работает ── */}
        <section className="section-padding section-relative" id="why">
          <GlowOrb color="230 70% 50%" size={500} position="center-left" />
          <div className="section-inner">
            <AnimatedSection>
              <div className="section-label">
                <div className="section-label-line" />
                <span className="section-label-text">Почему не работает</span>
              </div>
            </AnimatedSection>
            <AnimatedSection>
              <h2 className="heading-lg">В большинстве случаев <span className="gradient-text">проблема не в SEO</span></h2>
              <p className="text-sub" style={{ marginBottom: "2.5rem" }}>Рост трафика и заявок блокируют фундаментальные ошибки.</p>
            </AnimatedSection>
            <StaggerChildren className="grid-2col">
              {whyReasons.map((r, i) => (
                <StaggerItem key={i}>
                  <div className="icon-card">
                    <div className="problem-icon-svg">{whyIcons[i]}</div>
                    <h3 className="icon-card-title">{r.title}</h3>
                    <p className="icon-card-desc">{r.desc}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerChildren>
            <AnimatedSection delay={0.3}>
              <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
                <motion.button onClick={() => scrollTo("cta-final")} className="btn-primary" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                  Получить диагностику SEO <span className="animate-bounce-arrow">→</span>
                </motion.button>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* ── 4. Наш подход (Roadmap) ── */}
        <section className="section-padding section-alt-bg section-relative" id="approach">
          <GlowOrb color="28 100% 50%" size={600} position="center-right" />
          <div className="section-inner">
            <AnimatedSection>
              <div className="section-label">
                <div className="section-label-line" />
                <span className="section-label-text">Наш подход</span>
              </div>
            </AnimatedSection>
            <AnimatedSection>
              <h2 className="heading-lg">Как мы строим SEO, которое <span className="gradient-text">приносит продажи</span></h2>
            </AnimatedSection>
            <div className="roadmap-wrapper" style={{ marginTop: "2.5rem" }}>
              <ScrollDrawnLine />
              <div className="roadmap-steps-list">
                {approachSteps.map((step, i) => (
                  <RoadmapStep key={i} step={step} index={i} />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── 5. Что получает клиент ── */}
        <section className="section-padding section-relative">
          <GlowOrb color="230 70% 50%" size={500} position="center-left" />
          <div className="section-inner">
            <AnimatedSection>
              <div className="section-label">
                <div className="section-label-line" />
                <span className="section-label-text">Результат</span>
              </div>
            </AnimatedSection>
            <AnimatedSection>
              <h2 className="heading-lg">Что вы получаете <span className="gradient-text">в работе с нами</span></h2>
            </AnimatedSection>
            <StaggerChildren className="grid-3col">
              {deliverables.map((d, i) => (
                <StaggerItem key={i}>
                  <div className="icon-card">
                    <div className="problem-icon-svg">{deliverableIcons[i]}</div>
                    <h3 className="icon-card-title">{d.title}</h3>
                    <p className="icon-card-desc">{d.desc}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerChildren>
          </div>
        </section>

        {/* ── 6. Кейсы (Carousel like main page) ── */}
        <section className="section-padding section-alt-bg section-relative" id="cases">
          <GlowOrb color="28 100% 50%" size={500} position="top-left" />
          <div className="section-inner">
            <AnimatedSection>
              <div className="section-label">
                <div className="section-label-line" />
                <span className="section-label-text">Кейсы</span>
              </div>
            </AnimatedSection>
            <AnimatedSection>
              <div className="cases-header-row">
                <h2 className="heading-lg">Результаты <span className="gradient-text">клиентов</span></h2>
                <NavArrows trackRef={casesTrackRef} />
              </div>
            </AnimatedSection>
            <div className="cases-carousel-track" ref={casesTrackRef}>
              {cases.map((c, i) => (
                <CaseCard key={i} c={c} index={i} />
              ))}
            </div>
            <div className="cases-bottom-arrows">
              <NavArrows trackRef={casesTrackRef} />
            </div>
          </div>
        </section>

        {/* ── 7. Для кого подходит ── */}
        <section className="section-padding section-relative">
          <GlowOrb color="230 70% 50%" size={400} position="bottom-right" />
          <div className="section-inner">
            <AnimatedSection>
              <div className="section-label">
                <div className="section-label-line" />
                <span className="section-label-text">Для кого</span>
              </div>
            </AnimatedSection>
            <AnimatedSection>
              <h2 className="heading-lg">Кому подходит <span className="gradient-text">наше SEO</span></h2>
              <p className="text-sub" style={{ marginBottom: "1.5rem" }}>Лучше всего работаем с компаниями, которым нужен рост через поисковый трафик:</p>
            </AnimatedSection>
            <StaggerChildren className="grid-3col">
              {forWhom.map((f, i) => (
                <StaggerItem key={i}>
                  <div className="glass-card card-padding">
                    <div className="card-row">
                      <CheckSvg />
                      <div>
                        <h3 className="cause-title">{f.title}</h3>
                        <p className="text-body text-muted">{f.desc}</p>
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerChildren>
            <AnimatedSection delay={0.3}>
              <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
                <motion.button onClick={() => scrollTo("cta-final")} className="btn-primary" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                  Обсудить ваш проект <span className="animate-bounce-arrow">→</span>
                </motion.button>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* ── 8. Почему нам доверяют ── */}
        <section className="section-padding section-alt-bg section-relative">
          <GlowOrb color="230 70% 50%" size={500} position="center-right" />
          <div className="section-inner">
            <AnimatedSection>
              <div className="section-label">
                <div className="section-label-line" />
                <span className="section-label-text">Почему мы</span>
              </div>
            </AnimatedSection>
            <AnimatedSection>
              <h2 className="heading-lg">Почему компании <span className="gradient-text">выбирают нас</span></h2>
            </AnimatedSection>
            <StaggerChildren className="grid-2col">
              {trustReasons.map((t, i) => (
                <StaggerItem key={i}>
                  <div className="icon-card">
                    <div className="problem-icon-svg">{trustIcons[i]}</div>
                    <h3 className="icon-card-title">{t.title}</h3>
                    <p className="icon-card-desc">{t.desc}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerChildren>
          </div>
        </section>

        {/* ── 10. FAQ ── */}
        <section className="section-padding section-alt-bg section-relative" id="faq">
          <GlowOrb color="230 70% 50%" size={400} position="bottom-left" />
          <div className="section-inner" style={{ maxWidth: "48rem" }}>
            <AnimatedSection>
              <div className="section-label">
                <div className="section-label-line" />
                <span className="section-label-text">FAQ</span>
              </div>
              <h2 className="heading-lg">Частые <span className="gradient-text">вопросы</span></h2>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <Accordion type="single" collapsible className="stack stack-4">
                {faqData.map((f, i) => (
                  <AccordionItem key={i} value={`faq-${i}`} className="glass-card" style={{ borderRadius: "1rem", overflow: "hidden", border: "1px solid hsl(var(--border) / 0.6)" }}>
                    <AccordionTrigger className="px-6 py-5 hover:no-underline" style={{ fontSize: "1.05rem", fontWeight: 600 }}>
                      {f.q}
                    </AccordionTrigger>
                    <AccordionContent className="px-6 pb-5">
                      <p className="text-muted" style={{ lineHeight: 1.7 }}>{f.a}</p>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </AnimatedSection>
          </div>
        </section>

        {/* ── 11. Финальный CTA ── */}
        <section className="section-padding section-relative" id="cta-final">
          <GlowOrb color="28 100% 50%" size={700} position="center" />
          <FloatingParticles count={15} color="230 80% 60%" />
          <div className="section-inner" style={{ maxWidth: "48rem", textAlign: "center" }}>
            <AnimatedSection>
              <div className="section-label" style={{ justifyContent: "center" }}>
                <div className="section-label-line" />
                <span className="section-label-text">Следующий шаг</span>
                <div className="section-label-line" />
              </div>
            </AnimatedSection>
            <AnimatedSection>
              <h2 className="heading-lg">Получите диагностику SEO <span className="gradient-text">и план роста</span></h2>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <div className="cta-checklist" style={{ textAlign: "left", display: "inline-block", marginBottom: "2.5rem" }}>
                {["Потенциал SEO в вашей нише", "Главное ограничение роста", "План развития канала"].map((item, i) => (
                  <div key={i} className="cta-check-item">
                    <svg viewBox="0 0 24 24" fill="none" className="cta-check-svg"><circle cx="12" cy="12" r="10" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.3"/><path d="M8 12L11 15L16 9" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    <span className="cta-check-text">{item}</span>
                  </div>
                ))}
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>              
              <div className="glass-card card-padding">
                <BitrixForm src="https://cdn-ru.bitrix24.ru/b2952919/crm/form/loader_128.js" data="inline/128/gw8kwn" />
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.3}>
              <div className="cta-contacts" style={{ marginTop: "2rem" }}>
                <a href="tel:+78412461415" className="cta-contact-item">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                  <span>+7 (841) 246-14-15</span>
                </a>
                <a href="mailto:info@re-activno.ru" className="cta-contact-item">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                  <span>info@re-activno.ru</span>
                </a>
                <div className="cta-contact-item">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                  <span>г. Пенза, ул. Красная, 9</span>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>
      </main>

      <SiteFooter />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Service",
        name: "SEO-продвижение",
        provider: {
          "@type": "Organization",
          name: "Re:activno",
          url: "https://re-activno.ru/seo",
        },
        description: "SEO-продвижение для производства, e-commerce и компаний услуг. Выстраиваем SEO как канал продаж с прогнозируемой прибылью.",
        areaServed: "RU",
      }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqData.map(f => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }) }} />
    </div>
  );
};

export default SeoPage;
