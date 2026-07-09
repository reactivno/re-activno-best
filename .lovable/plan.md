# Перенос всех статических файлов в `public/`

## Цель
Убрать все ссылки на CDN (`/__l5e/assets-v1/...`, `*.asset.json`) и бандлерные импорты из `src/assets/`. Все изображения, иконки, логотипы, фото — только `public/images/...`, ссылки в коде — обычные строковые пути (`/images/...`).

## Что сейчас есть

**В `public/images/` уже лежат** (используются напрямую): большинство фото команды, кейсов, логотипы клиентов — 45 файлов.

**В `src/assets/` через CDN (`.asset.json`) — нужно перенести:**
- `cases/`: `diamare.png`, `frtmari.jpg`, `gaoksa.jpg`, `kmk.jpg`, `lumfer.jpg`, `sokruz.jpg`, `svetocenter.jpg` — используются в `src/pages/CasesPage.tsx`
- `team/`: `anastasiya.webp`, `anton.jpg`, `elena.png`, `elena-liliana.png`, `elena-liliana-new.png`, `natalya.webp`, `yaroslav.webp` — используются в `src/pages/SeoWaterTreatmentPage.tsx` и `src/components/sections/TeamSection.tsx`

**В `src/assets/` как бандлерные импорты (бинарники в репозитории) — нужно перенести:**
- `src/assets/blog/*.jpg` (10 файлов) → `public/images/blog/` — используются в `src/lib/blogArticles.ts`
- `src/assets/logo-reactivno.svg`, `logo.svg` → `public/images/` — используются в `src/pages/Index.tsx`, `src/components/SiteHeader.tsx`
- `src/assets/icon-*.png` (5 файлов) → `public/images/` — проверить использование, перенести если есть

**Inline CDN-ссылка:** в `TeamSection.tsx` фото Елены-Лилианы стоит как `/__l5e/assets-v1/452a96ee.../elena-liliana-new.png` — тоже заменить.

## Шаги

1. **Скачать CDN-ассеты** (14 файлов через `curl` по URL из `.asset.json`) и разложить:
   - `cases/*` → `public/images/cases/`
   - `team/*` → `public/images/team/`
   - Elena-Liliana-new → `public/images/team/elena-liliana-new.png`

2. **Переместить локальные бинарники** через `mv`:
   - `src/assets/blog/` → `public/images/blog/`
   - `src/assets/logo-reactivno.svg`, `logo.svg` → `public/images/`
   - `src/assets/icon-*.png` → `public/images/` (после проверки использования)

3. **Переписать импорты и ссылки** на строковые пути `/images/...`:
   - `src/pages/CasesPage.tsx` — убрать 7 импортов `*.asset.json`, заменить обращения `xxxImg.url` на `"/images/cases/xxx.jpg"`
   - `src/pages/SeoWaterTreatmentPage.tsx` — убрать 5 импортов `.asset.json`, заменить на строки
   - `src/lib/blogArticles.ts` — убрать 10 `import ... from "@/assets/blog/..."`, заменить на строки `/images/blog/...`
   - `src/pages/Index.tsx`, `src/components/SiteHeader.tsx` — заменить `import logoSvg from "@/assets/logo-reactivno.svg"` на `const logoSvg = "/images/logo-reactivno.svg"`
   - `src/components/sections/TeamSection.tsx` — заменить `/__l5e/assets-v1/.../elena-liliana-new.png` на `/images/team/elena-liliana-new.png`

4. **Удалить старое:**
   - Все `.asset.json` файлы через `lovable-assets delete` (чтобы не оставлять сирот на CDN — либо оставить пойнтеры, если хотите сохранить возможность отката; уточните)
   - Пустую папку `src/assets/` (кроме случаев, если она используется чем-то ещё)

5. **Проверка:** `bun run build`, визуальная проверка страниц `/`, `/cases`, `/articles`, `/seo/water-treatment`.

## Уточнение

По CDN-ассетам (`.asset.json`): **удалить их с CDN** после переноса (`lovable-assets delete`) или **оставить как резерв** (просто перестать ссылаться)? По умолчанию удалю, чтобы не платить за неиспользуемое хранилище — скажите, если нужно оставить.
