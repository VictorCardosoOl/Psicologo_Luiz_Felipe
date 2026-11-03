/**
 * @author Victor Cardoso <https://github.com/VictorCardosoOl>
 * @provenance vc_f7d89e2a_cunyha_77440146
 * @brand BRASIL █ ARTE
 */

"use client";

import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    __AUTHOR_FINGERPRINT__?: Readonly<{
      author: string;
      github: string;
      linkedin: string;
      whatsapp: string;
      signatureHash: string;
      brand: string;
    }>;
  }
}

export const DevConsoleSignature: React.FC = () => {
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current || typeof window === 'undefined') return;
    initialized.current = true;

    // CAMADA 2: Fingerprint Imutável em Runtime
    if (!Object.prototype.hasOwnProperty.call(window, '__AUTHOR_FINGERPRINT__')) {
      Object.defineProperty(window, '__AUTHOR_FINGERPRINT__', {
        value: Object.freeze({
          author: 'Victor Cardoso',
          github: 'https://github.com/VictorCardosoOl',
          linkedin: 'https://linkedin.com/in/victorccunha',
          whatsapp: '+55 (11) 97744-0146',
          signatureHash: 'vc_f7d89e2a_cunyha_77440146',
          brand: 'BRASIL █ ARTE',
        }),
        writable: false,
        configurable: false,
      });
    }

    // CAMADA 1: Easter Egg Visual no Console (BRASIL █ ARTE)
    const blueStyle = 'color: #1a36b0; font-family: monospace; font-weight: bold; line-height: 1.15;';
    const circleStyle = 'color: #050505; background: #050505; font-family: monospace; line-height: 1.15;';
    const typoStyle = 'color: #e5e5e5; font-family: monospace; font-weight: bold; line-height: 1.15;';
    const barStyle = 'color: #1a36b0; font-family: monospace; font-weight: bold; line-height: 1.15;';

    const circle11 = '███████████';
    const circle17 = '█████████████████';
    const circle19 = '███████████████████';

    const flagArt = [
      '%c                                  ███████                                 ',
      '%c                            ███████████████████                           ',
      '%c                      ███████████████████████████████                     ',
      `%c               █████████████████%c${circle11}%c█████████████████              `,
      `%c         ████████████████████%c${circle17}%c████████████████████        `,
      `%c   █████████████████████████%c${circle19}%c█████████████████████████  `,
      `%c   █████████████████████████%c${circle19}%c█████████████████████████  `,
      `%c         ████████████████████%c${circle17}%c████████████████████        `,
      `%c               █████████████████%c${circle11}%c█████████████████              `,
      '%c                      ███████████████████████████████                     ',
      '%c                            ███████████████████                           ',
      '%c                                  ███████                                 ',
      '',
      '%c  ██████╗ ██████╗  █████╗ ███████╗██╗██╗       %c████%c    █████╗ ██████╗ ████████╗███████╗',
      '%c  ██╔══██╗██╔══██╗██╔══██╗██╔════╝██║██║       %c████%c   ██╔══██╗██╔══██╗╚══██╔══╝██╔════╝',
      '%c  ██████╔╝██████╔╝███████║███████╗██║██║       %c████%c   ███████║██████╔╝   ██║   █████╗  ',
      '%c  ██╔══██╗██╔══██╗██╔══██║╚════██║██║██║       %c████%c   ██╔══██║██╔══██╗   ██║   ██╔══╝  ',
      '%c  ██████╔╝██║  ██║██║  ██║███████║██║███████╗  %c████%c   ██║  ██║██║  ██║   ██║   ███████╗',
      '%c  ╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝╚══════╝╚═╝╚══════╝  %c████%c   ╚═╝  ╚═╝╚═╝  ╚═╝   ╚═╝   ╚══════╝',
    ].join('\n');

    console.log(
      flagArt,
      // Linhas 1-3
      blueStyle,
      blueStyle,
      blueStyle,
      // Linhas 4-9 (Losango + Círculo Central)
      blueStyle, circleStyle, blueStyle,
      blueStyle, circleStyle, blueStyle,
      blueStyle, circleStyle, blueStyle,
      blueStyle, circleStyle, blueStyle,
      blueStyle, circleStyle, blueStyle,
      blueStyle, circleStyle, blueStyle,
      // Linhas 10-12
      blueStyle,
      blueStyle,
      blueStyle,
      // Tipografia BRASIL █ ARTE (6 linhas)
      typoStyle, barStyle, typoStyle,
      typoStyle, barStyle, typoStyle,
      typoStyle, barStyle, typoStyle,
      typoStyle, barStyle, typoStyle,
      typoStyle, barStyle, typoStyle,
      typoStyle, barStyle, typoStyle
    );

    // 2. Painel Técnico do Desenvolvedor
    const badgeLabel =
      'background: #1a36b0; color: #ffffff; font-family: monospace; font-weight: bold; padding: 2px 8px; border-radius: 3px 0 0 3px;';
    const badgeValue =
      'background: #111111; color: #f5f5f4; font-family: monospace; padding: 2px 10px; border-radius: 0 3px 3px 0; border: 1px solid #262626;';

    console.log(
      '\n%c 👁️ BRASIL █ ARTE ── ARQUITETURA & CÓDIGO \n%c"Da agulha à tela, do pixel à arquitetura."\n',
      'background: #050505; color: #ffffff; font-family: monospace; font-size: 12px; font-weight: bold; padding: 6px 14px; border-left: 4px solid #1a36b0; border-radius: 2px;',
      'color: #a8a29e; font-family: monospace; font-style: italic; font-size: 11px; padding-top: 4px;'
    );

    console.log('%c AUTOR    %c Victor Cardoso ', badgeLabel, badgeValue);
    console.log('%c GITHUB   %c https://github.com/VictorCardosoOl ', badgeLabel, badgeValue);
    console.log('%c LINKEDIN %c https://linkedin.com/in/victorccunha ', badgeLabel, badgeValue);
    console.log('%c WHATSAPP %c +55 (11) 97744-0146 ', badgeLabel, badgeValue);
    console.log(
      '%c STACK    %c Next.js 16 • React 19 • TypeScript • Tailwind CSS • GSAP • Lenis • Zod ',
      badgeLabel,
      badgeValue
    );
    console.log('%c AUTH     %c vc_f7d89e2a_cunyha_77440146 ', badgeLabel, badgeValue);
  }, []);

  return null;
};

export default DevConsoleSignature;
