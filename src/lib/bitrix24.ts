/**
 * Opens the Bitrix24 CRM form (click type).
 * The loader script is injected in index.html and creates a hidden trigger element.
 * We find and click that trigger, or fall back to creating one.
 */
export function openBitrix24Form() {
  // Bitrix24 click forms attach to elements with data-b24-form attribute
  // Try to find the trigger element the script creates
  const trigger = document.querySelector('[data-b24-form="click/148/49t3ui"]') as HTMLElement | null;
  if (trigger) {
    trigger.click();
    return;
  }

  // Fallback: create a temporary trigger element
  const el = document.createElement('div');
  el.setAttribute('data-b24-form', 'click/148/49t3ui');
  el.setAttribute('data-skip-moving', 'true');
  el.style.display = 'none';
  document.body.appendChild(el);

  // Give Bitrix24 a moment to attach the handler, then click
  setTimeout(() => {
    el.click();
    // Clean up after a bit
    setTimeout(() => el.remove(), 1000);
  }, 100);
}
