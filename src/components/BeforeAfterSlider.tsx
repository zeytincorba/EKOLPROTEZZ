import React, { useCallback, useRef, useState, useEffect } from 'react';

type Props = {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel: string;
  afterLabel: string;
  dragHint: string;
  alt?: string;
};

export default function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeLabel,
  afterLabel,
  dragHint,
  alt = ''
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pct, setPct] = useState(50);
  const dragging = useRef(false);

  const setFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = clientX - rect.left;
    const p = Math.min(100, Math.max(0, (x / rect.width) * 100));
    setPct(p);
  }, []);

  const onPointerDown = useCallback(
    (e: React.PointerEvent) => {
      dragging.current = true;
      (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
      setFromClientX(e.clientX);
    },
    [setFromClientX]
  );

  useEffect(() => {
    const stop = () => {
      dragging.current = false;
    };
    const move = (e: PointerEvent) => {
      if (!dragging.current) return;
      setFromClientX(e.clientX);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', stop);
    window.addEventListener('pointercancel', stop);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', stop);
      window.removeEventListener('pointercancel', stop);
    };
  }, [setFromClientX]);

  return (
    <figure className="group relative w-full rounded-2xl overflow-hidden border border-white/10 bg-charcoal shadow-[0_24px_64px_-12px_rgba(0,0,0,0.45)]">
      <div
        ref={containerRef}
        className="relative aspect-[4/5] sm:aspect-[3/4] w-full cursor-ew-resize touch-pan-y select-none"
        onPointerDown={(e) => {
          if ((e.target as HTMLElement).closest('[data-handle]')) return;
          dragging.current = true;
          setFromClientX(e.clientX);
        }}
        role="img"
        aria-label={alt || `${beforeLabel} / ${afterLabel}`}
      >
        {/* Bottom: after (right side visible by default); top: before clipped from left so left = before */}
        <img src={afterSrc} alt="" className="absolute inset-0 w-full h-full object-cover pointer-events-none" draggable={false} />
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - pct}% 0 0)` }}
        >
          <img src={beforeSrc} alt="" className="absolute inset-0 w-full h-full object-cover" draggable={false} />
        </div>

        <div
          className="absolute top-4 left-4 z-20 rounded-full bg-black/60 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-white/90 backdrop-blur-sm pointer-events-none"
        >
          {dragHint}
        </div>
        <div
          className="absolute top-0 bottom-0 w-px bg-white/90 shadow-lg z-10 pointer-events-none"
          style={{ left: `${pct}%`, transform: 'translateX(-50%)' }}
        />
        <button
          type="button"
          data-handle
          aria-label={dragHint}
          onPointerDown={onPointerDown}
          className="absolute top-1/2 z-20 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-charcoal/90 text-white shadow-lg transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          style={{ left: `${pct}%` }}
        >
          <span className="flex gap-0.5" aria-hidden>
            <span className="h-3 w-0.5 rounded-full bg-white/80" />
            <span className="h-3 w-0.5 rounded-full bg-white/80" />
          </span>
        </button>

        <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] flex justify-between gap-4 bg-gradient-to-t from-charcoal/90 via-charcoal/40 to-transparent px-4 pb-4 pt-16 sm:px-5 sm:pb-5">
          <span className="rounded-full bg-black/45 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-white/95 backdrop-blur-sm border border-white/10">
            {beforeLabel}
          </span>
          <span className="rounded-full bg-black/45 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-gold/95 backdrop-blur-sm border border-gold/25">
            {afterLabel}
          </span>
        </figcaption>
      </div>
      <p className="sr-only">{dragHint}</p>
    </figure>
  );
}
