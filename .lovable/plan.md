## Задача
На странице `/seo/water-treatment` в калькулятор потенциала добавить необязательное текстовое поле «Ваш сайт» — по аналогии с полем на `/seo/agro-machinery`.

## Файл
`src/pages/SeoWaterTreatmentPage.tsx`, компонент `Calculator` (строки ~447–595).

## Изменения

1. **Состояние**: добавить `const [site, setSite] = useState<string>("");` рядом с существующими `useState` (после `currentTraffic`).

2. **UI поля** — вставить новый блок в форму между слайдером трафика и кнопкой «Рассчитать» (между строками 574 и 577):
   - Label: «Ваш сайт» (стилистика идентична остальным лейблам: `text-[10px] font-mono uppercase tracking-widest text-offwhite/40 block mb-3`).
   - `<input type="url" placeholder="example.ru" />` с классами как у существующих `select` (`w-full bg-navy ring-1 ring-white/10 px-4 py-3 text-sm focus:ring-orange outline-none`).
   - Подпись под полем: «Необязательно» — `text-[10px] font-mono text-offwhite/30 mt-2`.

3. **Отправка в API** — в `handleCalculate` (строка 471) в тело запроса добавить `site` только если строка непустая:
   ```ts
   body: JSON.stringify({ cityId, currentTraffic, objectType, ...(site.trim() ? { site: site.trim() } : {}) })
   ```

## Что НЕ меняется
- Логика расчёта, формулы, набор метрик, график, плашка отрицательного графика.
- Селекты «Город», «Тип объекта», слайдер трафика, кнопка и обработка ошибок.
- Страница `/seo/agro-machinery` и остальные страницы.
