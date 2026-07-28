## Задача
На странице `/seo/agro-machinery` в блоке калькулятора добавить обработку случая, когда расчётный потенциал ниже текущего трафика (график «отрицательный»).

## Что меняется
Файл: `src/pages/SeoAgroMachineryPage.tsx`, компонент `PreProjectForecast` (блок `ForecastChart`, ~строки 895–901).

1. Ввести флаг `isNegative`:
   - вычисляется только когда `status === "success"` и есть `metrics?.potentialTraffic`;
   - `isNegative = (metrics.potentialTraffic ?? 0) < currentTraffic`.

2. Под `<ForecastChart />` (внутри той же карточки `bg-surface ring-1 ring-white/10 p-6`) при `isNegative` рендерить плашку:
   - текст: «Ваш случай требует индивидуальной оценки — расчётный потенциал оказался ниже указанного текущего трафика, оставьте заявку и мы бесплатно проверим данные вручную.»;
   - кнопка «Анализ трафика», открывающая попап Bitrix24 формы `click/240/uwbjjg` (loader `loader_240.js`).

3. Для кнопки переиспользовать существующий компонент `Bitrix24Button` (он уже привязан к нужной форме `click/240/uwbjjg`), чтобы не дублировать скрипт-лоадер.

## Стилистика плашки
Соответствует дизайн-системе страницы (dark surface + orange акцент), без новых токенов:
- контейнер: `mt-6 p-5 md:p-6 bg-orange/5 ring-1 ring-orange/30 rounded-lg flex flex-col md:flex-row md:items-center gap-4 justify-between`;
- текст: `text-sm text-offwhite/80 leading-relaxed max-w-2xl`;
- кнопка (через `Bitrix24Button`): `bg-orange text-navy font-medium tracking-tight py-3 px-6 hover:bg-orange/90 transition-colors whitespace-nowrap`.

## Что НЕ меняется
- Логика расчёта, вызов edge-функции, состав метрик, сам `ForecastChart`.
- Остальные страницы (в т.ч. водоочистка) — правка только по запросу для `/seo/agro-machinery`.
- Форма `click/240/uwbjjg` уже используется на странице, новый лоадер добавлять не требуется.
