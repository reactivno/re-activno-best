/**
 * Opens the Bitrix24 CRM form (click type).
 * The loader script is injected in index.html.
 */
export function openBitrix24Form() {
  // Bitrix24 click forms register on the global b24form array
  const w = window as Window & { b24form?: (params: Record<string, string>) => void };
  if (typeof w.b24form === "function") {
    w.b24form({ id: "148", lang: "ru", sec: "49t3ui" });
  } else {
    // Fallback: scroll to CTA section if script hasn't loaded yet
    const el = document.getElementById("cta");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }
}
