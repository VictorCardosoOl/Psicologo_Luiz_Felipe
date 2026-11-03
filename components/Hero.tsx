"use client";

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import TextReveal from './TextReveal';
import { useModal } from '../src/context/ModalContext';

gsap.registerPlugin(ScrollTrigger);

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLElement>(null);
  const { openModal } = useModal();

  useGSAP(() => {
    gsap.set(".reveal-opacity", { opacity: 0, y: 60 }); 
    
    gsap.set(".hero-image-wrapper", {
      clipPath: "inset(0% 0% 0% 0%)",
      scale: 1,
      transformOrigin: "center center",
      willChange: "transform"
    });

    const tl = gsap.timeline({ defaults: { ease: "expo.out" }, delay: 0.2 });

    tl.to(".reveal-opacity", {
      opacity: 1,
      y: 0,
      duration: 1.5,
      stagger: 0.08,
      ease: "expo.out"
    });

    gsap.to(".hero-image-wrapper img", {
      scale: 1.05,
      duration: 8,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
      delay: 2
    });

    gsap.to(textRef.current, {
      yPercent: -15,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });

    gsap.to(imageRef.current, {
      yPercent: 20, 
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });
  }, { scope: containerRef });

  return (
    <section
      ref={containerRef}
      id="home"
      aria-labelledby="hero-heading"
      className="relative w-full min-h-[100dvh] lg:h-[100dvh] flex flex-col lg:flex-row bg-white overflow-hidden"
    >

      {/* Texture Overlay Consolidada */}
      <div className="absolute inset-0 opacity-[0.35] pointer-events-none z-50 mix-blend-multiply bg-noise-overlay" aria-hidden="true" />

      {/* LADO ESQUERDO: Conteúdo Tipográfico */}
      <div className="w-full lg:w-[50%] h-full flex flex-col justify-between px-6 lg:px-12 relative z-20 order-2 lg:order-1 pt-2 lg:pt-12 pb-12 lg:pb-12 bg-white">

        {/* Top Block: Title & CTA */}
        <header ref={textRef} className="flex flex-col items-start w-full mt-0 lg:mt-8">
          
          {/* Nome em Destaque */}
          <div className="reveal-opacity mb-4 lg:mb-6 flex flex-col">
            <h1 id="hero-heading" className="font-serif text-6xl sm:text-7xl md:text-8xl lg:text-[7rem] xl:text-[8.5rem] font-medium text-stone-900 tracking-tighter leading-[0.9]">
              <span className="block text-sm sm:text-base md:text-lg lg:text-xl font-sans tracking-[0.2em] uppercase mb-4 text-stone-500 font-normal">Psicólogo</span>
              Luiz Felipe
            </h1>
          </div>

          {/* Subtítulo Principal via TextReveal */}
          <TextReveal elementType="h2" className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-[2.5rem] font-medium leading-[1.1] text-stone-700 tracking-tight mb-8 pb-4 max-w-full">
            Acolhimento e ciência: um espaço seguro para a sua mente.
          </TextReveal>

          <div className="reveal-opacity mt-2">
            <button 
              onClick={openModal}
              aria-label="Agendar sessão de psicoterapia com o Psicólogo Luiz Felipe"
              className="text-sm font-bold uppercase tracking-wider text-stone-900 border-b border-stone-900 pb-1 hover:text-stone-500 hover:border-stone-500 transition-colors focus:outline-none focus:ring-2 focus:ring-stone-900"
            >
              Agendar Sessão
            </button>
          </div>
        </header>

        {/* Bottom Block: Description */}
        <div className="reveal-opacity text-sm md:text-base text-stone-900 max-w-md leading-relaxed font-medium mt-16 lg:mt-0 tracking-tight">
          <p>Com foco na Terapia Cognitivo-Comportamental (TCC), Luiz Felipe Braziliano De Oliveira ajuda você a compreender seus padrões de pensamento e construir estratégias práticas para uma vida com mais autonomia e bem-estar.</p>
        </div>

      </div>

      {/* LADO DIREITO: Imagem */}
      <div className="w-full lg:w-[50%] h-[50vh] lg:h-full relative order-1 lg:order-2 bg-stone-200 overflow-hidden">
        <figure ref={imageRef} className="w-full h-[120%] relative -top-[10%] hero-image-wrapper origin-center will-change-transform m-0">
          <Image
            src="/images/Hero.webp"
            alt="Psicólogo Luiz Felipe Braziliano De Oliveira (CRP 06/181948) — Terapia Cognitivo-Comportamental"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-top"
            priority
          />
          <div className="absolute inset-0 bg-stone-900/5 mix-blend-multiply" aria-hidden="true" />
        </figure>
      </div>

    </section>
  );
};

export default Hero;
