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
    <section ref={containerRef} id="home" className="relative w-full h-[100dvh] flex flex-col lg:flex-row bg-[#FDFCFB] overflow-hidden">

      {/* Texture Overlay */}
      <div className="absolute inset-0 opacity-[0.35] pointer-events-none z-50 mix-blend-multiply"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.1'/%3E%3C/svg%3E")` }}>
      </div>

      {/* LADO ESQUERDO: Conteúdo Tipográfico */}
      <div className="w-full lg:w-[55%] h-full flex flex-col justify-center px-4 sm:px-8 lg:px-12 relative z-20 order-2 lg:order-1 pt-28 lg:pt-32">

        <div ref={textRef} className="relative flex flex-col justify-center h-full max-h-[90vh]">
          {/* Tagline com linha decorativa */}
          <div className="flex items-center gap-4 mb-6 overflow-hidden">
            <span className="line-grow h-[1px] w-12 bg-stone-900 block"></span>
            <span className="tagline-text text-xs md:text-sm font-bold text-stone-900 uppercase tracking-[0.3em]">Psicoterapia</span>
          </div>

          {/* Título Massivo */}
          <h1 className="font-serif text-[2.5rem] sm:text-5xl md:text-6xl lg:text-7xl xl:text-[5.5rem] leading-[1.05] sm:leading-[0.9] text-stone-900 tracking-tight mb-8">
            <span className="block overflow-hidden pb-2">
              <span className="reveal-text block origin-bottom-left">Sua mente</span>
            </span>
            <span className="block overflow-hidden pb-2">
              <span className="reveal-text block origin-bottom-left">merece um lugar</span>
            </span>
            <span className="block overflow-hidden pb-4 -mb-4">
              <span className="reveal-text block italic font-light text-stone-700 pl-1 origin-bottom-left">seguro.</span>
            </span>
          </h1>

          <div className="reveal-opacity text-base sm:text-lg text-stone-700 max-w-lg leading-relaxed mb-10 font-light space-y-4">
            <p>Sou <strong>Luiz Felipe Braziliano De Oliveira</strong>, psicólogo clínico (CRP 06/181948).</p>
            <p>Através da Terapia Cognitivo-Comportamental (TCC), ajudo você a entender seus padrões e construir caminhos mais saudáveis.</p>
          </div>

          <div className="reveal-opacity flex flex-wrap gap-4 items-center">

            <Magnetic strength={0.4}>
              <a
                href="#contact"
                className="group relative inline-flex items-center justify-center px-8 py-4 bg-stone-900 text-white rounded-full overflow-hidden transition-all shadow-lg hover:shadow-2xl"
              >
                <span className="relative z-10 text-xs font-bold uppercase tracking-widest mr-2">Agendar Sessão</span>
                <span className="relative z-10 opacity-70 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-1">
                  <ArrowRight size={16} />
                </span>
                <div className="absolute inset-0 bg-stone-800 transform scale-y-0 group-hover:scale-y-100 transition-transform origin-bottom duration-500 ease-in-out"></div>
              </a>
            </Magnetic>

            <Magnetic strength={0.2}>
              <a
                href="#methodology"
                className="inline-flex items-center justify-center px-8 py-4 border border-stone-200 text-stone-600 rounded-full hover:bg-stone-50 hover:border-stone-900 transition-all text-xs font-bold uppercase tracking-widest duration-500"
              >
                Conhecer Abordagem
              </a>
            </Magnetic>
          </div>
        </div>

      </div>

      {/* LADO DIREITO: Imagem */}
      <div className="w-full lg:w-[45%] h-[40vh] lg:h-full relative order-1 lg:order-2 bg-stone-200 overflow-hidden">
        <div ref={imageRef} className="w-full h-[120%] relative -top-[10%] hero-image-wrapper origin-center will-change-transform">
          <img
            src={heroImg.src}
            alt="Psicólogo Luiz Felipe Braziliano De Oliveira"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-stone-900/10 mix-blend-multiply"></div>
        </div>
      </div>

    </section >
  );
};

export default Hero;