# Обновление endpoint и ключа во всех калькуляторах

Переключаем все калькуляторы на новый проект бэкенда.

## Новые значения

- Wordstat: `https://jvszjhyjmlurwblnwwzl.supabase.co/functions/v1/wordstat-forecast`
- Landscape: `https://jvszjhyjmlurwblnwwzl.supabase.co/functions/v1/landscape-forecast`
- Ключ (везде): `sb_publishable__cTOq3yXH---9tEpi0c-wQ_tNeSVN-Q`

## Файлы

- `src/pages/SeoWaterTreatmentPage.tsx` (строки 440–446) — URL + ключ
- `src/pages/SeoChinaDeliveryPage.tsx` (строки 644–650) — URL + ключ
- `src/pages/SeoAgroMachineryPage.tsx` (строки 711–717) — URL + ключ
- `src/pages/ContextLandscapeDesignPage.tsx` (строки 662–668) — landscape URL + ключ
- `src/pages/SeoCertificationCentersPage.tsx` — уже на новом endpoint и ключе, изменений не требуется

Логика запросов, payload и вывод результатов не меняются. Переопределение через `VITE_WORDSTAT_API_URL` / `VITE_WORDSTAT_API_KEY` / `VITE_LANDSCAPE_API_URL` / `VITE_LANDSCAPE_API_KEY` сохраняется.

## Проверка

Тестовый запрос curl к обоим новым endpoint'ам с типичным payload соответствующей страницы; затем проверка расчёта на `/seo/water-treatment`, `/seo/agro-machinery`, `/seo/china-delivery`, `/context/landscape-design`.
