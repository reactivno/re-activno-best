/**
 * Opens the Bitrix24 CRM form (click type).
 * Loads the script dynamically if not yet loaded, then triggers the form.
 */

let scriptLoaded = false;

function ensureBitrix24Script(): Promise<void> {
  return new Promise((resolve) => {
    if (scriptLoaded) {
      resolve();
      return;
    }

    // Check if already in DOM
    const existing = document.querySelector('script[src*="bitrix24.ru"]');
    if (existing) {
      scriptLoaded = true;
      resolve();
      return;
    }

    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://cdn-ru.bitrix24.ru/b2952919/crm/form/loader_148.js?' + (Date.now() / 180000 | 0);
    s.onload = () => {
      scriptLoaded = true;
      resolve();
    };
    s.onerror = () => {
      // Script may be blocked in preview iframe, still resolve
      scriptLoaded = true;
      resolve();
    };
    document.head.appendChild(s);
  });
}

export function openBitrix24Form(navigateToThanks?: () => void) {
  // Try to find and click existing B24 trigger
  const existing = document.querySelector('[data-b24-form="click/148/49t3ui"]') as HTMLElement | null;
  if (existing && existing.tagName !== 'SCRIPT') {
    existing.click();
    if (navigateToThanks) setTimeout(navigateToThanks, 1000);
    return;
  }

  // Ensure script is loaded, then create a trigger element
  ensureBitrix24Script().then(() => {
    let trigger = document.querySelector('div[data-b24-form="click/148/49t3ui"]') as HTMLElement | null;
    if (!trigger) {
      trigger = document.createElement('div');
      trigger.setAttribute('data-b24-form', 'click/148/49t3ui');
      trigger.setAttribute('data-skip-moving', 'true');
      trigger.style.display = 'none';
      document.body.appendChild(trigger);
    }

    setTimeout(() => {
      trigger!.click();
      if (navigateToThanks) setTimeout(navigateToThanks, 1000);
    }, 500);
  });
}
