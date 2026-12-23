'use client';

import { useLayoutEffect, useRef, type ReactNode } from 'react';

type DialogProps = {
  title: string;
  className: string;
  onDismiss: () => void;
  onStep?: (direction: number) => void;
  children: ReactNode;
};

// Native dialogs handle focus containment and return it to the previous layer
// when a full-screen photo is closed over an already-open gallery.
export default function Dialog({ title, className, onDismiss, onStep, children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      className={className}
      onCancel={(event) => {
        event.preventDefault();
        onDismiss();
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect();
        if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
          onDismiss();
        }
      }}
      onKeyDown={(event) => {
        if (!onStep || event.target instanceof HTMLVideoElement || event.altKey || event.metaKey) return;
        if (event.key === 'ArrowLeft') onStep(-1);
        if (event.key === 'ArrowRight') onStep(1);
      }}
    >
      {children}
    </dialog>
  );
}
