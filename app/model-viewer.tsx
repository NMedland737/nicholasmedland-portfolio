'use client';

import { createElement, useEffect, useRef, useState } from 'react';

type ModelProps = { src: string; alt: string; compact?: boolean };

export default function ModelViewer({ src, alt, compact = false }: ModelProps) {
  const container = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<'waiting' | 'ready' | 'failed'>('waiting');

  useEffect(() => {
    let active = true;
    const element = container.current!;
    const fail = () => { if (active) setState('failed'); };

    // Wait until a card is close to the screen before loading the 3D library.
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      import('@google/model-viewer').then(() => {
        if (active) setState('ready');
      }).catch(fail);
    }, { rootMargin: '300px' });
    observer.observe(element);
    element.addEventListener('error', fail, true);
    return () => {
      active = false;
      observer.disconnect();
      element.removeEventListener('error', fail, true);
    };
  }, []);

  return (
    <div className="model" ref={container}>
      {state === 'failed' && <a href={src} download>Download 3D model</a>}
      {state === 'waiting' && <span>Loading 3D model…</span>}
      {state === 'ready' && createElement('model-viewer', {
        src,
        alt,
        'camera-controls': true,
        'disable-zoom': compact,
        'auto-rotate': !compact && !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        'rotation-per-second': '18deg',
        'shadow-intensity': '0.8',
        exposure: '1.05',
        loading: 'lazy',
        'interaction-prompt': 'none',
      })}
    </div>
  );
}
