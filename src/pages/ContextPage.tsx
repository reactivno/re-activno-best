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

/* ─── SVG Icons ─── */

const CheckSvg = () => (
  <svg viewBox="0 0 24 24" fill="none" className="branded-check-icon">
    <circle cx="12" cy="12" r="10" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.3"/>
    <path d="M8 12L11 15L16 9" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const problemIcons = [
  // Click no leads
  <svg key="0" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><path d="M18 20L24 14L30 20" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M24 14V30" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round"/><path d="M18 34H30" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeLinecap="round" opacity="0.4"/></svg>,
  // Expensive leads
  <svg key="1" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><path d="M24 14V34" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round"/><path d="M18 28L24 34L30 28" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="24" cy="20" r="6" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeDasharray="3 3"/></svg>,
  // Wasted budget
  <svg key="2" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><path d="M14 14H34L28 24V34L20 34V24L14 14Z" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="30" cy="30" r="1.5" fill="hsl(28,100%,50%)" opacity="0.6"/><circle cx="33" cy="34" r="1" fill="hsl(28,100%,50%)" opacity="0.4"/></svg>,
  // Unstable
  <svg key="3" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><path d="M12 30L18 20L24 28L30 16L36 24" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  // No analytics
  <svg key="4" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><rect x="14" y="30" width="4" height="6" rx="1" fill="hsl(28,100%,50%)" opacity="0.3"/><rect x="21" y="24" width="4" height="12" rx="1" fill="hsl(28,100%,50%)" opacity="0.4"/><rect x="28" y="18" width="4" height="18" rx="1" fill="hsl(28,100%,50%)" opacity="0.3"/><path d="M14 16H36" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.3"/></svg>,
  // Formal contractor
  <svg key="5" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><rect x="16" y="14" width="16" height="20" rx="2" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><line x1="20" y1="20" x2="28" y2="20" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.5"/><line x1="20" y1="24" x2="28" y2="24" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.5"/><line x1="20" y1="28" x2="25" y2="28" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.5"/></svg>,
];

const whyIcons = [
  // Bad structure
  <svg key="0" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><rect x="14" y="14" width="20" height="20" rx="3" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><path d="M14 22H34" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><path d="M22 14V34" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/></svg>,
  // No minus words
  <svg key="1" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><path d="M16 24H32" stroke="hsl(28,100%,50%)" strokeWidth="3" strokeLinecap="round"/><circle cx="24" cy="24" r="10" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeDasharray="4 3"/></svg>,
  // Site doesn't convert
  <svg key="2" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><rect x="14" y="14" width="20" height="20" rx="3" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><path d="M14 20H34" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><path d="M20 26L28 30M28 26L20 30" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeLinecap="round" opacity="0.6"/></svg>,
  // No analytics
  <svg key="3" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><rect x="14" y="30" width="4" height="6" rx="1" fill="hsl(28,100%,50%)" opacity="0.3"/><rect x="21" y="24" width="4" height="12" rx="1" fill="hsl(28,100%,50%)" opacity="0.4"/><rect x="28" y="18" width="4" height="18" rx="1" fill="hsl(28,100%,50%)" opacity="0.3"/><path d="M14 16H36" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.3"/></svg>,
  // No scaling strategy
  <svg key="4" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><path d="M14 34L20 26L26 30L34 16" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M14 34H34" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeLinecap="round" opacity="0.3"/><circle cx="34" cy="16" r="2.5" fill="hsl(28,100%,50%)" opacity="0.4"/></svg>,
];

const approachIcons = [
  // Target/diagnostics
  <svg key="0" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><circle cx="24" cy="24" r="14" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeDasharray="4 3"/><circle cx="24" cy="24" r="6" stroke="hsl(28,100%,50%)" strokeWidth="2"/><circle cx="24" cy="24" r="2" fill="hsl(28,100%,50%)"/></svg>,
  // Settings
  <svg key="1" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><circle cx="24" cy="24" r="8" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><path d="M24 12V16M24 32V36M12 24H16M32 24H36M15.5 15.5L18.3 18.3M29.7 29.7L32.5 32.5M32.5 15.5L29.7 18.3M18.3 29.7L15.5 32.5" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeLinecap="round"/></svg>,
  // Analytics
  <svg key="2" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><rect x="14" y="30" width="4" height="6" rx="1" fill="hsl(28,100%,50%)" opacity="0.4"/><rect x="21" y="24" width="4" height="12" rx="1" fill="hsl(28,100%,50%)" opacity="0.6"/><rect x="28" y="16" width="4" height="20" rx="1" fill="hsl(28,100%,50%)" opacity="0.8"/></svg>,
  // Optimization
  <svg key="3" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><path d="M14 34L20 26L26 30L34 16" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="34" cy="16" r="2.5" fill="hsl(28,100%,50%)"/></svg>,
  // Scale
  <svg key="4" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><path d="M16 32L24 16L32 32" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><line x1="19" y1="26" x2="29" y2="26" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeLinecap="round"/><path d="M24 16V10" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeLinecap="round"/><path d="M20 12L24 10L28 12" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
];

const deliverableIcons = [
  <svg key="0" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><path d="M14 34L20 26L26 30L34 16" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="34" cy="16" r="2.5" fill="hsl(28,100%,50%)"/></svg>,
  <svg key="1" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><rect x="14" y="14" width="20" height="20" rx="3" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><path d="M14 22H34" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><path d="M22 14V34" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/></svg>,
  <svg key="2" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><circle cx="24" cy="24" r="14" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeDasharray="4 3"/><path d="M24 14V24L30 28" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  <svg key="3" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><rect x="14" y="30" width="4" height="6" rx="1" fill="hsl(28,100%,50%)" opacity="0.4"/><rect x="21" y="24" width="4" height="12" rx="1" fill="hsl(28,100%,50%)" opacity="0.6"/><rect x="28" y="16" width="4" height="20" rx="1" fill="hsl(28,100%,50%)" opacity="0.8"/></svg>,
  <svg key="4" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><path d="M24 12V24L32 28" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="24" cy="24" r="14" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><circle cx="24" cy="24" r="2" fill="hsl(28,100%,50%)"/></svg>,
];

const trustIcons = [
  <svg key="0" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><path d="M14 34L20 26L26 30L34 16" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="34" cy="16" r="2.5" fill="hsl(28,100%,50%)"/><line x1="14" y1="14" x2="14" y2="36" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeLinecap="round"/><line x1="14" y1="36" x2="36" y2="36" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeLinecap="round"/></svg>,
  <svg key="1" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><rect x="14" y="14" width="20" height="20" rx="3" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><line x1="14" y1="20" x2="34" y2="20" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><circle cx="24" cy="28" r="4" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><circle cx="24" cy="28" r="1.5" fill="hsl(28,100%,50%)"/></svg>,
  <svg key="2" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><circle cx="24" cy="24" r="14" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeDasharray="4 3"/><circle cx="24" cy="24" r="6" stroke="hsl(28,100%,50%)" strokeWidth="2"/><circle cx="24" cy="24" r="2" fill="hsl(28,100%,50%)"/></svg>,
  <svg key="3" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><circle cx="18" cy="18" r="4" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><circle cx="30" cy="18" r="4" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><circle cx="24" cy="32" r="4" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><line x1="21" y1="20" x2="27" y2="20" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><line x1="20" y1="21" x2="22" y2="29" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><line x1="28" y1="21" x2="26" y2="29" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/></svg>,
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
  { title: "Клики есть — заявок нет", desc: "Трафик идёт, но клиенты не оставляют заявки." },
  { title: "Заявки слишком дорогие", desc: "Стоимость лида растёт, реклама перестаёт окупаться." },
  { title: "Бюджет уходит впустую", desc: "Часть бюджета тратится на нерелевантные запросы." },
  { title: "Реклама работает нестабильно", desc: "Сегодня заявки есть, завтра их нет." },
  { title: "Нет понимания эффективности", desc: "Непонятно, какие кампании приводят клиентов." },
  { title: "Подрядчик ведёт рекламу формально", desc: "Работы ведутся, но роста заявок нет." },
];

const whyReasons = [
  { title: "Неправильная структура кампаний", desc: "Запросы и объявления не соответствуют реальному спросу." },
  { title: "Нет минус-слов", desc: "Бюджет тратится на нерелевантный трафик." },
  { title: "Сайт не конвертирует", desc: "Клиенты переходят по рекламе, но не оставляют заявки." },
  { title: "Нет аналитики", desc: "Нельзя понять, какие кампании дают клиентов." },
  { title: "Нет стратегии масштабирования", desc: "Реклама настроена, но канал не развивается." },
];

const approachSteps = [
  {
    title: "Диагностика",
    desc: "Анализируем нишу, конкурентов, текущие рекламные кампании, структуру сайта и аналитику.",
    result: "Определяем потенциал рекламы и точки роста.",
    bullets: ["Ниша и конкуренты", "Текущие кампании", "Структура сайта", "Аналитика"],
  },
  {
    title: "Настройка системы",
    desc: "Создаём структуру рекламных кампаний, сегментацию запросов, объявления под интент клиента.",
    result: "Реклама работает на реальные запросы клиентов.",
    bullets: ["Структура кампаний", "Сегментация запросов", "Объявления под интент", "Минус-слова"],
  },
  {
    title: "Аналитика",
    desc: "Настраиваем цели, отслеживание заявок, коллтрекинг и сквозную аналитику.",
    result: "Вы видите, сколько заявок приносит каждая кампания.",
    bullets: ["Цели", "Отслеживание заявок", "Коллтрекинг", "Сквозная аналитика"],
  },
  {
    title: "Оптимизация",
    desc: "Анализируем стоимость лида, эффективность кампаний, конверсию сайта и перераспределяем бюджет.",
    result: "Стоимость заявки снижается, эффективность растёт.",
    bullets: ["Стоимость лида", "Эффективность кампаний", "Конверсия сайта"],
  },
  {
    title: "Масштабирование",
    desc: "Расширяем канал: новые запросы, новые регионы, новые рекламные форматы.",
    result: "Канал растёт и приносит больше заявок.",
    bullets: ["Новые запросы", "Новые регионы", "Новые форматы"],
  },
];

const deliverables = [
  { title: "Прогноз эффективности", desc: "Понимание, сколько заявок может приносить реклама." },
  { title: "Структуру рекламных кампаний", desc: "Кампании под разные запросы и аудитории." },
  { title: "Контроль бюджета", desc: "Оптимизация расходов и снижение стоимости лида." },
  { title: "Аналитику", desc: "Отчёты по заявкам, звонкам и продажам." },
  { title: "Рост заявок", desc: "Контекст становится управляемым каналом продаж." },
];

const cases = [
  {
    context: "Производитель промышленных видеорегистраторов",
    task: "Как мы увеличили количество заявок с 1 до 838 в год",
    diagnosis: "1 заявка за год при 1 956 кликах. Реклама показывалась широкой аудитории без сегментации. Отсутствовали поисковые кампании по «горячим» B2B-запросам. Не использовались товарные объявления и ретаргетинг.",
    actions: [
      "Разделили аудиторию на сегменты: нефтегаз, промышленность, безопасность и B2G",
      "Запустили отдельные поисковые кампании под коммерческие запросы",
      "Настроили товарные кампании по фиду и динамические объявления",
      "Запустили ретаргетинг и РСЯ под профессиональную аудиторию",
      "Постоянно чистили нецелевые запросы и оптимизировали стратегии",
    ],
    result: "Количество заявок выросло в 838 раз, стоимость лида снизилась в 4 раза, а реклама стала основным каналом привлечения B2B-клиентов.",
    metrics: { before: "1 заявка, цена лида — 6 901 ₽, CTR — 0.7%", after: "838 заявок, цена лида — 1 745 ₽, CTR — 1.32%" },
  },
  {
    context: "Ремонт и приемка квартир в Пензе",
    task: "Как мы увеличили заявки в 4,6 раза и снизили стоимость лида на 77%",
    diagnosis: "293 276 ₽ бюджета дали всего 106 заявок. 74% бюджета уходило на дорогую кампанию. Направление «приемка квартир» практически не продвигалось. РСЯ и ретаргетинг почти не использовались.",
    actions: [
      "Перестроили структуру рекламы и разделили направления: ремонт и приемка квартир",
      "Создали отдельные посадочные страницы и формы заявок",
      "Собрали семантику под ЖК и районы Пензы",
      "Запустили отдельные кампании под приемку квартир",
      "Настроили аналитику, минус-слова и автостратегии",
    ],
    result: "Количество заявок выросло в 4,6 раза, стоимость лида снизилась на 77%, а новое направление «приемка квартир» начало приносить стабильные заявки.",
    metrics: { before: "106 заявок, цена лида — 2 766 ₽", after: "491 заявка, цена лида — 642 ₽" },
  },
  {
    context: "Производство мебельных опор и каркасов",
    task: "Как мы получили 164 B2B-заявки из контекстной рекламы",
    diagnosis: "У компании отсутствовал сайт и рекламная система для привлечения оптовых клиентов. Заявки поступали только через старые контакты и сарафанное радио.",
    actions: [
      "Провели конкурентный анализ и разработали структуру сайта",
      "Создали сайт и подключили аналитику",
      "Собрали семантическое ядро под B2B-запросы",
      "Запустили поисковые кампании и РСЯ в Яндекс.Директ",
      "Оптимизировали рекламу под производителей мебели и оптовых покупателей",
    ],
    result: "Контекстная реклама стала стабильным источником оптовых заказов для производства.",
    metrics: { before: "Отсутствовал сайт и заявки из рекламы", after: "164 B2B-заявки, стоимость лида — 1 286 ₽" },
  },
];

const forWhom = [
  { title: "Производственным компаниям", desc: "Для получения заявок из поиска." },
  { title: "E-commerce", desc: "Для роста продаж и привлечения покупателей." },
  { title: "Компаниям услуг", desc: "Для стабильного потока заявок." },
];

const trustReasons = [
  { title: "Сначала считаем экономику", desc: "Оцениваем потенциал канала до запуска рекламы." },
  { title: "Работаем с сайтом", desc: "Помогаем улучшить посадочные страницы." },
  { title: "Прозрачная аналитика", desc: "Клиент понимает, сколько заявок приносит реклама." },
  { title: "Фокус на результате", desc: "Цель — заявки и продажи, а не клики." },
];

const workFormat = [
  { period: "1 этап", desc: "Аудит рекламных кампаний и анализ ниши." },
  { period: "2 этап", desc: "Настройка рекламных кампаний." },
  { period: "3 этап", desc: "Запуск и тестирование." },
  { period: "4 этап", desc: "Оптимизация и масштабирование." },
];

const faqData = [
  { q: "Когда появляются первые заявки?", a: "Обычно в первые недели после запуска рекламы." },
  { q: "Сколько стоит контекстная реклама?", a: "Стоимость зависит от ниши и конкуренции." },
  { q: "Можно ли снизить стоимость заявки?", a: "Да, за счёт оптимизации кампаний и улучшения сайта." },
  { q: "Нужен ли новый сайт?", a: "Не всегда. Иногда достаточно доработать текущий." },
];

const notRecommended = [
  { title: "Очень низкий средний чек", desc: "Реклама может не окупиться при низкой маржинальности." },
  { title: "Слишком узкая ниша", desc: "Мало поисковых запросов — трафик не наберётся." },
  { title: "Сайт не готов к рекламе", desc: "Без конверсионного сайта бюджет будет тратиться впустую." },
];

/* ─── Roadmap helpers ─── */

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

function RoadmapStep({ step, index }: { step: typeof approachSteps[0]; index: number }) {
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
          <div className="roadmap-step-number">0{index + 1}</div>
          <h3 className="roadmap-card-title">{step.title}</h3>
          <p className="roadmap-card-desc">{step.desc}</p>
          <div className="flex flex-wrap gap-2 mb-3">
            {step.bullets.map((b, i) => (
              <span key={i} className="text-xs px-3 py-1.5 rounded-full" style={{ background: "hsl(var(--primary) / 0.1)", color: "hsl(var(--primary))", border: "1px solid hsl(var(--primary) / 0.2)" }}>{b}</span>
            ))}
          </div>
          <p className="roadmap-card-result">↳ {step.result}</p>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Cases carousel helpers ─── */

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

/* ─── Calculator helper ─── */

function LeadCalculator() {
  const [avgCheck, setAvgCheck] = useState("");
  const [margin, setMargin] = useState("");
  const [leads, setLeads] = useState("");
  const check = parseFloat(avgCheck) || 0;
  const mar = parseFloat(margin) || 0;
  const leadsNum = parseFloat(leads) || 0;
  const maxCpl = check * (mar / 100) * 0.3;
  const revenue = check * leadsNum * (mar / 100);

  return (
    <div className="glass-card card-padding">
      <div className="grid gap-4 md:grid-cols-3">
        <div>
          <label className="text-sm text-muted-foreground block mb-2">Средний чек, ₽</label>
          <input type="number" value={avgCheck} onChange={e => setAvgCheck(e.target.value)} placeholder="100 000" className="form-input" />
        </div>
        <div>
          <label className="text-sm text-muted-foreground block mb-2">Маржа, %</label>
          <input type="number" value={margin} onChange={e => setMargin(e.target.value)} placeholder="30" className="form-input" />
        </div>
        <div>
          <label className="text-sm text-muted-foreground block mb-2">Желаемое кол-во заявок</label>
          <input type="number" value={leads} onChange={e => setLeads(e.target.value)} placeholder="50" className="form-input" />
        </div>
      </div>
      {check > 0 && mar > 0 && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6 p-5 rounded-xl" style={{ background: "hsl(var(--primary) / 0.08)", border: "1px solid hsl(var(--primary) / 0.2)" }}>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Допустимая стоимость лида</p>
              <p className="text-2xl font-bold gradient-text">{maxCpl.toLocaleString("ru-RU", { maximumFractionDigits: 0 })} ₽</p>
            </div>
            {leadsNum > 0 && (
              <div>
                <p className="text-sm text-muted-foreground mb-1">Потенциальная прибыль</p>
                <p className="text-2xl font-bold gradient-text">{revenue.toLocaleString("ru-RU", { maximumFractionDigits: 0 })} ₽</p>
              </div>
            )}
          </div>
          <p className="text-xs text-muted-foreground mt-3">* Расчёт показывает максимально допустимую стоимость лида при конверсии в покупку ~30%. Точные данные определяются после диагностики.</p>
        </motion.div>
      )}
    </div>
  );
}

/* ─── Hero bullets ─── */

const heroBullets = [
  "Рассчитываем допустимую стоимость лида",
  "Настраиваем рекламу под реальные запросы",
  "Дорабатываем сайт под конверсию",
  "Управляем рекламой по данным аналитики",
];

const heroBulletIcons = [
  <svg key="0" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.3"/><path d="M8 16L12 8L16 16" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><line x1="9.5" y1="13" x2="14.5" y2="13" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeLinecap="round"/></svg>,
  <svg key="1" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.3"/><circle cx="12" cy="12" r="6" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeDasharray="3 3"/><circle cx="12" cy="12" r="2" fill="hsl(28,100%,50%)"/></svg>,
  <svg key="2" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.3"/><rect x="8" y="8" width="8" height="8" rx="2" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><circle cx="12" cy="12" r="2" fill="hsl(28,100%,50%)"/></svg>,
  <svg key="3" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.3"/><path d="M7 17L10 10L14 14L17 7" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><circle cx="17" cy="7" r="1.5" fill="hsl(28,100%,50%)"/></svg>,
];

/* ─── Component ─── */

const ContextPage = () => {
  const [formData, setFormData] = useState({ name: "", phone: "", site: "" });
  const [formSent, setFormSent] = useState(false);
  const casesTrackRef = useRef<HTMLDivElement>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = "Контекстная реклама, которая приносит заявки и окупается | Re:activno";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", "Запускаем и масштабируем рекламу в Яндекс Директ для производства, e-commerce и компаний услуг. Считаем экономику канала.");
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSent(true);
    setTimeout(() => setFormSent(false), 4000);
    setFormData({ name: "", phone: "", site: "" });
  };

  return (
    <div className="page-wrapper">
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
              <h3 className="modal-heading">Получите аудит <span className="gradient-text">рекламных кампаний</span></h3>
              <div className="cta-checklist modal-checklist">
                {["Где теряется бюджет", "Сколько заявок может давать реклама", "Какие изменения дадут рост"].map((item, i) => (
                  <div key={i} className="cta-check-item">
                    <svg viewBox="0 0 24 24" fill="none" className="cta-check-svg"><circle cx="12" cy="12" r="10" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.3"/><path d="M8 12L11 15L16 9" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    <span className="cta-check-text">{item}</span>
                  </div>
                ))}
              </div>              
              <BitrixForm src="https://cdn-ru.bitrix24.ru/b2952919/crm/form/loader_122.js" data="inline/122/ok4fm7"/>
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
                <span className="section-label-text">Контекстная реклама</span>
              </div>
            </AnimatedSection>
            <AnimatedSection>
              <h1 className="seo-hero-title">
                Контекстная реклама, которая приносит <span className="gradient-text">заявки и окупается</span>
              </h1>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <p className="text-sub" style={{ marginBottom: "2rem", maxWidth: "52rem" }}>
                Запускаем и масштабируем рекламу в Яндекс Директ
                для производства, e-commerce и компаний услуг.
                Сначала считаем экономику канала, потом запускаем рекламу.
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
                  Получить диагностику рекламных кампаний <span className="animate-bounce-arrow">→</span>
                </motion.button>
                <p className="text-muted" style={{ fontSize: "0.9rem", lineHeight: 1.7, maxWidth: "28rem" }}>
                  Покажем: сколько заявок может давать реклама, где сейчас теряется бюджет и какие изменения дадут рост.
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
              <h2 className="heading-lg">Почему контекстная реклама <span className="gradient-text">не приносит результат</span></h2>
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
              <p className="problems-footer">Знакомо? Тогда проблема не в рекламе — а в подходе.</p>
            </AnimatedSection>
          </div>
        </section>

        {/* ── 3. Почему реклама не работает ── */}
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
              <h2 className="heading-lg"><span className="gradient-text">Проблема не всегда</span> в рекламе</h2>
              <p className="text-sub" style={{ marginBottom: "2.5rem" }}>Контекстная реклама — это система. Если один элемент не работает, канал перестаёт окупаться.</p>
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
                  Получить диагностику рекламы <span className="animate-bounce-arrow">→</span>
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
              <h2 className="heading-lg">Как мы строим <span className="gradient-text">окупаемую контекстную рекламу</span></h2>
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

        {/* ── 6. Кейсы ── */}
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

        {/* ── BONUS: Калькулятор стоимости лида ── */}
        <section className="section-padding section-relative">
          <GlowOrb color="28 100% 50%" size={500} position="center-right" />
          <div className="section-inner">
            <AnimatedSection>
              <div className="section-label">
                <div className="section-label-line" />
                <span className="section-label-text">Калькулятор</span>
              </div>
            </AnimatedSection>
            <AnimatedSection>
              <h2 className="heading-lg">Рассчитайте допустимую <span className="gradient-text">стоимость лида</span></h2>
              <p className="text-sub" style={{ marginBottom: "2rem" }}>Введите параметры вашего бизнеса — покажем, сколько можно платить за заявку, чтобы реклама окупалась.</p>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <LeadCalculator />
            </AnimatedSection>
          </div>
        </section>

        {/* ── 7. Для кого подходит ── */}
        <section className="section-padding section-alt-bg section-relative">
          <GlowOrb color="230 70% 50%" size={400} position="bottom-right" />
          <div className="section-inner">
            <AnimatedSection>
              <div className="section-label">
                <div className="section-label-line" />
                <span className="section-label-text">Для кого</span>
              </div>
            </AnimatedSection>
            <AnimatedSection>
              <h2 className="heading-lg">Кому подходит <span className="gradient-text">контекстная реклама</span></h2>
              <p className="text-sub" style={{ marginBottom: "1.5rem" }}>Лучше всего работаем с компаниями, которым нужны стабильные заявки:</p>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <div className="industry-tags">
                {["Производство", "E-commerce", "Сфера услуг"].map((ind, i) => (
                  <span key={i} className="industry-tag">{ind}</span>
                ))}
              </div>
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

        {/* ── BONUS: Когда контекст НЕ рекомендуем ── */}
        <section className="section-padding section-relative">
          <GlowOrb color="230 70% 50%" size={400} position="center-left" />
          <div className="section-inner">
            <AnimatedSection>
              <div className="section-label">
                <div className="section-label-line" />
                <span className="section-label-text">Честно</span>
              </div>
            </AnimatedSection>
            <AnimatedSection>
              <h2 className="heading-lg">Когда контекстную рекламу <span className="gradient-text">не рекомендуем</span></h2>
              <p className="text-sub" style={{ marginBottom: "2rem" }}>Мы не берём проекты, где реклама заведомо не окупится. Это экономит ваше время и деньги.</p>
            </AnimatedSection>
            <StaggerChildren className="grid-3col">
              {notRecommended.map((item, i) => (
                <StaggerItem key={i}>
                  <div className="glass-card card-padding" style={{ borderColor: "hsl(var(--destructive) / 0.3)" }}>
                    <div className="flex items-start gap-3">
                      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 shrink-0 mt-0.5"><circle cx="12" cy="12" r="10" stroke="hsl(var(--destructive))" strokeWidth="1.5" opacity="0.4"/><path d="M8 8L16 16M16 8L8 16" stroke="hsl(var(--destructive))" strokeWidth="2" strokeLinecap="round"/></svg>
                      <div>
                        <h3 className="cause-title">{item.title}</h3>
                        <p className="text-body text-muted">{item.desc}</p>
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerChildren>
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

        {/* ── 9. Формат работы ── */}
        <section className="section-padding section-relative">
          <GlowOrb color="28 100% 50%" size={400} position="center-left" />
          <div className="section-inner">
            <AnimatedSection>
              <div className="section-label">
                <div className="section-label-line" />
                <span className="section-label-text">Формат</span>
              </div>
            </AnimatedSection>
            <AnimatedSection>
              <h2 className="heading-lg">Как строится <span className="gradient-text">работа</span></h2>
            </AnimatedSection>
            <StaggerChildren className="grid-2col">
              {workFormat.map((w, i) => (
                <StaggerItem key={i}>
                  <div className="glass-card card-padding" style={{ textAlign: "center" }}>
                    <div className="roadmap-step-number" style={{ fontSize: "0.8rem", marginBottom: "0.75rem" }}>Этап {i + 1}</div>
                    <h3 className="icon-card-title gradient-text" style={{ fontSize: "1.5rem", marginBottom: "0.75rem" }}>{w.period}</h3>
                    <p className="icon-card-desc">{w.desc}</p>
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
              <h2 className="heading-lg">Получите аудит <span className="gradient-text">рекламных кампаний</span></h2>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <div className="cta-checklist" style={{ textAlign: "left", display: "inline-block", marginBottom: "2.5rem" }}>
                {["Где теряется бюджет", "Сколько заявок может давать реклама", "Какие изменения дадут рост"].map((item, i) => (
                  <div key={i} className="cta-check-item">
                    <svg viewBox="0 0 24 24" fill="none" className="cta-check-svg"><circle cx="12" cy="12" r="10" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.3"/><path d="M8 12L11 15L16 9" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    <span className="cta-check-text">{item}</span>
                  </div>
                ))}
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <div className="glass-card card-padding">
                <BitrixForm src="https://cdn-ru.bitrix24.ru/b2952919/crm/form/loader_122.js" data="inline/122/ok4fm7" />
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
        name: "Контекстная реклама",
        provider: {
          "@type": "Organization",
          name: "Re:activno",
          url: "https://econo-scale-engine.lovable.app",
        },
        description: "Запуск и масштабирование контекстной рекламы в Яндекс Директ для производства, e-commerce и компаний услуг.",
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

export default ContextPage;
