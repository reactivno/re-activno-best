import { useEffect, useState, type RefObject } from "react";

/**
 * Watches a container holding a Bitrix24 inline form.
 * When the "Спасибо, ваше сообщение отправлено" screen appears,
 * hides the whole container after ~1.5s so the user sees the page again.
 */
export function useBitrixInlineAutoHide(ref: RefObject<HTMLElement>, delay = 1500) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let timer: number | undefined;

    const check = () => {
      // Bitrix24 success screen markers (varies across form versions)
      const success = el.querySelector(
        '.b24-form-success, .b24-form-sent, .b24-form-state-sent, [class*="b24-form-success"], [class*="form-success"]'
      );
      if (success && timer === undefined) {
        timer = window.setTimeout(() => setHidden(true), delay);
      }
    };

    const obs = new MutationObserver(check);
    obs.observe(el, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
    check();

    return () => {
      obs.disconnect();
      if (timer !== undefined) clearTimeout(timer);
    };
  }, [ref, delay]);

  return hidden;
}
