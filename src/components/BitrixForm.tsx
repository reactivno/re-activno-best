import React, { useEffect, useRef, useState } from 'react';
import { Bitrix24Form } from 'react-bitrix24-form';

interface BitrixFormProps {
  src: string;
  data: string;
  /** Automatically hide (inline) / close (popup) the form after a successful submission. */
  autoCloseOnSuccess?: boolean;
  /** Delay in ms before closing (default 1500). */
  autoCloseDelay?: number;
}

const SUCCESS_SELECTORS = [
  '.b24-form-success',
  '.b24-form-sent',
  '.b24-form-state-sent',
];

let popupObserverRefCount = 0;
let popupObserver: MutationObserver | null = null;
const popupClosed = new WeakSet<Element>();

function ensurePopupObserver(delay: number) {
  popupObserverRefCount += 1;
  if (popupObserver) return;

  const scan = () => {
    document.querySelectorAll('.b24-window').forEach((win) => {
      if (popupClosed.has(win)) return;
      const success = SUCCESS_SELECTORS.some((sel) => win.querySelector(sel));
      if (!success) return;
      popupClosed.add(win);
      window.setTimeout(() => {
        const closeBtn = win.querySelector<HTMLElement>('.b24-window-close');
        if (closeBtn) {
          closeBtn.click();
        } else {
          (win as HTMLElement).style.display = 'none';
        }
      }, delay);
    });
  };

  popupObserver = new MutationObserver(scan);
  popupObserver.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  scan();
}

function releasePopupObserver() {
  popupObserverRefCount = Math.max(0, popupObserverRefCount - 1);
  if (popupObserverRefCount === 0 && popupObserver) {
    popupObserver.disconnect();
    popupObserver = null;
  }
}

const BitrixForm: React.FC<BitrixFormProps> = ({ src, data, autoCloseOnSuccess = false, autoCloseDelay = 1500 }) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);
  const [hidden, setHidden] = useState(false);

  // Inline: hide the wrapper after success
  useEffect(() => {
    if (!autoCloseOnSuccess) return;
    const root = wrapperRef.current;
    if (!root) return;

    const checkSuccess = () => {
      const found = SUCCESS_SELECTORS.some((sel) => root.querySelector(sel));
      if (found && timerRef.current == null) {
        timerRef.current = window.setTimeout(() => setHidden(true), autoCloseDelay);
      }
    };

    const observer = new MutationObserver(checkSuccess);
    observer.observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
    checkSuccess();

    return () => {
      observer.disconnect();
      if (timerRef.current != null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [autoCloseOnSuccess, autoCloseDelay]);

  // Popup: observe document body for the Bitrix window and auto-close on success
  useEffect(() => {
    if (!autoCloseOnSuccess) return;
    ensurePopupObserver(autoCloseDelay);
    return () => releasePopupObserver();
  }, [autoCloseOnSuccess, autoCloseDelay]);

  if (hidden) return null;

  return (
    <div ref={wrapperRef}>
      <Bitrix24Form src={src} data={data} />
    </div>
  );
};

export default BitrixForm;
