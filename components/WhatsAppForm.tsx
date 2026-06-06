"use client";

import React, { useState } from 'react';
import { WHATSAPP_NUMBER } from '../data';

const WhatsAppForm: React.FC = () => {
  const [formData, setFormData] = useState({
    nome: '',
    motivo: '',
    convenio: 'Particular (Sem convênio)'
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const telefone = WHATSAPP_NUMBER; 
    
    const mensagem = `Olá, Luiz Felipe! Meu nome é *${formData.nome.trim()}*.\n\nGostaria de agendar uma primeira sessão. O principal motivo da minha busca é: *${formData.motivo.trim()}*.\n\nModalidade/Convênio: *${formData.convenio}*.\n\nPodemos conversar sobre os horários disponíveis?`;
    
    const url = `https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`;
    
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <form 
      onSubmit={handleSubmit} 
      className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-stone-100 w-full max-w-lg mx-auto"
      aria-label="Formulário de triagem para agendamento"
    >
      <h3 className="text-2xl font-semibold mb-6 text-stone-800">
        Agende sua Primeira Sessão
      </h3>
      
      <div className="mb-4">
        <label htmlFor="nome" className="block text-sm font-medium text-stone-600 mb-1">
          Como você prefere ser chamado?
        </label>
        <input 
          type="text" 
          id="nome" 
          name="nome"
          required 
          value={formData.nome}
          onChange={handleChange}
          className="w-full px-4 py-3 border border-stone-200 rounded-lg focus:ring-2 focus:ring-stone-400 focus:border-transparent outline-none transition-all text-stone-800"
          placeholder="Seu nome"
        />
      </div>

      <div className="mb-4">
        <label htmlFor="motivo" className="block text-sm font-medium text-stone-600 mb-1">
          Motivo da busca (Opcional, mas ajuda na triagem)
        </label>
        <textarea 
          id="motivo" 
          name="motivo"
          rows={3}
          value={formData.motivo}
          onChange={handleChange}
          className="w-full px-4 py-3 border border-stone-200 rounded-lg focus:ring-2 focus:ring-stone-400 focus:border-transparent outline-none transition-all resize-none text-stone-800"
          placeholder="Ex: Ansiedade, estresse no trabalho, autoconhecimento..."
        />
      </div>

      <div className="mb-8">
        <label htmlFor="convenio" className="block text-sm font-medium text-stone-600 mb-1">
          Forma de Atendimento
        </label>
        <select 
          id="convenio" 
          name="convenio"
          value={formData.convenio}
          onChange={handleChange}
          className="w-full px-4 py-3 border border-stone-200 rounded-lg focus:ring-2 focus:ring-stone-400 outline-none transition-all text-stone-800 bg-white"
        >
          <option value="Particular (Sem convênio)">Atendimento Particular</option>
          <option value="Bradesco Saúde (Reembolso)">Bradesco Saúde (Reembolso)</option>
          <option value="SulAmérica (Reembolso)">SulAmérica (Reembolso)</option>
          <option value="Outro Convênio">Outro Convênio</option>
        </select>
      </div>

      <button 
        type="submit" 
        className="w-full bg-[#25d366] hover:bg-[#20bd5a] text-white font-semibold py-4 px-6 rounded-lg transition-all duration-300 flex items-center justify-center gap-3 shadow-md hover:shadow-lg hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-green-200"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
        Falar com Luiz no WhatsApp
      </button>
    </form>
  );
};

export default WhatsAppForm;
