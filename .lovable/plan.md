## Что делаем

Обновляем fallback-константы `WORDSTAT_API_URL` и `WORDSTAT_API_KEY` на новые значения на обеих страницах-калькуляторах.

## Новые значения

- URL: `https://sybqyfunpdxrngfwqqru.supabase.co/functions/v1/wordstat-forecast`
- Key: `sb_publishable_lImDKPMKGLsR64DuFcbN9w_5uj0had5` (publishable, безопасно в клиентском коде)

## Файлы

1. `src/pages/SeoAgroMachineryPage.tsx` (строки ~710–716) — заменить URL и key в fallback.
2. `src/pages/SeoWaterTreatmentPage.tsx` (строки ~440–446) — то же самое.

Логика запросов, тела и обработка ответов не меняются. `.env` переменные не создаём (сейчас их и так нет, работают только fallback-и).

## Проверка

Быстрый TS-чек и визуальная проверка, что калькуляторы на `/seo/agro-machinery` и `/seo/water-treatment` шлют запрос на новый endpoint.
