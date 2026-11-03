"use client";

import React, { useRef } from 'react';
import Image from 'next/image';
import { Brain, HeartPulse, Battery, FileText, Monitor, ShieldCheck, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { servicesList } from '../src/constants/data';
import { useModal } from '../src/context/ModalContext';

gsap.registerPlugin(ScrollTrigger);

const Services: React.FC = () => {
    const containerRef = useRef<HTMLElement>(null);
    const { openModal } = useModal();

    useGSAP(() => {
        gsap.from(".reveal-header", {
            y: 30,
            opacity: 0,
            duration: 0.8,
            ease: "expo.out",
            scrollTrigger: {
                trigger: ".header-trigger",
                start: "top bottom",
            }
        });

        gsap.from(".bento-item", {
            y: 30,
            opacity: 0,
            duration: 0.6,
            stagger: 0.05,
            ease: "power2.out",
            scrollTrigger: {
                trigger: ".grid-trigger",
                start: "top bottom",
            }
        });
    }, { scope: containerRef });

    return (
        <section ref={containerRef} id="services" aria-labelledby="services-heading" className="pt-16 pb-16 bg-white text-stone-900 relative z-0">
            <div className="w-full px-6 lg:px-12">

                {/* Header da Seção */}
                <header className="header-trigger flex flex-col items-center text-center mb-16 gap-4">
                    <div className="reveal-header">
                        <h2 id="services-heading" className="text-4xl md:text-5xl font-serif font-medium text-stone-900 leading-[1.1] max-w-2xl">
                            Abordagem terapêutica do Psicólogo Luiz Felipe
                        </h2>
                    </div>
                </header>

                {/* 3 Columns Layout */}
                <div className="grid-trigger border-y border-stone-400/30 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-stone-400/30">

                    {servicesList.map((service, index) => (
                        <article key={service.id || index} className="bento-item flex flex-col items-center text-center p-6 md:p-8 hover:bg-stone-50 transition-colors duration-500">
                            
                            <figure className="w-full max-w-xs md:max-w-[16rem] aspect-square mb-6 overflow-hidden relative rounded-2xl mix-blend-multiply m-0">
                                {service.imageUrl ? (
                                    <Image 
                                        src={service.imageUrl} 
                                        alt={`${service.title} — Acompanhamento em Terapia Cognitivo-Comportamental com Psicólogo Luiz Felipe`} 
                                        fill
                                        sizes="(max-width: 768px) 100vw, 16rem"
                                        className="object-cover hover:scale-105 transition-transform duration-1000 ease-out" 
                                    />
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
                            </figure>

                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-stone-500 mb-3">Acolhimento Clínico</p>
                            <h3 className="text-2xl md:text-3xl font-serif font-medium mb-6 text-stone-900">{service.title}</h3>
                            
                            {service.symptoms && (
                                <p className="text-sm md:text-base italic text-stone-600 mb-5 leading-relaxed max-w-sm">
                                    "{service.symptoms}"
                                </p>
                            )}
                            
                            <p className="text-sm md:text-base font-light text-stone-600 mb-10 leading-relaxed max-w-sm flex-1">
                                {service.tccRole || service.description}
                            </p>

                            <button 
                                onClick={openModal}
                                aria-label={`Agendar sessão para ${service.title}`}
                                className="mt-auto text-xs font-bold uppercase tracking-[0.15em] text-stone-900 border-b border-stone-900 pb-1 hover:text-stone-500 hover:border-stone-500 transition-colors"
                            >
                                {service.actionText || 'Saiba Mais'}
                            </button>
                        </article>
                    ))}

                </div>
            </div>
        </section>
    );
};

export default Services;
