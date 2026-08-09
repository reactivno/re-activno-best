# Обновление endpoint и ключа калькулятора

Переключаем калькуляторы прогноза на новый проект бэкенда.

## Что меняется

- Новый URL функции: `https://biyxhmlzgtxplutjjqlh.supabase.co/functions/v1/wordstat-forecast`
- Новый publishable-ключ: `sb_publishable_FB0Zp8uHYxvGeEPIa9AFpw_SZ5OdEMV`

## Файлы

- `src/pages/SeoWaterTreatmentPage.tsx` (строки 439–445): заменить fallback-значения `WORDSTAT_API_URL` и `WORDSTAT_API_KEY`.
- `src/pages/SeoAgroMachineryPage.tsx` (строки 710–716): то же самое.

Логика запроса, payload и вывод результатов остаются без изменений. Переопределение через `VITE_WORDSTAT_API_URL` / `VITE_WORDSTAT_API_KEY` сохраняется.

## Проверка

Открыть `/seo/water-treatment` и `/seo/agro-machinery`, выполнить расчёт и убедиться, что запрос уходит на новый домен и возвращает данные.
