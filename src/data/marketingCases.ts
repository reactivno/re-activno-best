import { contextProjectCases } from "./contextProjectCases";

export type CaseCategory = "development" | "seo" | "context";

export interface MarketingCase {
  id: string;
  category: "seo" | "context";
  name: string;
  direction: string;
  task: string;
  result: string;
  before: string;
  after: string;
  image: string;
  accent: string;
  route?: string;
  cardMetrics?: { value: string; label: string }[];
}

export const seoCases: MarketingCase[] = [
  {
    id: "seo-dvr",
    category: "seo",
    name: "ДМТ",
    direction: "Поисковое продвижение (SEO) · Персональные видеорегистраторы",
    task: "Выйти на 1 место по ВЧ-запросам и обогнать ключевого конкурента в поисковой выдаче.",
    result: "Органический трафик вырос на 120%, заявки из SEO — на 82%, запросы в ТОП-3 выросли более чем в 2 раза.",
    before: "1 529 визитов, 33 заявки, ТОП-3: 12",
    after: "3 370 визитов, 60 заявок, ТОП-3: 27",
    image: "/images/cases/case-seo-dvr.jpg",
    accent: "12 85% 58%",
  },
  {
    id: "seo-merch",
    category: "seo",
    name: "Корпоративный мерч и бизнес-подарки (Москва)",
    direction: "Поисковое продвижение (SEO)",
    task: "Остановить спад SEO-трафика, увеличить коммерческий трафик и заявки минимум на 30%.",
    result: "Органический трафик вырос на 26%, заявки из поиска — на 28%, запросы в ТОП-3 выросли на 39 позиций.",
    before: "20 837 визитов, 232 заявки, ТОП-3: 156",
    after: "26 400 визитов, 298 заявок, ТОП-3: 195",
    image: "/images/cases/case-seo-merch.jpg",
    accent: "28 95% 55%",
  },
  {
    id: "seo-elevators",
    category: "seo",
    name: "СП ПРАКТИКА",
    direction: "Поисковое продвижение (SEO) · Продажа и установка лифтов",
    task: "Вывести сайт с нулевых показателей и обеспечить стабильный поток лидов из SEO.",
    result: "Рост трафика на 837% (с 312 до 2 923), появились первые 15 заявок из SEO, выход в ТОП-10 по 16 запросам.",
    before: "312 визитов, 0 заявок, ТОП-10: 0",
    after: "2 923 визита, 15 заявок, ТОП-10: 16",
    image: "/images/cases/case-seo-elevators.jpg",
    accent: "200 85% 55%",
  },
  {
    id: "seo-water",
    category: "seo",
    name: "Гидровелл",
    direction: "Поисковое продвижение (SEO) · Системы очистки воды",
    task: "Вырастить небрендовый трафик, выйти в ТОП-10 и начать получать заявки из органического поиска.",
    result: "Рост трафика с 0 до 1 287 посетителей, первые 16 заявок из SEO, выход в ТОП-10 по 30 запросам.",
    before: "0 визитов, 0 заявок, ТОП-10: 0",
    after: "1 287 визитов, 16 заявок, ТОП-10: 30",
    image: "/images/cases/case-seo-water.jpg",
    accent: "195 85% 52%",
    route: "/seo/water-treatment",
  },
  {
    id: "seo-agro",
    category: "seo",
    name: "Полевой",
    direction: "Поисковое продвижение (SEO) · Запчасти для сельхозтехники",
    task: "Построить стабильный поток заявок из органического поиска на самописной CMS.",
    result: "Рост трафика в 18,7 раза, заявки выросли в 25 раз (с 6 до 150), ТОП-10 расширился на 91 позицию.",
    before: "193 визита, 6 заявок, ТОП-10: 16",
    after: "3 612 визитов, 150 заявок, ТОП-10: 107",
    image: "/images/cases/polevoy.webp",
    accent: "35 90% 52%",
    route: "/seo/agro-machinery",
  },
  {
    id: "seo-medwear",
    category: "seo",
    name: "Hircost",
    direction: "Поисковое продвижение (SEO) · Премиум-бренд медицинской одежды",
    task: "Увеличить трафик и заявки, удержать позиции в ТОП-3 на минимальном тарифе поддержки.",
    result: "Рост трафика на 44%, заявки выросли более чем в 2 раза (с 190 до 401), +56 запросов в ТОП-3.",
    before: "23 200 визитов, 190 заявок, ТОП-3: 175",
    after: "33 500 визитов, 401 заявка, ТОП-3: 231",
    image: "/images/cases/case-seo-medwear.jpg",
    accent: "12 85% 58%",
  },
  {
    id: "seo-gas",
    category: "seo",
    name: "Газовик Сервис",
    direction: "Поисковое продвижение (SEO) · Интернет-магазин газового оборудования",
    task: "Увеличить трафик из поиска и превратить сайт в полноценный канал продаж.",
    result: "Органический трафик вырос на 275%, онлайн-продажи — в 4 раза, в ТОП-10 вышло 956 запросов.",
    before: "1 800 визитов, 45 заявок, ТОП-3: 38",
    after: "6 750 визитов, 180 заявок, ТОП-3: 994",
    image: "/images/cases/case-seo-gas.jpg",
    accent: "20 90% 55%",
  },
  {
    id: "seo-autolight",
    category: "seo",
    name: "Интернет-магазин автосвета и тюнинга",
    direction: "Поисковое продвижение (SEO)",
    task: "Увеличить трафик из поиска и удвоить конверсию сайта.",
    result: "Трафик вырос на 400%, конверсия увеличилась с 2% до 4%, в ТОП-5 дополнительно вышло 158 запросов.",
    before: "1 200 визитов, 24 заявки, ТОП-3: 15",
    after: "4 800 визитов, 96 заявок, ТОП-3: 173",
    image: "/images/cases/case-seo-autolight.jpg",
    accent: "45 95% 55%",
  },
  {
    id: "seo-furniture",
    category: "seo",
    name: "Мебельная фабрика",
    direction: "Поисковое продвижение (SEO)",
    task: "Вывести новый сайт в поиск с нуля и начать получать обращения от оптовых клиентов.",
    result: "Трафик вырос с 0 до 3 800 визитов в месяц, 17 запросов в ТОП-5 и 28 в ТОП-10 Яндекса.",
    before: "0 визитов, 0 заявок, ТОП-3: 0",
    after: "3 800 визитов, 95 заявок, ТОП-3: 74",
    image: "/images/cases/case-seo-furniture.jpg",
    accent: "28 85% 55%",
  },
];

export const contextCases: MarketingCase[] = [
  ...contextProjectCases.map((c) => ({ ...c, cardMetrics: c.highlights })),
  {
    id: "context-dvr",
    category: "context",
    name: "ДМТ",
    direction: "Контекстная реклама · Промышленные видеорегистраторы",
    task: "Как мы увеличили количество заявок с 1 до 838 в год в Яндекс.Директ.",
    result: "Количество заявок выросло в 838 раз, стоимость лида снизилась в 4 раза — реклама стала основным B2B-каналом.",
    before: "1 заявка, цена лида — 6 901 ₽, CTR — 0.7%",
    after: "838 заявок, цена лида — 1 745 ₽, CTR — 1.32%",
    image: "/images/cases/case-ctx-industrial-dvr.jpg",
    accent: "12 85% 58%",
  },
  {
    id: "context-renovation",
    category: "context",
    name: "Ремонт и приёмка квартир в Пензе",
    direction: "Контекстная реклама",
    task: "Как мы увеличили заявки в 4,6 раза и снизили стоимость лида на 77%.",
    result: "Количество заявок выросло в 4,6 раза, стоимость лида снизилась на 77%, новое направление начало приносить стабильные лиды.",
    before: "106 заявок, цена лида — 2 766 ₽",
    after: "491 заявка, цена лида — 642 ₽",
    image: "/images/cases/case-ctx-apartments.jpg",
    accent: "28 95% 55%",
  },
  {
    id: "context-furniture-legs",
    category: "context",
    name: "Производство мебельных опор и каркасов",
    direction: "Контекстная реклама",
    task: "Как мы получили 164 B2B-заявки из контекстной рекламы с нуля.",
    result: "Контекстная реклама стала стабильным источником оптовых заказов для производства.",
    before: "Отсутствовал сайт и заявки из рекламы",
    after: "164 B2B-заявки, стоимость лида — 1 286 ₽",
    image: "/images/cases/case-ctx-furniture-supports.jpg",
    accent: "45 90% 52%",
  },
];