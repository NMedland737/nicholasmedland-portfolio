'use client';

import { useEffect, useState } from 'react';

export default function Pip() {
  const [pressed, setPressed] = useState(false);

  return (
    <div className={`pip-intro ${pressed ? 'pip-awake' : ''}`}>
      <button type="button" className="pip" onClick={() => setPressed((value) => !value)} aria-pressed={pressed} aria-label="Press Pip's antenna">
        <span className="pip-antenna" />
        <span className="pip-face"><i /><i /><b>{pressed ? 'ᴗ' : '—'}</b></span>
        <span className="pip-body"><i /><i /></span>
      </button>
      <p><b>Pip</b> · project guide<br /><span>{pressed ? 'Good. It works.' : 'Press the antenna.'}</span></p>
    </div>
  );
}

export function PipMini({ label = 'Pip' }: { label?: string }) {
  return (
    <span className="pip-mini" aria-label={label} role="img">
      <i /><i /><b>ᴗ</b>
    </span>
  );
}

export function PipWalker() {
  return (
    <span className="pip-walker" aria-hidden="true">
      <span className="pip-walker-antenna" />
      <span className="pip-walker-face"><i /><i /><b>ᴗ</b></span>
      <span className="pip-walker-body"><i /><i /></span>
      <span className="pip-walker-foot pip-walker-foot-left" />
      <span className="pip-walker-foot pip-walker-foot-right" />
    </span>
  );
}

export function PipRail() {
  const [pipMessage, setPipMessage] = useState<string | null>(null);

  useEffect(() => {
    let frame = 0;
    const updatePip = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const stops = Array.from(document.querySelectorAll<HTMLElement>('[data-pip-note]'));
        const target = window.innerHeight * .42;
        const closest = stops.reduce<HTMLElement | null>((best, stop) => {
          if (!best) return stop;
          return Math.abs(stop.getBoundingClientRect().top - target) < Math.abs(best.getBoundingClientRect().top - target) ? stop : best;
        }, null);
        setPipMessage(closest?.dataset.pipNote || null);
      });
    };
    updatePip();
    window.addEventListener('scroll', updatePip, { passive: true });
    window.addEventListener('resize', updatePip);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', updatePip);
      window.removeEventListener('resize', updatePip);
    };
  }, []);

  return (
    <aside className="pip-project-rail" aria-live="polite">
      <span />
      <div className="pip-rail-sticky">
        <PipWalker />
        {pipMessage && <p key={pipMessage}>{pipMessage}</p>}
      </div>
    </aside>
  );
}
