"use client";

import React, { useEffect, useRef, useState } from 'react';

const SESSION_KEY = 'lf_heavy_luxury_preloader_v1';

const safeGetSession = (key: string): string | null => {
  try {
    return window.sessionStorage.getItem(key);
  } catch {
    return null;
  }
};

const safeSetSession = (key: string, value: string): void => {
  try {
    window.sessionStorage.setItem(key, value);
  } catch {
    // Restricted iframe / private mode storage blocked — ignore safely
  }
};

const Preloader: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const topRuleRef = useRef<HTMLDivElement>(null);
  const bottomRuleRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const brandRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const params = new URLSearchParams(window.location.search);
    const isAutostart = params.get('autostart') === '1';
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const alreadyPlayed = safeGetSession(SESSION_KEY) === '1';

    if (isAutostart || prefersReducedMotion || alreadyPlayed) {
      safeSetSession(SESSION_KEY, '1');
      setVisible(false);
      return;
    }

    setVisible(true);
  }, []);

  useEffect(() => {
    if (!visible) return;
    let cancelled = false;
    let ctx: { revert: () => void } | null = null;

    const finishPreloader = () => {
      if (cancelled) return;
      safeSetSession(SESSION_KEY, '1');
      window.__lenis?.start();
      setVisible(false);
    };

    // Hard failsafe guarantees Preloader can NEVER stay stuck blocking the UI
    const failsafeTimer = window.setTimeout(finishPreloader, 2800);

    const runTimeline = async () => {
      try {
        const { default: gsap } = await import('gsap');
        if (cancelled || !rootRef.current) return;

        window.__lenis?.stop();

        ctx = gsap.context(() => {
          const counterState = { val: 0 };

          gsap.set([topRuleRef.current, bottomRuleRef.current], {
            scaleX: 0,
            transformOrigin: 'left center',
          });
          gsap.set(labelRef.current, { y: 6, opacity: 0 });
          gsap.set(brandRef.current, { y: 32, opacity: 0, filter: 'blur(10px)' });
          gsap.set(progressBarRef.current, { scaleX: 0, transformOrigin: 'left center' });
          gsap.set(rootRef.current, { clipPath: 'inset(0% 0% 0% 0%)' });

          const tl = gsap.timeline({
            onComplete: finishPreloader,
          });

          tl.to([topRuleRef.current, bottomRuleRef.current], {
            scaleX: 1,
            duration: 0.35,
            ease: 'power3.out',
            stagger: 0.06,
          })
            .to(
              labelRef.current,
              {
                y: 0,
                opacity: 1,
                duration: 0.25,
                ease: 'power3.out',
              },
              '-=0.18'
            )
            .to(
              brandRef.current,
              {
                y: 0,
                opacity: 1,
                filter: 'blur(0px)',
                duration: 0.42,
                ease: 'expo.out',
              },
              '-=0.12'
            )
            .to(
              progressBarRef.current,
              {
                scaleX: 1,
                duration: 0.72,
                ease: 'power2.inOut',
              },
              '-=0.15'
            )
            .to(
              counterState,
              {
                val: 100,
                duration: 0.72,
                ease: 'power2.inOut',
                onUpdate: () => {
                  if (counterRef.current) {
                    counterRef.current.textContent = Math.round(counterState.val)
                      .toString()
                      .padStart(3, '0');
                  }
                },
              },
              '<'
            )
            .set(rootRef.current, { pointerEvents: 'none' }, '+=0.1')
            .to(rootRef.current, {
              clipPath: 'inset(0% 0% 100% 0%)',
              duration: 0.65,
              ease: 'power4.inOut',
            });
        }, rootRef);
      } catch {
        finishPreloader();
      }
    };

    runTimeline();

    return () => {
      cancelled = true;
      window.clearTimeout(failsafeTimer);
      ctx?.revert();
      window.__lenis?.start();
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="fixed inset-0 z-[9999] bg-stone-950 text-stone-100 flex flex-col justify-between px-3 sm:px-4 md:px-5 lg:px-6 xl:px-7 2xl:px-8 3xl:px-10 py-8 sm:py-10 2xl:py-14 select-none pointer-events-auto"
    >
      {/* Top 1px Rule & Monospace Label */}
      <div className="w-full max-w-[2560px] mx-auto">
        <div ref={topRuleRef} className="w-full h-px bg-stone-800 mb-4" />
        <p
          ref={labelRef}
          className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.28em] text-stone-400"
        >
          CRP 06/181948 • PSICOLOGIA CLÍNICA &amp; TCC
        </p>
      </div>

      {/* Center Monogram / Editorial Brand */}
      <div className="my-auto flex flex-col items-center text-center px-4">
        <div ref={brandRef} className="flex flex-col items-center">
          <span className="font-serif italic text-stone-400 text-sm sm:text-base tracking-[0.2em] uppercase mb-2">
            Consultório Clínico
          </span>
          <span className="font-serif text-4xl sm:text-6xl md:text-7xl tracking-tighter text-white leading-none">
            Luiz Felipe
          </span>
        </div>
      </div>

      {/* Bottom Progress Bar (1px) + 000 -> 100 Tabular Counter */}
      <div className="w-full max-w-[2560px] mx-auto">
        <div className="flex items-center justify-between mb-3 font-mono text-xs tracking-[0.2em] text-stone-400">
          <span>CARREGANDO EXPERIÊNCIA</span>
          <span ref={counterRef} className="tabular-nums text-white">
            000
          </span>
        </div>
        <div className="w-full h-px bg-stone-800/80 overflow-hidden">
          <div ref={progressBarRef} className="w-full h-full bg-white" />
        </div>
        <div ref={bottomRuleRef} className="w-full h-px bg-stone-900 mt-4" />
      </div>
    </div>
  );
};

export default Preloader;
