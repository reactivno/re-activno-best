## Что делаем

Заменяем в `src/pages/SeoAgroMachineryPage.tsx` локальную формулу калькулятора на реальный запрос к edge-функции Wordstat (тот же бэкенд, что уже используется на `/seo/water-treatment`), с сегментами из белого списка «Сельхозтехника». Дизайн, регионы, слайдер и поле «Ваш сайт» сохраняем.

## Изменения в форме «Категории»

Текущие 8 произвольных лейблов («Тракторы», «Комбайны», …) не входят в whitelist API — при отправке они дадут `400 invalid_object_type`. Заменяем их на 10 сегментов из контракта (слаг + человекочитаемое название):

| Slug | Label |
|---|---|
| `parts_tractors` | Запчасти для тракторов |
| `parts_combines` | Запчасти для комбайнов |
| `parts_tillage` | Запчасти для почвообрабатывающей техники |
| `parts_seeding` | Запчасти для посевной техники |
| `parts_sprayers` | Запчасти для опрыскивателей |
| `parts_headers` | Запчасти для жаток |
| `parts_forage` | Запчасти для кормозаготовительной техники |
| `parts_spreaders` | Запчасти для разбрасывателей удобрений |
| `parts_grain_cleaning` | Запчасти для зерноочистительной техники |
| `parts_universal` | Универсальные запчасти и расходники |

Мультивыбор чекбоксами — как сейчас. Кнопка «Получить предварительный расчёт» становится неактивной, пока не выбрана хотя бы одна категория (иначе API вернёт 400).

## Логика запроса

`POST https://iothxdwmhifhukujqerh.supabase.co/functions/v1/wordstat-forecast` с заголовком `Authorization: Bearer sb_publishable_vzLf54ALveRnULiQGe6-hQ_rBCwmco_` (те же env-переменные `VITE_WORDSTAT_API_URL` / `VITE_WORDSTAT_API_KEY`, что на странице водоочистки).

Тело:
```json
{
  "cityId": "<value из REGIONS>",
  "regionTitle": "<label из REGIONS>",
  "calculator": "Сельхозтехника",
  "segments": ["parts_tractors", ...],
  "segmentTitles": { "parts_tractors": "Запчасти для тракторов", ... },
  "currentTraffic": 1200,
  "site": "https://example.ru"
}
```

`site` отправляем только если поле не пустое. Дебаунс клика 400 мс, состояния `idle/loading/success/error` — переиспользуем паттерн из `SeoWaterTreatmentPage`, включая словарь `ERROR_MESSAGES`.

## Правая колонка (результаты)

Заменяем 6 текущих карточек на реальные метрики из ответа `metrics` (как на водоочистке):

1. Потенциальный трафик — `potentialTraffic`
2. Дополнительный трафик — `additionalTraffic`
3. Коммерческий спрос — `commercialDemand`
4. Текущие заявки — `currentLeads`
5. Дополнительные заявки — `additionalLeads`
6. Итого заявок / мес (accent) — `forecastLeads`

График «Прогноз трафика · 12 месяцев» строится на `metrics.potentialTraffic` (та же easing-функция). Под карточками — строка с `configLine` (CTR / инфо-доля / конверсия) и бейдж «из кэша / свежий расчёт · дата». Плейсхолдер «—» до первого успешного расчёта.

Ошибки показываем под кнопкой в оранжевом баннере, как на водоочистке.

## Что удаляем

- Локальные типы `CompanyType`, `CatalogSize`, массивы `COMPANY_TYPES`, `CATALOG_SIZES` и хардкод-константы `company/catalog/hasArticleSearch` в компоненте `Calculator`.
- Старый `useMemo` с формулой `demand/notCovered/potentialTraffic/forecastLeads`.

## Что НЕ трогаем

- Верхнюю часть страницы, блок «Записаться на экспертный разбор», попап Bitrix24, `CalculatorLeadForm`, статьи, футер.
- Список `REGIONS` (уже с валидными Wordstat ID).
- Поле «Ваш сайт», регион-селект, слайдер трафика (визуально).
- Страницу водоочистки и её калькулятор.

## Технические детали

- Файл: `src/pages/SeoAgroMachineryPage.tsx`, только функция `Calculator` (строки ~653–818) плюс небольшой импорт-блок сверху для типов ответа и `ERROR_MESSAGES` (скопируем локально, чтобы не создавать общий модуль).
- Стили полей и сетка результатов остаются прежними (`bg-surface ring-1 ring-white/10 …`).
- Валидация URL сайта — только визуальная (`type="url"`), как сейчас.
