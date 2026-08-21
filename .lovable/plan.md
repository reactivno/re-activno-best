# Обновление endpoint и ключа Wordstat-калькуляторов

Меняем fallback URL и publishable-ключ для всех Wordstat-калькуляторов SEO-страниц.

## Что меняется

- Новый URL: `https://oeixwfzlcpwjycdvhsku.supabase.co/functions/v1/wordstat-forecast`
- Новый ключ: `sb_publishable_4UTk8unsUu5434sU2d3c6Q_sgkUPw6K`
- Сохраняем переопределение через `VITE_WORDSTAT_API_URL` / `VITE_WORDSTAT_API_KEY`.

## Файлы

- `src/pages/SeoWaterTreatmentPage.tsx` (строки ~440–446)
- `src/pages/SeoAgroMachineryPage.tsx` (строки ~711–717)
- `src/pages/SeoChinaDeliveryPage.tsx` (строки ~620–626)

## Что не трогаем

- `src/pages/ContextLandscapeDesignPage.tsx` — там отдельный endpoint `landscape-forecast` и тот же старый ключ. Если нужно, обновим отдельно.
- Логика payload, валидация ответа, обработка ошибок и UI калькуляторов остаются без изменений.

## Проверка

- Открыть `/seo/water-treatment`, `/seo/agro-machinery`, `/seo/china-delivery`.
- Выполнить расчёт на каждой и убедиться, что запрос уходит на новый домен и возвращает данные.
