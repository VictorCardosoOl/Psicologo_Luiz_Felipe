"use client";

import React from 'react';
import { Compass, Layers, Sparkles } from 'lucide-react';
import ArchiveLine from './ui/ArchiveLine';
import Reveal from './ui/Reveal';
import Tilt from './ui/Tilt';

const PILLARS = [
  {
    number: '01',
    signature: 'Fase 1: Identificar',
    subtitle: 'Mapeamento Cognitivo',
    icon: Compass,
    text: 'O primeiro passo é mapear cuidadosamente os seus pensamentos automáticos e padrões emocionais mais profundos. Trazemos luz e consciência ao que antes operava de forma invisível no seu dia a dia. É um processo de descoberta de si mesmo, criando uma base sólida para qualquer transformação futura.',
  },
  {
    number: '02',
    signature: 'Fase 2: Compreender',
    subtitle: 'Investigação de Crenças',
    icon: Layers,
    text: 'Em seguida, investigamos a fundo a origem e a função desses padrões mentais. Questionamos juntos: as suas conclusões são baseadas em fatos reais ou em interpretações? Compreender a mecânica da sua própria mente é o que permite desarticular o peso e o poder das crenças limitantes sobre sua vida.',
  },
  {
    number: '03',
    signature: 'Fase 3: Ressignificar',
    subtitle: 'Autonomia Comportamental',
    icon: Sparkles,
    text: 'A partir da nova compreensão, construímos ativamente novas respostas, perspectivas e comportamentos diante dos desafios. A verdadeira mudança se consolida na prática diária, substituindo respostas automáticas por escolhas conscientes, gerando de fato mais leveza, resiliência e autonomia.',
  },
];

const Methodology: React.FC = () => {
  return (
    <section
      id="methodology"
      aria-labelledby="methodology-heading"
      className="pt-12 sm:pt-16 md:pt-24 pb-12 md:pb-20 bg-transparent relative overflow-hidden"
    >
      <ArchiveLine index="02" label="ABORDAGEM (TCC)" />

      <div className="container-custom relative mt-4 sm:mt-8">
        {/* Intro Section: Psychotherapy & Mental Health - Editorial Style */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-14 lg:gap-24 mb-14 sm:mb-24 lg:mb-32 items-start">
          {/* Left: How it works */}
          <article className="space-y-5 sm:space-y-8">
            <Reveal variant="clip">
              <h2
                id="methodology-heading"
                className="text-fluid-h2 font-serif font-light text-stone-900 leading-[1.12] tracking-tight pb-1"
              >
                Como funciona a <br />
                <span className="italic font-medium">psicoterapia?</span>
              </h2>
            </Reveal>

            <div className="text-stone-700 text-[0.9375rem] sm:text-lg md:text-xl leading-[1.7] font-light space-y-4 sm:space-y-6">
              <Reveal variant="translate" delay={80}>
                <p>
                  A psicoterapia é, antes de tudo, um encontro humano. Um espaço seguro e
                  confidencial desenhado para acolher sua história e validar suas experiências, sem
                  julgamentos.
                </p>
              </Reveal>
              <Reveal variant="translate" delay={140}>
                <p>
                  Utilizo a <strong className="font-medium text-stone-900">Terapia Cognitivo-Comportamental (TCC)</strong>{' '}
                  como base. Esta é uma abordagem ativa e cientificamente validada, onde trabalhamos
                  de forma colaborativa para entender como seus pensamentos influenciam suas emoções
                  e comportamentos.
                </p>
              </Reveal>
              <Reveal variant="translate" delay={200}>
                <blockquote className="pt-5 sm:pt-6 mt-5 sm:mt-6 border-t border-stone-200 m-0">
                  <p className="text-stone-700 font-serif italic text-lg sm:text-xl md:text-2xl leading-[1.4]">
                    &ldquo;O objetivo não é apenas aliviar o sofrimento, mas construir autonomia
                    para que você se torne seu próprio terapeuta.&rdquo;
                  </p>
                </blockquote>
              </Reveal>
            </div>
          </article>

          {/* Right: Importance */}
          <article className="space-y-5 sm:space-y-8 pt-8 lg:pt-0 border-t border-stone-200/80 lg:border-t-0 lg:mt-24">
            <Reveal variant="clip" delay={80}>
              <h2 className="text-fluid-h2 font-serif font-light text-stone-900 mb-3 sm:mb-8 leading-[1.12] pb-1">
                Por que cuidar da <br />
                <span className="italic">saúde mental?</span>
              </h2>
            </Reveal>
            <div className="text-stone-600 leading-[1.7] space-y-4 sm:space-y-6 font-light text-[0.9375rem] sm:text-lg md:text-xl">
              <Reveal variant="translate" delay={140}>
                <p>
                  A mente não é separada do corpo. O estresse, a ansiedade e a tristeza afetam nossa
                  imunidade, sono e disposição. Cuidar da mente é um ato de autopreservação.
                </p>
              </Reveal>
              <Reveal variant="translate" delay={200}>
                <p>
                  Muitas vezes, carregamos pesos que não precisamos carregar sozinhos. A terapia
                  oferece ferramentas para aliviar essa carga, permitindo que você tome decisões mais
                  alinhadas com quem você realmente é.
                </p>
              </Reveal>
            </div>
          </article>
        </div>

        {/* TCC Pillars Section with 3D Specular Tilt Cards */}
        <div className="w-full relative z-10 mt-12 sm:mt-20 lg:mt-24">
          <Reveal
            variant="chars"
            as="p"
            text="Três Pilares da Mudança"
            className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-[0.26em] text-stone-400 mb-3 sm:mb-4"
          >
            Três Pilares da Mudança
          </Reveal>
          <Reveal variant="translate" className="mb-8 sm:mb-14 lg:mb-20 w-full">
            <h3 className="text-[1.4rem] sm:text-3xl md:text-5xl lg:text-[3.1rem] font-serif font-light text-stone-900 leading-[1.24] tracking-tight pb-1">
              A TCC é uma abordagem prática e colaborativa. Trabalhamos juntos em{' '}
              <span className="font-medium italic">três pilares essenciais</span> para transformar
              sua realidade.
            </h3>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-8 lg:gap-10 items-stretch">
            {PILLARS.map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <Reveal key={item.number} variant="translate" delay={idx * 100} className="h-full">
                  <Tilt
                    maxDegrees={8}
                    className="h-full rounded-2xl sm:rounded-3xl border border-stone-200/90 bg-stone-50/75 hover:bg-white p-6 sm:p-9 flex flex-col justify-between overflow-hidden"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-5 sm:mb-6">
                        <span className="font-mono text-[11px] sm:text-xs font-bold tracking-[0.22em] text-stone-400">
                          PILAR {item.number}
                        </span>
                        <span
                          aria-hidden="true"
                          className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white border border-stone-200 flex items-center justify-center text-stone-800 transition-transform duration-500 group-hover:scale-110 shadow-sm"
                        >
                          <IconComponent size={17} strokeWidth={1.6} />
                        </span>
                      </div>

                      <p className="text-stone-800 leading-[1.68] font-serif text-[0.95rem] sm:text-lg font-light mb-6 sm:mb-8 text-left">
                        &ldquo;{item.text}&rdquo;
                      </p>
                    </div>

                    <footer className="pt-4 sm:pt-5 border-t border-stone-200/80 flex items-center justify-between">
                      <div>
                        <p className="text-stone-900 font-serif italic text-base md:text-lg font-medium">
                          {item.signature}
                        </p>
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-stone-400">
                          {item.subtitle}
                        </span>
                      </div>
                    </footer>
                  </Tilt>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Methodology;
