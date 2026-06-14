"use client";

import React, { useLayoutEffect, useRef } from 'react';
import { ArrowRight, Brain, HeartPulse, Battery, FileText, Monitor, ShieldCheck, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

import { WHATSAPP_LINK_AVAILABILITY, servicesList } from '../src/constants/data';

const Services: React.FC = () => {
    const containerRef = useRef<HTMLElement>(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            // Header Reveal
            gsap.from(".reveal-header", {
                y: 30,
                opacity: 0,
                duration: 0.8,
                ease: "expo.out",
                scrollTrigger: {
                    trigger: ".header-trigger",
                    start: "top bottom", // Immediate
                }
            });

            // Bento Grid Stagger
            gsap.from(".bento-item", {
                y: 30,
                opacity: 0,
                duration: 0.6,
                stagger: 0.05,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: ".grid-trigger",
                    start: "top bottom", // Immediate
                }
            });

        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} id="services" className="pt-16 pb-16 bg-white text-stone-900 relative z-0">
            <div className="w-full px-6 lg:px-12">

                {/* Header da Seção */}
                <div className="header-trigger flex flex-col items-center text-center mb-16 gap-4">
                    <div className="reveal-header">
                        <h3 className="text-4xl md:text-5xl font-serif font-medium text-stone-900 leading-[1.1] max-w-2xl">
                            Caminhos para sua transformação
                        </h3>
                    </div>
                </div>

                {/* 3 Columns Layout */}
                <div className="grid-trigger border-y border-stone-400/30 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-stone-400/30">

                    {servicesList.map((service, idx) => (
                        <div key={service.id || idx} className="bento-item flex flex-col items-center text-center p-6 md:p-8 hover:bg-stone-50 transition-colors duration-500">
                            
                            <div className="w-full max-w-xs md:max-w-[16rem] aspect-square mb-6 overflow-hidden relative rounded-2xl mix-blend-multiply">
                                {service.imageUrl ? (
                                    <img src={service.imageUrl} alt={service.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000 ease-out" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-stone-400">
                                        <span aria-hidden="true">
                                            {service.icon === 'brain' && <Brain size={48} />}
                                            {service.icon === 'heart-pulse' && <HeartPulse size={48} />}
                                            {service.icon === 'battery-warning' && <Battery size={48} />}
                                            {service.icon === 'file-text' && <FileText size={48} />}
                                            {service.icon === 'monitor' && <Monitor size={48} />}
                                            {service.icon === 'shield-check' && <ShieldCheck size={48} />}
                                            {service.icon === 'sparkles' && <Sparkles size={48} />}
                                        </span>
                                    </div>
                                )}
                            </div>

                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-stone-500 mb-3">Transtorno</p>
                            <h4 className="text-2xl md:text-3xl font-serif font-medium mb-6 text-stone-900">{service.title}</h4>
                            
                            {service.symptoms && (
                                <p className="text-sm md:text-base italic text-stone-600 mb-5 leading-relaxed max-w-sm">
                                    "{service.symptoms}"
                                </p>
                            )}
                            
                            <p className="text-sm md:text-base font-light text-stone-600 mb-10 leading-relaxed max-w-sm flex-1">
                                {service.tccRole || service.description}
                            </p>

                            <a 
                                href={service.actionLink || WHATSAPP_LINK_AVAILABILITY} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                aria-label={`Agendar sessão para ${service.title}`}
                                className="mt-auto text-xs font-bold uppercase tracking-[0.15em] text-stone-900 border-b border-stone-900 pb-1 hover:text-stone-500 hover:border-stone-500 transition-colors"
                            >
                                {service.actionText || 'Saiba Mais'}
                            </a>
                        </div>
                    ))}

                </div>

                {/* Footer Bar */}
                <div className="border-b border-stone-400/30 py-6 flex justify-center">
                    <a 
                        href={WHATSAPP_LINK_AVAILABILITY} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="text-xs font-bold uppercase tracking-[0.2em] text-stone-500 hover:text-stone-900 transition-colors flex items-center gap-2 group"
                    >
                        Dar o primeiro passo para o meu bem-estar <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </a>
                </div>

            </div>
        </section>
    );
};

export default Services;
