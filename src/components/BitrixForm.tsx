import React, { useEffect, useRef, useState } from 'react';
import { Bitrix24Form } from 'react-bitrix24-form';

interface BitrixFormProps {
  src: string;
  data: string;
  /** Automatically hide the form container after a successful submission. */
  autoCloseOnSuccess?: boolean;
  /** Delay in ms before hiding (default 1500). */
  autoCloseDelay?: number;
}

const SUCCESS_SELECTORS = [
  '.b24-form-success',
  '.b24-form-sent',
  '.b24-form-state-sent',
  '.b24-form-padding-side .b24-form-success',
];

const BitrixForm: React.FC<BitrixFormProps> = ({ src, data, autoCloseOnSuccess = false, autoCloseDelay = 1500 }) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (!autoCloseOnSuccess) return;
    const root = wrapperRef.current;
    if (!root) return;

    const checkSuccess = () => {
      const found = SUCCESS_SELECTORS.some((sel) => root.querySelector(sel));
      if (found && timerRef.current == null) {
        timerRef.current = window.setTimeout(() => {
          setHidden(true);
        }, autoCloseDelay);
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

  if (hidden) return null;

  return (
    <div ref={wrapperRef}>
      <Bitrix24Form src={src} data={data} />
    </div>
  );
};

export default BitrixForm;
