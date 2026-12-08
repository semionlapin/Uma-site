import * as React from 'react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { UspCard } from '@/components/ui';
import { cn } from '@/lib/utils';

export interface AndMoreCardItem {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

export interface AndMoreSectionProps {
  title: string;
  cards: AndMoreCardItem[];
  className?: string;
}

export const AndMoreSection: React.FC<AndMoreSectionProps> = ({
  title,
  cards,
  className,
}) => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);
  const [typedCount, setTypedCount] = useState(0);
  const [cardsVisible, setCardsVisible] = useState(false);
  const [caretDone, setCaretDone] = useState(false);
  const hasPlayedRef = useRef(false);

  const chars = useMemo(() => Array.from(title), [title]);

  // Respect prefers-reduced-motion
  const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  // Trigger reveal once when scrolled into view
  useEffect(() => {
    if (inView) return;

    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      hasPlayedRef.current = true;
      setInView(true);
      setTypedCount(chars.length);
      setCardsVisible(true);
      setCaretDone(true);
      return;
    }

    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [inView, chars.length]);

  // Typewriter effect for the heading, followed by staggered card reveal
  useEffect(() => {
    if (!inView) return;

    // If locale changes after reveal has already completed, show new title immediately
    if (hasPlayedRef.current) {
      setTypedCount(chars.length);
      setCardsVisible(true);
      setCaretDone(true);
      return;
    }

    if (prefersReducedMotion() || chars.length === 0) {
      hasPlayedRef.current = true;
      setTypedCount(chars.length);
      setCardsVisible(true);
      setCaretDone(true);
      return;
    }

    // Keep total typing duration brisk (~420ms–650ms) across all languages
    const stepMs = Math.max(32, Math.min(62, Math.round(560 / chars.length)));
    let current = 0;
    let caretTimer: ReturnType<typeof setTimeout> | undefined;
    let cardsTimer: ReturnType<typeof setTimeout> | undefined;

    const interval = setInterval(() => {
      current += 1;
      setTypedCount(current);

      if (current >= chars.length) {
        clearInterval(interval);
        hasPlayedRef.current = true;

        // Reveal cards shortly after typing completes
        cardsTimer = setTimeout(() => {
          setCardsVisible(true);
        }, 120);

        // Fade out caret gently once typing finishes
        caretTimer = setTimeout(() => {
          setCaretDone(true);
        }, 420);
      }
    }, stepMs);

    return () => {
      clearInterval(interval);
      if (cardsTimer) clearTimeout(cardsTimer);
      if (caretTimer) clearTimeout(caretTimer);
    };
  }, [inView, chars.length]);

  const typedText = chars.slice(0, typedCount).join('');

  return (
    <div
      ref={sectionRef}
      className={cn(
        'w-full flex flex-col items-center gap-12 md:gap-16',
        className
      )}
    >
      {/* Subheading: "А ещё..." with zero-shift typewriter reveal */}
      <div className="flex flex-col items-center gap-2 pt-4">
        <h3
          className="text-h3 text-text-neutral text-center relative inline-grid place-items-center"
          aria-label={title}
        >
          {/* Invisible placeholder preserves exact width/height to prevent layout shift */}
          <span className="invisible col-start-1 row-start-1" aria-hidden="true">
            {title}
          </span>

          {/* Visible typed text + subtle blinking caret */}
          <span
            className="col-start-1 row-start-1 inline-flex items-center justify-center whitespace-pre"
            aria-hidden="true"
          >
            <span>{typedText}</span>
            <span
              className={cn(
                'inline-block w-[2.5px] h-[0.95em] ml-1 rounded-full bg-surface-brand align-middle transition-opacity duration-300',
                inView && !caretDone
                  ? 'opacity-100 andmore-caret-blink'
                  : 'opacity-0'
              )}
            />
          </span>
        </h3>
      </div>

      {/* 3-Column USP Benefits Grid with sequential scale pop-in */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
        {cards.map((card, idx) => (
          <div
            key={idx}
            style={{
              animationDelay: cardsVisible ? `${idx * 320}ms` : undefined,
            }}
            className={cn(
              'w-full will-change-transform',
              cardsVisible
                ? 'andmore-card-pop'
                : 'opacity-0 scale-[0.88] pointer-events-none'
            )}
          >
            <UspCard
              title={card.title}
              description={card.description}
              icon={card.icon}
              tileVariant="brand"
              className="w-full h-full"
            />
          </div>
        ))}
      </div>

      <style>{`
        @keyframes kf_andmore_caret {
          0%, 45% { opacity: 1; }
          55%, 100% { opacity: 0.15; }
        }
        @keyframes kf_andmore_card_pop {
          0% {
            opacity: 0;
            transform: scale(0.86);
          }
          18% {
            opacity: 1;
          }
          70% {
            opacity: 1;
            transform: scale(1.02);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }
        .andmore-caret-blink {
          animation: kf_andmore_caret 0.7s ease-in-out infinite;
        }
        .andmore-card-pop {
          opacity: 0;
          transform: scale(0.86);
          animation: kf_andmore_card_pop 340ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        @media (prefers-reduced-motion: reduce) {
          .andmore-caret-blink {
            animation: none !important;
          }
          .andmore-card-pop {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>
    </div>
  );
};

export default AndMoreSection;
