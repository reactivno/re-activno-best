# План: Обновить URL и ключ Wordstat на странице ландшафтного дизайна

## Задача
Заменить устаревшие fallback-значения URL и Publishable-ключа калькулятора потенциала в `src/pages/ContextLandscapeDesignPage.tsx` на новые значения бэкенда V4, уже используемые на SEO-страницах.

## Что меняем

### 1. URL edge-функции
- **Текущее значение:** `https://biyxhmlzgtxplutjjqlh.supabase.co/functions/v1/landscape-forecast`
- **Новое значение:** `https://oeixwfzlcpwjycdvhsku.supabase.co/functions/v1/landscape-forecast`

### 2. Publishable-ключ
- **Текущее значение:** `sb_publishable_FB0Zp8uHYxvGeEPIa9AFpw_SZ5OdEMV`
- **Новое значение:** `sb_publishable_4UTk8unsUu5434sU2d3c6Q_sgkUPw6K`

## Проверка
- После правки отправить тестовый `curl` к новому endpoint с типичным payloadом страницы, чтобы убедиться, что ответ приходит корректно (`success: true`).
- Если payload ландшафтного калькулятора окажется несовместим с V4 endpoint, зафиксировать это и вынести в отдельную задачу — в рамках текущей задачи меняем только URL и ключ.
