import React, { useLayoutEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Magnetic from './Magnetic';

gsap.registerPlugin(ScrollTrigger);

import heroImg from '../assets/hero.png';

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // --- 1. SETUPS INICIAIS ---
      gsap.set(".reveal-text", { y: "110%", rotate: 2 }); // Added slight rotation for organic feel
      gsap.set(".reveal-opacity", { opacity: 0, y: 60 }); // Deeper y for heavier feel
      gsap.set(".line-grow", { scaleX: 0, transformOrigin: "left" });

      // Hero Image Setup (Masked)
      gsap.set(".hero-image-wrapper", {
        clipPath: "inset(100% 0% 0% 0%)",
        scale: 1.3,
        filter: "blur(15px)",
        transformOrigin: "center center"
      });

      // --- 2. ENTRADA (Abertura Coreografada) ---
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

      // Lei da Inércia & Ritmo
      tl.to(".line-grow", { scaleX: 1, duration: 1.4, ease: "expo.inOut" })
        .from(".tagline-text", { opacity: 0, x: -30, duration: 1.2, ease: "power2.out" }, "<0.1")

        // Título Principal (Words/Lines Flow)
        .to(".reveal-text", {
          y: "0%",
          rotate: 0,
          duration: 1.5,
          stagger: 0.12,
          ease: "expo.out" // Heavy inertia
        }, "-=1.0")

        // Descrição e Botões (Magnetic Elements)
        .to(".reveal-opacity", {
          opacity: 1,
          y: 0,
          duration: 1.5,
          stagger: 0.08,
          ease: "expo.out"
        }, "-=1.4")

        // Imagem (Cinematic Mask Reveal)
        .to(".hero-image-wrapper", {
          clipPath: "inset(0% 0% 0% 0%)",
          scale: 1,
          filter: "blur(0px)",
          duration: 2.4, // Slower, more majestic
          ease: "power4.inOut" // Dramatic ease
        }, "-=2.0");

      // --- 3. MICRO-MOTION (Breathing) ---
      // Continuous subtle movement after reveal
      gsap.to(".hero-image-wrapper img", {
        scale: 1.05,
        duration: 8,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        delay: 2
      });

      // --- 4. PARALLAX (Scroll Interaction - Laws of Depth) ---

      // Text moves slightly slower/faster to create depth plane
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

      // Background Image Depth (Moves slower than scroll = yPercent > 0)
      gsap.to(imageRef.current, {
        yPercent: 20, // Lei da Profundidade
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="home" className="relative w-full min-h-[100dvh] lg:h-[100dvh] flex flex-col lg:flex-row bg-white overflow-hidden">

      {/* Texture Overlay */}
      <div className="absolute inset-0 opacity-[0.35] pointer-events-none z-50 mix-blend-multiply"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.1'/%3E%3C/svg%3E")` }}>
      </div>

      {/* LADO ESQUERDO: Conteúdo Tipográfico */}
      <div className="w-full lg:w-[50%] h-full flex flex-col justify-between px-6 lg:px-12 relative z-20 order-2 lg:order-1 pt-24 lg:pt-12 pb-12 lg:pb-12 bg-white">

        {/* Top Block: Title & CTA */}
        <div ref={textRef} className="flex flex-col items-start w-full mt-4 lg:mt-8">
          
          {/* Subtitle / Top text */}
          <div className="overflow-hidden mb-4">
             <span className="block text-xs md:text-sm font-bold text-stone-500 uppercase tracking-[0.2em] leading-none">Psicologia Clínica</span>
          </div>

          {/* Título Principal */}
          <h1 className="font-serif text-[2.5rem] sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[1.05] text-stone-900 tracking-tight mb-8 max-w-full">
            <span className="block overflow-hidden pb-1">
              <span className="reveal-text block origin-bottom-left">Acolhimento e ciência:</span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span className="reveal-text block origin-bottom-left">um espaço seguro</span>
            </span>
            <span className="block overflow-hidden pb-3 -mb-3">
              <span className="reveal-text block italic text-stone-700 origin-bottom-left">para a sua mente.</span>
            </span>
          </h1>

          <div className="reveal-opacity mt-2">
              <a 
                href="#contact" 
                className="text-sm font-bold uppercase tracking-wider text-stone-900 border-b border-stone-900 pb-1 hover:text-stone-500 hover:border-stone-500 transition-colors"
              >
                Agendar Sessão
              </a>
          </div>
        </div>

        {/* Bottom Block: Description mimicking the bottom left paragraph from reference */}
        <div className="reveal-opacity text-sm md:text-base text-stone-900 max-w-md leading-relaxed font-medium mt-16 lg:mt-0 tracking-tight">
          <p>Com foco na Terapia Cognitivo-Comportamental (TCC), Luiz Felipe Braziliano De Oliveira ajuda você a compreender seus padrões de pensamento e construir estratégias práticas para uma vida com mais autonomia e bem-estar.</p>
        </div>

      </div>

      {/* LADO DIREITO: Imagem */}
      <div className="w-full lg:w-[50%] h-[50vh] lg:h-full relative order-1 lg:order-2 bg-stone-200 overflow-hidden">
        <div ref={imageRef} className="w-full h-[120%] relative -top-[10%] hero-image-wrapper origin-center will-change-transform">
          <img
            src={heroImg.src}
            alt="Psicólogo Luiz Felipe Braziliano De Oliveira"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-stone-900/5 mix-blend-multiply"></div>
        </div>
      </div>

    </section>
  );
};

export default Hero;