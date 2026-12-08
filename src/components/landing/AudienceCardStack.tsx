import * as React from 'react';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

export interface AudienceCardStackProps {
  children: React.ReactNode;
  className?: string;
}

const BASE_TOP_OFFSET = 96; // Clears sticky HeaderMenu (z-50)
const STACK_STEP_PX = 20; // Visible peeking edge of each stacked card

/**
 * Sticky stacking deck wrapper for the Audience FeatureContainer cards.
 * - Desktop (>= 1024px and viewport height >= 700px): cards stick in sequence
 *   with a subtle depth scale on overlapped cards, then resume normal scroll.
 * - Mobile / smaller viewports & reduced-motion: standard vertical scroll.
 */
export const AudienceCardStack: React.FC<AudienceCardStackProps> = ({
  children,
  className,
}) => {
  const items = React.Children.toArray(children);
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [scales, setScales] = useState<number[]>(() => items.map(() => 1));
  const [isStackEnabled, setIsStackEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const desktopQuery = window.matchMedia(
      '(min-width: 1024px) and (min-height: 700px)'
    );
    const reducedMotionQuery = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );

    const evaluateEnabled = () => {
      const enabled = desktopQuery.matches && !reducedMotionQuery.matches;
      setIsStackEnabled(enabled);
      if (!enabled) {
        setScales(items.map(() => 1));
      }
    };

    evaluateEnabled();

    desktopQuery.addEventListener('change', evaluateEnabled);
    reducedMotionQuery.addEventListener('change', evaluateEnabled);

    return () => {
      desktopQuery.removeEventListener('change', evaluateEnabled);
      reducedMotionQuery.removeEventListener('change', evaluateEnabled);
    };
  }, [items.length]);

  useEffect(() => {
    if (!isStackEnabled) return;

    let rafId: number | null = null;

    const updateScales = () => {
      rafId = null;
      const nextScales = items.map((_, idx) => {
        // The last card is always on top and never scales down
        if (idx === items.length - 1) return 1;

        const currentEl = slotRefs.current[idx];
        const nextEl = slotRefs.current[idx + 1];
        if (!currentEl || !nextEl) return 1;

        const currentTop = BASE_TOP_OFFSET + idx * STACK_STEP_PX;
        const nextRect = nextEl.getBoundingClientRect();
        const currentRect = currentEl.getBoundingClientRect();

        // Progress from 0 (next card is still below) to 1 (next card docked over current)
        const cardHeight = Math.max(currentRect.height, 1);
        const distanceToDock = nextRect.top - (currentTop + STACK_STEP_PX);
        const progress = Math.min(
          1,
          Math.max(0, 1 - distanceToDock / cardHeight)
        );

        // Subtle scale down as subsequent cards stack on top
        let targetScale = 1 - progress * 0.035;

        // If a card two slots ahead also overlaps, gently deepen the stack
        const afterNextEl = slotRefs.current[idx + 2];
        if (afterNextEl) {
          const afterNextRect = afterNextEl.getBoundingClientRect();
          const afterDistance =
            afterNextRect.top - (currentTop + STACK_STEP_PX * 2);
          const afterProgress = Math.min(
            1,
            Math.max(0, 1 - afterDistance / cardHeight)
          );
          targetScale -= afterProgress * 0.025;
        }

        return Number(targetScale.toFixed(4));
      });

      setScales((prev) => {
        const unchanged =
          prev.length === nextScales.length &&
          prev.every((val, i) => Math.abs(val - nextScales[i]) < 0.0005);
        return unchanged ? prev : nextScales;
      });
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScales);
      }
    };

    updateScales();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [isStackEnabled, items.length]);

  return (
    <div className={cn('w-full flex flex-col gap-8 lg:gap-12', className)}>
      {items.map((child, idx) => {
        const stickyTop = BASE_TOP_OFFSET + idx * STACK_STEP_PX;
        const scale = isStackEnabled ? (scales[idx] ?? 1) : 1;

        return (
          <div
            key={idx}
            ref={(el) => {
              slotRefs.current[idx] = el;
            }}
            style={
              isStackEnabled
                ? {
                    position: 'sticky',
                    top: `${stickyTop}px`,
                    zIndex: idx + 1,
                  }
                : undefined
            }
            className="w-full"
          >
            <div
              style={
                isStackEnabled
                  ? {
                      transform: `scale(${scale})`,
                      transformOrigin: 'top center',
                    }
                  : undefined
              }
              className="w-full will-change-transform transition-transform duration-100 ease-out motion-reduce:transition-none"
            >
              {child}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default AudienceCardStack;
