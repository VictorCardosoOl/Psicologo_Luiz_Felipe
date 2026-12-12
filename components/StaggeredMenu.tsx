'use client';

import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { gsap } from 'gsap';
import {
  buildTextCycleSequence,
  computeStaggerTimings,
  normalizePreLayerColors,
} from '../src/utils/staggeredMenu';
import './StaggeredMenu.css';

export interface StaggeredMenuItem {
  label: string;
  ariaLabel: string;
  link: string;
}

export interface StaggeredMenuSocialItem {
  label: string;
  link: string;
}

export interface StaggeredMenuProps {
  position?: 'left' | 'right';
  colors?: string[];
  items?: StaggeredMenuItem[];
  socialItems?: StaggeredMenuSocialItem[];
  displaySocials?: boolean;
  displayItemNumbering?: boolean;
  className?: string;
  logoUrl?: string;
  logoNode?: React.ReactNode;
  menuButtonColor?: string;
  openMenuButtonColor?: string;
  accentColor?: string;
  changeMenuColorOnOpen?: boolean;
  closeOnClickAway?: boolean;
  onMenuOpen?: () => void;
  onMenuClose?: () => void;
  onItemSelect?: (item: StaggeredMenuItem) => void;
  isFixed?: boolean;
  menuLabel?: string;
  closeLabel?: string;
  socialsTitle?: string;
  /** Smart Navbar integration: controls GPU-accelerated auto-hide when drawer is closed. */
  isHeaderVisible?: boolean;
  /** Smart Navbar integration: applies elevated frosted surface when scrolled down from top. */
  isHeaderElevated?: boolean;
}

export const StaggeredMenu: React.FC<StaggeredMenuProps> = ({
  position = 'right',
  colors = ['#d6d3d1', '#1c1917'],
  items = [],
  socialItems = [],
  displaySocials = true,
  displayItemNumbering = true,
  className,
  logoUrl,
  logoNode,
  menuButtonColor = '#1c1917',
  openMenuButtonColor = '#1c1917',
  changeMenuColorOnOpen = true,
  accentColor = '#57534e',
  isFixed = false,
  closeOnClickAway = true,
  onMenuOpen,
  onMenuClose,
  onItemSelect,
  menuLabel = 'Menu',
  closeLabel = 'Fechar',
  socialsTitle = 'Canais Diretos',
  isHeaderVisible = true,
  isHeaderElevated = false,
}: StaggeredMenuProps) => {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [textLines, setTextLines] = useState<string[]>([menuLabel]);

  const openRef = useRef(false);
  const portalRootRef = useRef<HTMLDivElement | null>(null);
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const panelRef = useRef<HTMLElement | null>(null);
  const preLayersRef = useRef<HTMLDivElement | null>(null);
  const preLayerElsRef = useRef<HTMLElement[]>([]);
  const plusHRef = useRef<HTMLSpanElement | null>(null);
  const plusVRef = useRef<HTMLSpanElement | null>(null);
  const iconRef = useRef<HTMLSpanElement | null>(null);
  const textInnerRef = useRef<HTMLSpanElement | null>(null);
  const textWrapRef = useRef<HTMLSpanElement | null>(null);
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);

  const openTlRef = useRef<gsap.core.Timeline | null>(null);
  const closeTweenRef = useRef<gsap.core.Tween | null>(null);
  const backdropTweenRef = useRef<gsap.core.Tween | null>(null);
  const spinTweenRef = useRef<gsap.core.Tween | null>(null);
  const textCycleAnimRef = useRef<gsap.core.Tween | null>(null);
  const textCycleRafRef = useRef<number | null>(null);
  const colorTweenRef = useRef<gsap.core.Tween | null>(null);

  const onMenuOpenRef = useRef(onMenuOpen);
  const onMenuCloseRef = useRef(onMenuClose);

  useEffect(() => {
    onMenuOpenRef.current = onMenuOpen;
    onMenuCloseRef.current = onMenuClose;
  }, [onMenuOpen, onMenuClose]);

  useEffect(() => {
    setMounted(true);
  }, []);

  const layerColors = useMemo(() => normalizePreLayerColors(colors), [colors]);

  // Initialize toggle icon & color inside header
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const icon = iconRef.current;
      const textInner = textInnerRef.current;

      if (icon) gsap.set(icon, { rotate: openRef.current ? 225 : 0, transformOrigin: '50% 50%' });
      if (textInner && !openRef.current) gsap.set(textInner, { yPercent: 0 });
      if (toggleBtnRef.current) {
        const targetColor =
          changeMenuColorOnOpen && openRef.current ? openMenuButtonColor : menuButtonColor;
        gsap.set(toggleBtnRef.current, { color: targetColor });
      }
    });
    return () => ctx.revert();
  }, [changeMenuColorOnOpen, menuButtonColor, openMenuButtonColor]);

  // Initialize portaled drawer & prelayers (never inside display:none)
  useLayoutEffect(() => {
    if (!mounted) return;
    const panel = panelRef.current;
    const preContainer = preLayersRef.current;
    const backdrop = backdropRef.current;
    if (!panel) return;

    const preLayers = preContainer
      ? (Array.from(preContainer.querySelectorAll('.sm-prelayer')) as HTMLElement[])
      : [];
    preLayerElsRef.current = preLayers;

    const offscreen = position === 'left' ? -100 : 100;
    if (!openRef.current) {
      gsap.set([panel, ...preLayers], {
        xPercent: offscreen,
        opacity: 1,
        visibility: 'hidden',
      });
      if (preContainer) {
        gsap.set(preContainer, { xPercent: 0, opacity: 1, visibility: 'hidden' });
      }
      if (backdrop) {
        gsap.set(backdrop, { opacity: 0, visibility: 'hidden' });
      }
    }
  }, [mounted, position, layerColors]);

  const buildOpenTimeline = useCallback(() => {
    const panel = panelRef.current;
    const preContainer = preLayersRef.current;
    if (!panel) return null;

    const layers = preContainer
      ? (Array.from(preContainer.querySelectorAll('.sm-prelayer')) as HTMLElement[])
      : preLayerElsRef.current;
    preLayerElsRef.current = layers;

    openTlRef.current?.kill();
    if (closeTweenRef.current) {
      closeTweenRef.current.kill();
      closeTweenRef.current = null;
    }

    const itemEls = Array.from(panel.querySelectorAll('.sm-panel-itemLabel')) as HTMLElement[];
    const numberEls = Array.from(
      panel.querySelectorAll('.sm-panel-list[data-numbering] .sm-panel-item')
    ) as HTMLElement[];
    const socialTitle = panel.querySelector('.sm-socials-title') as HTMLElement | null;
    const socialLinks = Array.from(panel.querySelectorAll('.sm-socials-link')) as HTMLElement[];

    const offscreen = position === 'left' ? -100 : 100;
    const timings = computeStaggerTimings(layers.length);

    // Guarantee visibility immediately before animating in
    if (preContainer) {
      gsap.set(preContainer, { visibility: 'visible', opacity: 1, xPercent: 0 });
    }
    gsap.set([panel, ...layers], { visibility: 'visible', opacity: 1, xPercent: offscreen });

    if (itemEls.length) {
      gsap.set(itemEls, { yPercent: 140, rotate: 10 });
    }
    if (numberEls.length) {
      gsap.set(numberEls, { '--sm-num-opacity': 0 });
    }
    if (socialTitle) {
      gsap.set(socialTitle, { opacity: 0 });
    }
    if (socialLinks.length) {
      gsap.set(socialLinks, { y: 25, opacity: 0 });
    }

    const tl = gsap.timeline({ paused: true });

    layers.forEach((el, i) => {
      tl.fromTo(
        el,
        { xPercent: offscreen },
        { xPercent: 0, duration: 0.5, ease: 'power4.out' },
        i * timings.layerStep
      );
    });

    tl.fromTo(
      panel,
      { xPercent: offscreen },
      { xPercent: 0, duration: timings.panelDuration, ease: 'power4.out' },
      timings.panelInsertTime
    );

    if (itemEls.length) {
      tl.to(
        itemEls,
        {
          yPercent: 0,
          rotate: 0,
          duration: 1,
          ease: 'power4.out',
          stagger: { each: 0.1, from: 'start' },
        },
        timings.itemsStart
      );

      if (numberEls.length) {
        tl.to(
          numberEls,
          {
            duration: 0.6,
            ease: 'power2.out',
            '--sm-num-opacity': 1,
            stagger: { each: 0.08, from: 'start' },
          },
          timings.numbersStart
        );
      }
    }

    if (socialTitle || socialLinks.length) {
      if (socialTitle) {
        tl.to(
          socialTitle,
          {
            opacity: 1,
            duration: 0.5,
            ease: 'power2.out',
          },
          timings.socialsStart
        );
      }
      if (socialLinks.length) {
        tl.to(
          socialLinks,
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: 'power3.out',
            stagger: { each: 0.08, from: 'start' },
            onComplete: () => {
              gsap.set(socialLinks, { clearProps: 'opacity' });
            },
          },
          timings.socialsStart + 0.04
        );
      }
    }

    openTlRef.current = tl;
    return tl;
  }, [position]);

  const playOpen = useCallback(() => {
    const backdrop = backdropRef.current;
    if (backdrop) {
      backdropTweenRef.current?.kill();
      gsap.set(backdrop, { visibility: 'visible' });
      backdropTweenRef.current = gsap.to(backdrop, {
        opacity: 1,
        duration: 0.38,
        ease: 'power2.out',
      });
    }

    const tl = buildOpenTimeline();
    if (tl) {
      tl.play(0);
    }
  }, [buildOpenTimeline]);

  const playClose = useCallback(() => {
    openTlRef.current?.kill();
    openTlRef.current = null;

    const panel = panelRef.current;
    const preContainer = preLayersRef.current;
    const backdrop = backdropRef.current;
    if (!panel) return;

    const layers = preContainer
      ? (Array.from(preContainer.querySelectorAll('.sm-prelayer')) as HTMLElement[])
      : preLayerElsRef.current;

    if (backdrop) {
      backdropTweenRef.current?.kill();
      backdropTweenRef.current = gsap.to(backdrop, {
        opacity: 0,
        duration: 0.28,
        ease: 'power2.in',
        onComplete: () => {
          if (!openRef.current) {
            gsap.set(backdrop, { visibility: 'hidden' });
          }
        },
      });
    }

    const all: HTMLElement[] = [...layers, panel];
    closeTweenRef.current?.kill();
    const offscreen = position === 'left' ? -100 : 100;

    closeTweenRef.current = gsap.to(all, {
      xPercent: offscreen,
      duration: 0.32,
      ease: 'power3.in',
      overwrite: 'auto',
      onComplete: () => {
        if (openRef.current) return;
        const itemEls = Array.from(panel.querySelectorAll('.sm-panel-itemLabel')) as HTMLElement[];
        if (itemEls.length) {
          gsap.set(itemEls, { yPercent: 140, rotate: 10 });
        }
        const numberEls = Array.from(
          panel.querySelectorAll('.sm-panel-list[data-numbering] .sm-panel-item')
        ) as HTMLElement[];
        if (numberEls.length) {
          gsap.set(numberEls, { '--sm-num-opacity': 0 });
        }
        const socialTitle = panel.querySelector('.sm-socials-title') as HTMLElement | null;
        const socialLinks = Array.from(panel.querySelectorAll('.sm-socials-link')) as HTMLElement[];
        if (socialTitle) gsap.set(socialTitle, { opacity: 0 });
        if (socialLinks.length) gsap.set(socialLinks, { y: 25, opacity: 0 });

        gsap.set(all, { visibility: 'hidden' });
        if (preContainer) gsap.set(preContainer, { visibility: 'hidden' });
      },
    });
  }, [position]);

  const animateIcon = useCallback((opening: boolean) => {
    const icon = iconRef.current;
    if (!icon) return;
    spinTweenRef.current?.kill();
    if (opening) {
      spinTweenRef.current = gsap.to(icon, {
        rotate: 225,
        duration: 0.8,
        ease: 'power4.out',
        overwrite: 'auto',
      });
    } else {
      spinTweenRef.current = gsap.to(icon, {
        rotate: 0,
        duration: 0.35,
        ease: 'power3.inOut',
        overwrite: 'auto',
      });
    }
  }, []);

  const animateColor = useCallback(
    (opening: boolean) => {
      const btn = toggleBtnRef.current;
      if (!btn) return;
      colorTweenRef.current?.kill();
      if (changeMenuColorOnOpen) {
        const targetColor = opening ? openMenuButtonColor : menuButtonColor;
        colorTweenRef.current = gsap.to(btn, {
          color: targetColor,
          delay: 0.18,
          duration: 0.3,
          ease: 'power2.out',
        });
      } else {
        gsap.set(btn, { color: menuButtonColor });
      }
    },
    [openMenuButtonColor, menuButtonColor, changeMenuColorOnOpen]
  );

  const animateText = useCallback(
    (opening: boolean) => {
      textCycleAnimRef.current?.kill();
      if (textCycleRafRef.current !== null) {
        window.cancelAnimationFrame(textCycleRafRef.current);
        textCycleRafRef.current = null;
      }

      const { lines, finalShiftPercent, duration } = buildTextCycleSequence(
        opening,
        menuLabel,
        closeLabel,
        3
      );
      setTextLines(lines);

      textCycleRafRef.current = window.requestAnimationFrame(() => {
        textCycleRafRef.current = null;
        const inner = textInnerRef.current;
        if (!inner) return;
        gsap.set(inner, { yPercent: 0 });
        textCycleAnimRef.current = gsap.to(inner, {
          yPercent: -finalShiftPercent,
          duration,
          ease: 'power4.out',
        });
      });
    },
    [menuLabel, closeLabel]
  );

  const closeMenu = useCallback(
    (restoreFocus = false) => {
      if (!openRef.current) return;
      openRef.current = false;
      setOpen(false);
      onMenuCloseRef.current?.();
      playClose();
      animateIcon(false);
      animateColor(false);
      animateText(false);
      if (restoreFocus) {
        toggleBtnRef.current?.focus();
      }
    },
    [playClose, animateIcon, animateColor, animateText]
  );

  const toggleMenu = useCallback(() => {
    const target = !openRef.current;
    openRef.current = target;
    setOpen(target);
    if (target) {
      onMenuOpenRef.current?.();
      playOpen();
    } else {
      onMenuCloseRef.current?.();
      playClose();
    }
    animateIcon(target);
    animateColor(target);
    animateText(target);
  }, [playOpen, playClose, animateIcon, animateColor, animateText]);

  // Auto-close cleanly when viewport widens to desktop (>= 1024px)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(min-width: 1024px)');
    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches && openRef.current) {
        closeMenu(false);
      }
    };
    mq.addEventListener('change', handleViewportChange);
    return () => mq.removeEventListener('change', handleViewportChange);
  }, [closeMenu]);

  // Lock background scroll (Lenis + native body), Escape keyboard close, and click-away
  useEffect(() => {
    if (!open) return;

    const prevBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.__lenis?.stop();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMenu(true);
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (!closeOnClickAway) return;
      const targetNode = event.target as Node;
      if (
        panelRef.current &&
        !panelRef.current.contains(targetNode) &&
        toggleBtnRef.current &&
        !toggleBtnRef.current.contains(targetNode)
      ) {
        closeMenu(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = prevBodyOverflow;
      window.__lenis?.start();
    };
  }, [open, closeOnClickAway, closeMenu]);

  // Cleanup pending rAF on unmount
  useEffect(() => {
    return () => {
      if (textCycleRafRef.current !== null) {
        window.cancelAnimationFrame(textCycleRafRef.current);
      }
      openTlRef.current?.kill();
      closeTweenRef.current?.kill();
      backdropTweenRef.current?.kill();
      spinTweenRef.current?.kill();
      textCycleAnimRef.current?.kill();
      colorTweenRef.current?.kill();
    };
  }, []);

  const handleItemClick = (
    item: StaggeredMenuItem,
    event: React.MouseEvent<HTMLAnchorElement>
  ) => {
    closeMenu(false);
    if (onItemSelect) {
      event.preventDefault();
      onItemSelect(item);
    }
  };

  const accentStyle = accentColor
    ? ({ ['--sm-accent' as string]: accentColor } as React.CSSProperties)
    : undefined;

  // Never hide header while the lateral drawer is open
  const effectiveHeaderHidden = !open && !isHeaderVisible;

  return (
    <div
      className={
        (className ? className + ' ' : '') +
        'staggered-menu-wrapper' +
        (isFixed ? ' fixed-wrapper' : '')
      }
      style={accentStyle}
      data-position={position}
      data-open={open ? 'true' : undefined}
      data-header-hidden={effectiveHeaderHidden ? 'true' : undefined}
      data-header-elevated={isHeaderElevated && !open ? 'true' : undefined}
    >
      <header className="staggered-menu-header" aria-label="Cabeçalho de navegação mobile">
        <div className="sm-logo" aria-label="Logo">
          {logoNode ? (
            <div onClick={() => closeMenu(false)}>{logoNode}</div>
          ) : logoUrl ? (
            <img
              src={logoUrl}
              alt="Logo"
              className="sm-logo-img"
              draggable={false}
              width={110}
              height={24}
            />
          ) : (
            <a
              href="#home"
              aria-label="Psicólogo Luiz Felipe — Ir para o início"
              onClick={() => closeMenu(false)}
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] -ml-2 px-2 text-stone-900 font-serif text-[1.65rem] font-bold tracking-tighter leading-none"
            >
              F
            </a>
          )}
        </div>

        <button
          ref={toggleBtnRef}
          className="sm-toggle"
          aria-label={open ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
          aria-expanded={open}
          aria-controls="staggered-menu-panel"
          onClick={toggleMenu}
          type="button"
        >
          <span ref={textWrapRef} className="sm-toggle-textWrap" aria-hidden="true">
            <span ref={textInnerRef} className="sm-toggle-textInner">
              {textLines.map((l, i) => (
                <span className="sm-toggle-line" key={`${l}-${i}`}>
                  {l}
                </span>
              ))}
            </span>
          </span>
          <span ref={iconRef} className="sm-icon" aria-hidden="true">
            <span ref={plusHRef} className="sm-icon-line" />
            <span ref={plusVRef} className="sm-icon-line sm-icon-line-v" />
          </span>
        </button>
      </header>

      {/* Portaled GSAP Staggered Layers + Panel — isolated from display:none ancestors */}
      {mounted &&
        createPortal(
          <div
            ref={portalRootRef}
            className="sm-portal-root"
            style={accentStyle}
            data-position={position}
            data-open={open ? 'true' : undefined}
          >
            {closeOnClickAway && (
              <div
                ref={backdropRef}
                className="sm-backdrop"
                aria-hidden="true"
                onClick={() => closeMenu(false)}
              />
            )}

            <div ref={preLayersRef} className="sm-prelayers" aria-hidden="true">
              {layerColors.map((c, i) => (
                <div key={`${c}-${i}`} className="sm-prelayer" style={{ background: c }} />
              ))}
            </div>

            <aside
              id="staggered-menu-panel"
              ref={panelRef}
              data-lenis-prevent
              role="navigation"
              aria-label="Menu de navegação lateral"
              className="staggered-menu-panel"
              aria-hidden={!open}
            >
              <div className="sm-panel-inner">
                <div className="sm-panel-kicker" aria-hidden="true">
                  <span>Navegação</span>
                  <span>CRP 06/181948</span>
                </div>

                <ul
                  className="sm-panel-list"
                  role="list"
                  data-numbering={displayItemNumbering || undefined}
                >
                  {items && items.length ? (
                    items.map((it, idx) => (
                      <li className="sm-panel-itemWrap" key={it.label + idx}>
                        <a
                          className="sm-panel-item"
                          href={it.link}
                          data-no-curtain
                          tabIndex={open ? 0 : -1}
                          aria-label={it.ariaLabel}
                          data-index={idx + 1}
                          onClick={(e) => handleItemClick(it, e)}
                        >
                          <span className="sm-panel-itemLabel">{it.label}</span>
                        </a>
                      </li>
                    ))
                  ) : (
                    <li className="sm-panel-itemWrap" aria-hidden="true">
                      <span className="sm-panel-item">
                        <span className="sm-panel-itemLabel">Sem itens</span>
                      </span>
                    </li>
                  )}
                </ul>

                {displaySocials && socialItems && socialItems.length > 0 && (
                  <div className="sm-socials" aria-label="Canais diretos e redes sociais">
                    <h3 className="sm-socials-title">{socialsTitle}</h3>
                    <ul className="sm-socials-list" role="list">
                      {socialItems.map((s, i) => (
                        <li key={s.label + i} className="sm-socials-item">
                          <a
                            href={s.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            tabIndex={open ? 0 : -1}
                            className="sm-socials-link"
                          >
                            {s.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </aside>
          </div>,
          document.body
        )}
    </div>
  );
};

export default StaggeredMenu;
