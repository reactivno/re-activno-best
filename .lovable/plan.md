## Цель
Привести тело POST-запроса калькулятора на странице `/seo/water-treatment` к формату из примера пользователя, чтобы edge-функция получала поля `segments`, `segmentTitles`, `regionTitle` и `calculator`.

## Текущее состояние
В `src/pages/SeoWaterTreatmentPage.tsx` в `handleCalculate` отправляется:
```json
{ cityId, currentTraffic, objectType, ...(site ? { site } : {}) }
```
То есть используется устаревшее поле `objectType` вместо массива `segments`, отсутствуют `segmentTitles`, `regionTitle` и `calculator`.

## Что изменить
1. В `handleCalculate` собирать тело запроса в новом формате:
   - `cityId` — ID выбранного города (как есть)
   - `segments: [objectType]` — массив из одного выбранного сегмента
   - `segmentTitles: { [objectType]: label }` — маппинг слага на человекочитаемое название
   - `regionTitle` — название выбранного города из `CITIES`
   - `calculator: "Водоочистка"`
   - `currentTraffic` — как есть
   - `site` — опционально, если заполнено
2. Тип `ObjectType` и константу `OBJECT_TYPES` оставить без изменений — они отвечают за UI.
3. Проверить, что ответ обрабатывается так же, и график/метрики продолжают работать.

## Файлы
- `src/pages/SeoWaterTreatmentPage.tsx` — изменение тела запроса в `handleCalculate`.

## Проверка
- Запустить сборку/типчек.
- Проверить в браузере, что калькулятор на `/seo/water-treatment` отправляет корректный JSON и отображает результаты.