import React from 'react';
import { Instagram, ArrowUpRight, MessageCircle } from 'lucide-react';
import { navLinks, WHATSAPP_LINK_AVAILABILITY, INSTAGRAM_LINK } from '../data';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-stone-950 text-stone-300 overflow-hidden font-sans">

      {/* 1. NOISE TEXTURE OVERLAY */}
      <div className="absolute inset-0 z-0 opacity-[0.07] pointer-events-none mix-blend-overlay"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E")` }}>
      </div>

      {/* 2. MASSIVE BACKGROUND TYPOGRAPHY (Parallax Anchor) */}
      <div className="absolute bottom-0 left-0 w-full leading-none select-none pointer-events-none z-0 overflow-hidden flex justify-center translate-y-[2%]">
        <span className="font-serif font-medium text-[12vw] md:text-[18vw] text-stone-900/40 tracking-tighter whitespace-nowrap opacity-30">
          LUIZ FELIPE
        </span>
      </div>

      {/* 3. MAIN GRID CONTENT */}
      <div className="relative z-10 max-w-screen-2xl mx-auto border-t border-stone-800">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 min-h-[50vh]">

          {/* COLUNA 1: Identidade */}
          <div className="p-8 lg:p-12 border-b md:border-b-0 border-stone-800 lg:border-r flex flex-col justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-500 mb-6">Psicoterapia</p>
              <h2 className="font-serif text-3xl md:text-4xl text-stone-100 leading-tight">
                Psicologia <br />
                Baseada em <br />
                <span className="italic text-stone-500">Evidências</span>
              </h2>
            </div>
            <div className="mt-12">
              <p className="text-xs text-stone-600 uppercase tracking-widest font-bold">CRP 06/181948</p>
            </div>
          </div>

          {/* COLUNA 2: Local & Contato */}
          <div className="p-8 lg:p-12 border-b md:border-b-0 border-stone-800 lg:border-r flex flex-col justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-500 mb-6">Atendimento</p>
              <p className="text-lg text-stone-300 font-light leading-relaxed">
                Online para todo o mundo.<br />
                Presencial em São Paulo - SP.
              </p>
            </div>
            <div className="mt-12">
              <a href={WHATSAPP_LINK_AVAILABILITY} target="_blank" rel="noreferrer" className="group flex items-center gap-3 text-stone-100 hover:text-white transition-colors">
                <div className="w-8 h-8 rounded-full border border-stone-700 flex items-center justify-center group-hover:bg-stone-100 group-hover:text-stone-900 transition-all">
                  <ArrowUpRight size={14} />
                </div>
                <span className="text-sm font-medium uppercase tracking-wide">Iniciar Conversa</span>
              </a>
            </div>
          </div>

          {/* COLUNA 3: Social & E-mail */}
          <div className="p-8 lg:p-12 border-b md:border-b-0 border-stone-800 lg:border-r flex flex-col justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-500 mb-6">Conexão</p>
              <div className="flex flex-col gap-4">
                <a href={INSTAGRAM_LINK} target="_blank" rel="noreferrer" className="flex items-center gap-4 group cursor-pointer">
                  <Instagram size={20} className="text-stone-500 group-hover:text-white transition-colors" />
                  <span className="text-stone-400 group-hover:text-white transition-colors text-sm">@psico.luizfelipe</span>
                </a>
                <a href={WHATSAPP_LINK_AVAILABILITY} target="_blank" rel="noreferrer" className="flex items-center gap-4 group cursor-pointer">
                  <MessageCircle size={20} className="text-stone-500 group-hover:text-white transition-colors" />
                  <span className="text-stone-400 group-hover:text-white transition-colors text-sm">(11) 94518-2364</span>
                </a>
              </div>
            </div>
          </div>

          {/* COLUNA 4: Navegação */}
          <div className="p-8 lg:p-12 flex flex-col justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-500 mb-6">Menu</p>
              <nav className="flex flex-col gap-3">
                {navLinks.map(link => (
                  <a key={link.label} href={link.href} className="text-lg font-serif text-stone-400 hover:text-stone-100 hover:translate-x-2 transition-all duration-300 w-fit">
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>
            <div className="mt-12 pt-8 border-t border-stone-900">
              <a href="https://victor-cardoso-dev.vercel.app" target="_blank" rel="noreferrer" className="text-[10px] text-stone-700 hover:text-stone-500 uppercase tracking-widest transition-colors block mb-2">
                Dev by Victor Cardoso
              </a>
              <p className="text-[10px] text-stone-800 uppercase tracking-widest">
                © {currentYear} Todos os direitos reservados.
              </p>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;