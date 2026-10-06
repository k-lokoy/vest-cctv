import { useEffect, useId, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import './Modal.css';

type ModalProps = {
  title: string;
  trigger: ReactNode;
  triggerLabel: string;
  triggerClassName?: string;
  children: ReactNode;
};

export function Modal({
  title,
  trigger,
  triggerLabel,
  triggerClassName,
  children,
}: ModalProps) {
  const titleId = useId();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };

    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [open]);

  return (
    <>
      <button
        aria-label={triggerLabel}
        className={triggerClassName}
        onClick={() => setOpen(true)}
        type="button"
      >
        {trigger}
      </button>
      {open && createPortal(
        <div className="modal-backdrop">
          <section
            aria-labelledby={titleId}
            aria-modal="true"
            className="modal"
            role="dialog"
          >
            <button
              aria-label="Lukk"
              className="modal-close"
              onClick={() => setOpen(false)}
              type="button"
            >
              Lukk
            </button>
            <h2 id={titleId}>{title}</h2>
            {children}
          </section>
        </div>,
        document.body,
      )}
    </>
  );
}
