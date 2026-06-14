import React, { useLayoutEffect, useRef } from 'react';
import { Search, HelpCircle, RefreshCw, Brain, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Methodology: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Intro Reveal
      gsap.from(".reveal-text", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.05,
        ease: "expo.out",
        scrollTrigger: {
          trigger: ".intro-trigger",
          start: "top bottom", // Immediate
        }
      });

      // Right Card Parallax
      gsap.from(".card-parallax", {
        x: 30,
        opacity: 0,
        duration: 1,
        ease: "expo.out",
        scrollTrigger: {
          trigger: ".intro-trigger",
          start: "top bottom", // Immediate
        }
      });

      // Pillars Stagger
      gsap.fromTo(".pillar-item",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: ".pillars-trigger",
            start: "top bottom", // Immediate
          }
        }
      );

    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="methodology" className="py-16 md:py-24 bg-stone-50 relative overflow-hidden">

      {/* Elemento Decorativo de Fundo */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-stone-300 to-transparent opacity-50"></div>

      <div className="max-w-screen-2xl mx-auto px-6 sm:px-8 lg:px-12 relative">

        {/* Intro Section: Psychotherapy & Mental Health */}
        <div className="intro-trigger grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32 mb-20 items-start">

          {/* Left: How it works */}
          <div className="space-y-8">
            <div className="reveal-text">
              <span className="block text-xs font-bold text-primary-600 uppercase tracking-[0.2em] mb-4">A Prática Clínica</span>
              <h2 className="text-4xl md:text-5xl font-serif font-medium text-stone-900 leading-tight">
                Como funciona a <br /><span className="italic text-primary-700">psicoterapia?</span>
              </h2>
            </div>

            <div className="text-stone-600 text-lg leading-relaxed font-light space-y-6">
              <p className="reveal-text">
                A psicoterapia é, antes de tudo, um encontro humano. Um espaço seguro e confidencial desenhado para acolher sua história e validar suas experiências, sem julgamentos.
              </p>
              <p className="reveal-text">
                Utilizo a <strong className="font-medium text-stone-900">Terapia Cognitivo-Comportamental (TCC)</strong> como base. Esta é uma abordagem ativa e cientificamente validada, onde trabalhamos de forma colaborativa para entender como seus pensamentos influenciam suas emoções e comportamentos.
              </p>
              <div className="reveal-text flex items-start gap-4 pt-4">
                <div className="w-1 h-12 bg-primary-300 rounded-full"></div>
                <p className="text-stone-600 text-sm italic">
                  "O objetivo não é apenas aliviar o sofrimento, mas construir autonomia para que você se torne seu próprio terapeuta."
                </p>
              </div>
            </div>
          </div>

          {/* Right: Importance */}
          <div className="card-parallax bg-white p-10 md:p-12 rounded-[2.5rem] shadow-2xl shadow-stone-200/50 border border-stone-100/50 relative overflow-hidden group">
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary-50 rounded-full blur-3xl opacity-50 group-hover:scale-150 transition-transform duration-1000 ease-in-out"></div>

            <div className="absolute top-12 right-12 opacity-[0.05] text-stone-900 group-hover:rotate-12 transition-transform duration-700">
              <Sparkles size={120} strokeWidth={0.5} />
            </div>

            <h2 className="text-3xl font-serif font-medium text-stone-900 mb-8 relative z-10 leading-snug">
              Por que cuidar da <br /><span className="text-primary-600">saúde mental?</span>
            </h2>
            <div className="text-stone-600 leading-relaxed space-y-6 relative z-10 font-light text-lg">
              <p>
                A mente não é separada do corpo. O estresse, a ansiedade e a tristeza afetam nossa imunidade, sono e disposição. Cuidar da mente é um ato de autopreservação.
              </p>
              <p>
                Muitas vezes, carregamos pesos que não precisamos carregar sozinhos. A terapia oferece ferramentas para aliviar essa carga, permitindo que você tome decisões mais alinhadas com quem você realmente é.
              </p>

              <div className="pt-8 mt-4 border-t border-stone-100">
                <p className="text-stone-800 font-serif italic text-xl">
                  "Investir em si mesmo é o único investimento que oferece retorno garantido para toda a vida."
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* TCC Pillars Section */}
        <div className="pillars-trigger max-w-screen-xl mx-auto relative z-10 mt-32">
          <div className="text-center mb-24 max-w-5xl mx-auto px-4">
            <h3 className="text-3xl md:text-5xl lg:text-[3.2rem] font-serif font-light text-stone-900 leading-[1.3] tracking-tight">
              A TCC é uma abordagem prática e colaborativa. Trabalhamos juntos em <span className="font-medium italic">três pilares essenciais</span> para transformar sua realidade.
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20 items-start px-4 md:px-8">
            {[
              {
                text: "O primeiro passo é mapear cuidadosamente os seus pensamentos automáticos e padrões emocionais mais profundos. Trazemos luz e consciência ao que antes operava de forma invisível no seu dia a dia. É um processo de descoberta de si mesmo, criando uma base sólida para qualquer transformação futura.",
                signature: "Fase 1: Identificar"
              },
              {
                text: "Em seguida, investigamos a fundo a origem e a função desses padrões mentais. Questionamos juntos: as suas conclusões são baseadas em fatos reais ou em interpretações? Compreender a mecânica da sua própria mente é o que permite desarticular o peso e o poder das crenças limitantes sobre sua vida.",
                signature: "Fase 2: Compreender"
              },
              {
                text: "A partir da nova compreensão, construímos ativamente novas respostas, perspectivas e comportamentos diante dos desafios. A verdadeira mudança se consolida na prática diária, substituindo respostas automáticas por escolhas conscientes, gerando de fato mais leveza, resiliência e autonomia.",
                signature: "Fase 3: Ressignificar"
              }
            ].map((item, idx) => (
              <div
                key={idx}
                className="pillar-item flex flex-col h-full"
              >
                <p className="text-stone-800 leading-[1.8] font-serif text-lg lg:text-xl font-light flex-grow mb-8 text-justify md:text-left">
                  "{item.text}"
                </p>
                <div className="mt-auto">
                  <p className="text-stone-500 italic text-sm md:text-base font-serif">
                    - {item.signature}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Methodology;