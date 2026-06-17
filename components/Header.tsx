import React, { useState } from 'react';
import { Menu, X, Leaf, Type, ArrowLeft } from 'lucide-react';
import { NavigationLink } from '../types';
import { navLinks, WHATSAPP_LINK_AVAILABILITY, INSTAGRAM_LINK } from '../src/constants/data';
import StaggeredMenu from './StaggeredMenu';

interface HeaderProps {
  onFontSizeChange: () => void;
  currentView: 'home' | 'article';
  onNavigateHome: () => void;
}

const Header: React.FC<HeaderProps> = ({ onFontSizeChange, currentView, onNavigateHome }) => {
  const [isOpen, setIsOpen] = useState(false);

  // Filter out unwanted links if necessary or use all from data
  // For Header we might want to use the same as Navbar or a subset
  const links: NavigationLink[] = navLinks.filter(l => l.label !== 'Transtornos' && l.label !== 'Serviços' && l.label !== 'Início');
  // Customizing just to show how it can be used, or simply use navLinks:
  // const links = navLinks;

  return (
    <header className="fixed w-full bg-white/85 backdrop-blur-xl z-50 shadow-[0_4px_30px_rgba(0,0,0,0.03)] border-b border-sage-100/50 transition-all duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div
            className="flex-shrink-0 flex items-center gap-3 cursor-pointer group"
            onClick={() => {
              if (currentView === 'article') onNavigateHome();
              else window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <div className="w-10 h-10 bg-sage-600 rounded-full flex items-center justify-center text-white shadow-[0_4px_15px_rgba(71,85,105,0.2)] group-hover:bg-sage-700 transition-all duration-500">
              <Leaf size={20} className="group-hover:scale-110 group-hover:rotate-12 transition-transform duration-500" strokeWidth={1.5} />
            </div>
            <div>
              <h1 className="font-serif text-xl font-bold text-slate-800 tracking-tight group-hover:text-sage-800 transition-colors">Luiz Felipe Braziliano De Oliveira</h1>
              <p className="text-[10px] text-sage-600 tracking-[0.25em] uppercase font-bold mt-0.5">Psicoterapia • CRP 06/181948</p>
            </div>
          </div>

          {/* Desktop Nav */}
          {currentView === 'home' ? (
            <nav className="hidden md:flex items-center space-x-8">
              {navLinks.slice(1, 6).map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-slate-600 hover:text-sage-800 font-semibold transition-all duration-300 text-sm tracking-wider relative group py-1"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-sage-600 transition-all duration-300 group-hover:w-full opacity-0 group-hover:opacity-100 rounded-full"></span>
                </a>
              ))}
              <div className="h-6 w-px bg-slate-200 mx-2"></div>
              <button
                onClick={onFontSizeChange}
                className="p-2 text-slate-500 hover:text-sage-700 transition-colors"
                title="Aumentar Fonte (Acessibilidade)"
              >
                <Type size={20} />
              </button>
            </nav>
          ) : (
            <nav className="hidden md:flex items-center space-x-8">
              <button
                onClick={onNavigateHome}
                className="flex items-center gap-2 text-sage-700 font-medium hover:underline"
              >
                <ArrowLeft size={16} /> Voltar para o Início
              </button>
              <button
                onClick={onFontSizeChange}
                className="p-2 text-slate-500 hover:text-sage-700 transition-colors"
                title="Aumentar Fonte (Acessibilidade)"
              >
                <Type size={20} />
              </button>
            </nav>
          )}

          {/* Mobile Menu Button - Apenas o botão de Fonte fora do StaggeredMenu */}
          <div className="md:hidden flex items-center gap-4 z-[60]">
            <button
              onClick={onFontSizeChange}
              className="p-2 text-slate-500 hover:text-sage-700 transition-colors relative z-[60]"
            >
              <Type size={24} />
            </button>
            <StaggeredMenu
              className="md:hidden"
              isFixed={true}
              position="right"
              items={[
                ...navLinks.map(link => ({ label: link.label, ariaLabel: link.label, link: link.href })),
                { label: 'Agendar Consulta', ariaLabel: 'Agendar', link: '#' }
              ]}
              socialItems={[
                { label: 'WhatsApp', link: WHATSAPP_LINK_AVAILABILITY },
                { label: 'Instagram', link: INSTAGRAM_LINK }
              ]}
              displaySocials={true}
              displayItemNumbering={true}
              menuButtonColor="#475569" // text-slate-600
              openMenuButtonColor="#1e293b" // text-slate-800
              changeMenuColorOnOpen={true}
              colors={['#f8fafc', '#f1f5f9']}
              logoUrl="" // Sem logo adicional para não conflitar com a existente
              accentColor="#0f172a"
              onMenuClose={() => {
                // Se precisar tratar o clique em 'Agendar Consulta', podemos escutar no window
                // Mas uma forma mais limpa é no clique do item se o link for '#'
              }}
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
