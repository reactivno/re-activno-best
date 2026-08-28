# Приведение калькулятора «Центры сертификации» к инструкции бэкенда

Страница `/seo/certification-centers`, компонент `Calculator` в `src/pages/SeoCertificationCentersPage.tsx`. Списки регионов (11) и направлений (6 slug'ов `cert_*`) в коде уже совпадают с инструкцией — их не трогаем.

## Что меняется

1. **Эндпоинт и ключ** (сейчас указывает на другой проект):
   - URL: `https://jvszjhyjmlurwblnwwzl.supabase.co/functions/v1/wordstat-forecast`
   - Ключ: `sb_publishable__cTOq3yXH---9tEpi0c-wQ_tNeSVN-Q`
   - Переопределение через `VITE_WORDSTAT_API_URL` / `VITE_WORDSTAT_API_KEY` сохраняется. Другие страницы (водоочистка, с/х техника, Китай, ландшафт) не трогаем.

2. **Тело запроса** — ровно по инструкции: `regions`, `calculator`, `segments`, `segmentTitles`, `currentTraffic`, `site`. Убираем лишние поля `cityId` и `regionTitle`, которые сейчас добавляются. Значение `calculator` меняем на `"Центры сертификации"`.

3. **Ошибки**: добавляем маппинг `invalid_city` → «Выберите хотя бы один регион продвижения» (по инструкции пустой `regions` возвращает именно `invalid_city`, сейчас у нас текст про город не показывается). Остальные коды (`invalid_object_type`, `invalid_traffic`, `unauthorized`, `wordstat_rate_limit`, `wordstat_unavailable`, `internal_error`) уже покрыты.

4. **Карточка «Текущий трафик»** сейчас ошибочно показывает `potentialTraffic`. Исправляем на введённое значение `currentTraffic`, а `potentialTraffic` выводим в карточке «Потенциальный трафик».

## Итоговые 6 карточек

| Заголовок | Значение | Подпись |
|---|---|---|
| Текущий трафик | `currentTraffic` (ввод) | посетителей сайта / мес |
| Потенциальный трафик | `potentialTraffic` | возможный трафик / мес |
| Потенциал роста трафика | `additionalTraffic` | прирост / мес |
| Текущие заявки | `currentLeads` | заявок сейчас / мес |
| Потенциальные заявки | `additionalLeads` | дополнительных заявок / мес |
| Прогноз заявок / мес | `forecastLeads` (акцент) | прогноз на плато SEO |

Строка под карточками с `config` (CTR, доля инфо-трафика, конверсия) и индикатор `meta.cacheHit` / `updatedAt` остаются как есть. График «Прогноз трафика · 12 месяцев» тоже без изменений (интерполяция от `currentTraffic` к `potentialTraffic`).

## Проверка

Открыть `/seo/certification-centers`, выбрать регионы и направления, указать трафик и сайт, выполнить расчёт: убедиться, что запрос уходит на новый домен с корректным телом и приходит `success: true`, а значения карточек совпадают с `metrics` из ответа.
