import React, { useEffect, useRef } from 'react';

/**
 * Interactive horizontal auto-scrolling marquee that supports manual touch swiping,
 * desktop click-and-drag, and uninterrupted vertical page scrolling on mobile.
 */
export const AutoScrollMarquee = ({
  items,
  renderItem,
  fadeColor = '#FAF9F6',
  speed = 28,
  className = '',
}) => {
  const scrollRef = useRef(null);
  const pausedRef = useRef(false);
  const resumeTimerRef = useRef(null);
  const dragRef = useRef({ active: false, startX: 0, startScrollLeft: 0 });

  const pauseAutoScroll = () => {
    pausedRef.current = true;
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
  };

  const scheduleResume = (delay = 1200) => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      pausedRef.current = false;
    }, delay);
  };

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frameId;
    let lastTime = performance.now();
    let subPixelCarry = 0;

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;
      const el = scrollRef.current;

      if (el && !pausedRef.current && !dragRef.current.active) {
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0) {
          subPixelCarry += speed * dt;
          const step = Math.floor(subPixelCarry);
          if (step >= 1) {
            subPixelCarry -= step;
            el.scrollLeft += step;
            if (el.scrollLeft >= halfWidth) {
              el.scrollLeft -= halfWidth;
            }
          }
        }
      }
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frameId);
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, [speed]);

  return (
    <div className={`relative -mx-4 sm:mx-0 ${className}`}>
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-14 z-10"
        style={{ background: `linear-gradient(to right, ${fadeColor}, transparent)` }}
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-14 z-10"
        style={{ background: `linear-gradient(to left, ${fadeColor}, transparent)` }}
      />

      <div
        ref={scrollRef}
        onTouchStart={pauseAutoScroll}
        onTouchEnd={() => scheduleResume(1400)}
        onMouseEnter={pauseAutoScroll}
        onMouseLeave={() => {
          dragRef.current.active = false;
          scheduleResume(600);
        }}
        onMouseDown={(e) => {
          const el = scrollRef.current;
          if (!el) return;
          pauseAutoScroll();
          dragRef.current = {
            active: true,
            startX: e.pageX,
            startScrollLeft: el.scrollLeft,
          };
        }}
        onMouseMove={(e) => {
          if (!dragRef.current.active) return;
          const el = scrollRef.current;
          if (!el) return;
          e.preventDefault();
          el.scrollLeft = dragRef.current.startScrollLeft - (e.pageX - dragRef.current.startX);
        }}
        onMouseUp={() => {
          dragRef.current.active = false;
          scheduleResume(1000);
        }}
        onScroll={(e) => {
          const el = e.currentTarget;
          const halfWidth = el.scrollWidth / 2;
          if (halfWidth > 0 && el.scrollLeft >= halfWidth) {
            el.scrollLeft -= halfWidth;
          }
        }}
        className="overflow-x-auto no-scrollbar select-none cursor-grab active:cursor-grabbing px-4 sm:px-0"
      >
        <div className="flex gap-3 sm:gap-4 w-max pr-3 sm:pr-4">
          {[0, 1].map((dupIndex) =>
            items.map((item, idx) => (
              <React.Fragment key={`${dupIndex}-${idx}`}>
                {renderItem(item, idx, dupIndex === 1)}
              </React.Fragment>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
