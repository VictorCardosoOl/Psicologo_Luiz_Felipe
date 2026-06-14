import React, { useLayoutEffect, useRef } from 'react';
import aboutImg from '../assets/about.jpeg';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Text Reveal
      gsap.from(".reveal-text", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "expo.out",
        scrollTrigger: {
          trigger: ".text-trigger",
          start: "top 80%", 
        }
      });

      // Image Reveal 
      gsap.from(".image-reveal", {
        opacity: 0,
        y: 40,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: {
          trigger: ".image-trigger",
          start: "top 80%",
        }
      });

      // Parallax inner image
      gsap.fromTo(".img-parallax-inner", 
        { yPercent: -5 },
        {
          yPercent: 5,
          ease: "none",
          scrollTrigger: {
            trigger: ".image-trigger",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="about" className="py-16 md:py-20 lg:py-24 bg-[#F3F2EB]">
      <div className="max-w-screen-2xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          
          {/* Content (Left) */}
          <div className="text-trigger lg:col-span-7 flex flex-col justify-between">
            <h2 className="reveal-text text-[2rem] md:text-[3rem] lg:text-[3.5rem] font-sans font-bold text-[#1C1C1A] leading-[1.1] tracking-[-0.02em] mb-12 lg:mb-16 max-w-3xl">
              A terapia é um espaço prático para construir autonomia e transformar os padrões que limitam a sua vida.
            </h2>

            <div className="space-y-8 mt-auto">
              <div className="reveal-text">
                <p className="font-mono text-stone-500 text-[13px] mb-1 tracking-wide">Nome:</p>
                <p className="text-xl md:text-2xl font-sans font-bold text-[#1C1C1A] tracking-tight">Luiz Felipe Braziliano De Oliveira</p>
              </div>
              <div className="reveal-text">
                <p className="font-mono text-stone-500 text-[13px] mb-1 tracking-wide">Papel:</p>
                <p className="text-xl md:text-2xl font-sans font-bold text-[#1C1C1A] tracking-tight">Psicólogo Clínico <span className="font-normal text-stone-500 text-lg tracking-normal">(CRP 06/181948)</span></p>
              </div>
              <div className="reveal-text">
                <p className="font-mono text-stone-500 text-[13px] mb-1 tracking-wide">Foco:</p>
                <p className="text-xl md:text-2xl font-sans font-bold text-[#1C1C1A] tracking-tight">Ansiedade, Depressão & TCC</p>
              </div>
            </div>
          </div>

          {/* Image (Right) */}
          <div className="image-trigger lg:col-span-4 lg:col-start-9 flex flex-col pt-8 lg:pt-0">
            <div className="image-reveal w-full overflow-hidden bg-stone-200" style={{ aspectRatio: '4/5' }}>
              <img
                src={aboutImg.src}
                alt="Luiz Felipe Braziliano De Oliveira"
                className="img-parallax-inner w-full h-[115%] object-cover grayscale object-top"
              />
            </div>
            
            <div className="reveal-text mt-6">
              <p className="font-mono text-[#1C1C1A] text-sm md:text-[14px] leading-relaxed">
                O consultório é orientado pelo desenvolvimento de autonomia. Isso significa que você trabalha para compreender sua própria mente, desde os primeiros passos até se tornar seu próprio terapeuta.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;