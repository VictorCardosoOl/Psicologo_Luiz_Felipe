import React from 'react';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SmoothScrollLayout from '../components/SmoothScrollLayout';
import { ArrowLeft, Home } from 'lucide-react';
import { ModalProvider } from '../src/context/ModalContext';

export const metadata = {
  title: '404 - Página Não Encontrada | Psicólogo Luiz Felipe',
  description: 'A página que você está procurando não foi encontrada.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <ModalProvider>
      <div className="min-h-[100dvh] bg-white font-sans text-stone-900 flex flex-col justify-between selection:bg-primary-100 selection:text-primary-900">
        <Navbar />

        <SmoothScrollLayout>
          <main className="container-custom flex-1 flex flex-col items-center justify-center py-28 sm:py-32 md:py-40 2xl:py-48 3xl:py-56 text-center relative overflow-hidden">
            {/* Fundo com detalhes suaves e acolhedores no tema */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] sm:w-[550px] h-[280px] sm:h-[550px] bg-stone-100 rounded-full blur-3xl -z-10 pointer-events-none opacity-60" />

            {/* Destaque 404 Tipográfico e Acolhedor */}
            <div className="flex justify-center items-center my-4 select-none">
              <span className="font-serif font-bold text-stone-900 tracking-tighter text-[clamp(4.5rem,15vw,10rem)] leading-none select-none">
                404
              </span>
            </div>

            {/* Mensagem e Contexto */}
            <div className="max-w-xl mx-auto space-y-4">
              <span className="inline-block text-xs uppercase tracking-widest font-bold text-stone-500">
                Página não encontrada
              </span>

              <h1 className="text-fluid-h2 font-serif font-bold text-stone-900 tracking-tight">
                Ops! Caminho inexistente
              </h1>

              <p className="text-stone-600 text-base sm:text-lg leading-relaxed font-normal">
                Parece que o link acessado ou botão clicado não leva a lugar nenhum ou foi movido.
                Não se preocupe, você pode retornar à página inicial e continuar sua navegação.
              </p>
            </div>

            {/* Call to Action */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 w-full max-w-md">
              <Link
                href="/"
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 bg-[#1b1b1b] hover:bg-black active:scale-[0.98] text-white font-bold py-3.5 px-8 rounded-xl transition-all duration-300 shadow-[0_8px_20px_rgba(0,0,0,0.15)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.25)] hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-stone-200 text-sm whitespace-nowrap"
              >
                <Home className="w-4 h-4 shrink-0" />
                Voltar para a Página Inicial
              </Link>

              <Link
                href="/#contact"
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 bg-stone-100 hover:bg-stone-200 active:scale-[0.98] text-stone-800 font-bold py-3.5 px-6 rounded-xl transition-all duration-300 border border-stone-200 text-sm whitespace-nowrap"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" />
                Falar com o Luiz
              </Link>
            </div>
          </main>
          <Footer />
        </SmoothScrollLayout>
      </div>
    </ModalProvider>
  );
}
