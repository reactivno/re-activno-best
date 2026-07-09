## Интеграция калькулятора с Wordstat Forecast API

Согласно присланной документации endpoint уже развёрнут:
`POST https://iothxdwmhifhukujqerh.supabase.co/functions/v1/wordstat-forecast`
с авторизацией `Bearer sb_publishable_...`.

Правки минимальные — весь UI (селекты, слайдер, карточки, состояния loading/error/success) уже готов под этот контракт. Нужно только переключить фронт с mock/переменной окружения на реальный endpoint и подстроить типы под фактический формат ответа.

### Что меняется в `src/pages/SeoWaterTreatmentPage.tsx` (компонент `Calculator`)

1. **`cityId` → строка.** В доке параметр типизирован как `string` (`"47"`, `"1"`, `"10174"`). Меняю тип в state и в body запроса с `number` на `string`. Значения `<option value>` уже строки — правки только в типах и в теле fetch.

2. **URL и авторизация.** Хардкодить публичные ключи в код можно (это publishable-ключ Supabase). Но чище — через `import.meta.env`:
   - `VITE_WORDSTAT_API_URL` = `https://iothxdwmhifhukujqerh.supabase.co/functions/v1/wordstat-forecast`
   - `VITE_WORDSTAT_API_KEY` = `sb_publishable_vzLf54ALveRnULiQGe6-hQ_rBCwmco_`
   с fallback-константами в коде на случай отсутствия env. Добавляю заголовок `Authorization: Bearer ${key}`.

3. **Формат ответа.** Успех = `{ success: true, metrics, config, meta, updatedAt, input, source }`. Ошибка = `{ success: false, error: { code, message } }`. Обновляю обработчик:
   - Если `res.ok && json.success === true` → success state, берём `json.metrics`, `json.config`, `json.meta`, `json.updatedAt`.
   - Иначе → маппим `json.error.code` на русский текст (таблица §3.8 уже реализована; добавлю недостающие: `invalid_object_type`, `invalid_traffic`, `unauthorized`).
   - Учитываю HTTP-статусы (401 / 429 / 5xx) как отдельные фолбэки, если тело не пришло.

4. **Метрики.** Сейчас рендерятся 6 карточек — оставляю; из ответа теперь приходит ещё `commercialDemand`, `commercialTraffic`, `infoTraffic` (не отображаются в UI, но сохраняются в `data` для возможного расширения). Подпись под сеткой продолжает читать `config.ctr / infoShare / conversionRate`.

5. **Бейдж кэша.** `meta.cacheHit` + `meta.cachedAt` (опционально) + `updatedAt` — уже отображается, только подставляю новые пути к полям.

### Что НЕ трогаем

- UI/вёрстка калькулятора, слайдер трафика, селекты, состояния loading/idle/error.
- Остальные секции страницы, шапка, подвал, Bitrix24 popup.
- Единый ТЗ-документ (`ТЗ_Калькулятор_SEO_Wordstat_единый.md`) — при желании обновлю отдельным шагом.

### Открытый вопрос

Publishable-ключ `sb_publishable_...` безопасно хранить в коде (это публичный ключ, как anon key). Хочешь через `.env` (`VITE_WORDSTAT_API_KEY`) или зашить константой прямо в файле?
