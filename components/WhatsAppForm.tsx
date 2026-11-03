"use client";

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { WHATSAPP_NUMBER } from '../src/constants/data';
import { createScreeningLeadSchema, CreateScreeningLeadDTO, WhatsAppUrlBuilder } from '@psicologo/application';
import { WhatsAppIcon } from '@psicologo/ui';

const WhatsAppForm: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateScreeningLeadDTO>({
    resolver: zodResolver(createScreeningLeadSchema),
    defaultValues: {
      nome: '',
      motivo: '',
      website_url_check: '',
    },
  });

  const onSubmit = (data: CreateScreeningLeadDTO) => {
    if (data.website_url_check && data.website_url_check.length > 0) {
      return;
    }

    setSubmitError(null);
    setIsSubmitting(true);

    try {
      const url = WhatsAppUrlBuilder.build(data, WHATSAPP_NUMBER);
      const newWindow = window.open(url, '_blank', 'noopener,noreferrer');

      if (!newWindow || newWindow.closed || typeof newWindow.closed === 'undefined') {
        window.location.assign(url);
      }
    } catch {
      setSubmitError('Não foi possível redirecionar para o WhatsApp. Tente novamente ou entre em contato diretamente.');
    } finally {
      setTimeout(() => setIsSubmitting(false), 1200);
    }
  };

  return (
    <form 
      onSubmit={handleSubmit(onSubmit)} 
      className="bg-white/95 backdrop-blur-xl p-6 sm:p-8 rounded-[2rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] border border-white/50 w-full max-w-lg mx-auto relative overflow-y-auto max-h-[90vh] custom-scrollbar"
      aria-label="Formulário de triagem para agendamento"
      noValidate
    >
      <div className="mb-6 text-center">
        <h3 id="modal-title" className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 tracking-tight">
          Agende sua Sessão
        </h3>
        <p className="text-xs sm:text-sm text-stone-500 mt-2 font-medium">
          Preencha rapidamente para agilizar seu atendimento.
        </p>
      </div>

      {/* Honeypot invisível para captura de spambots */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website_url_check">Não preencha este campo</label>
        <input 
          type="text" 
          id="website_url_check" 
          tabIndex={-1} 
          autoComplete="off" 
          {...register("website_url_check")} 
        />
      </div>

      {submitError && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700" role="alert">
          {submitError}
        </div>
      )}
      
      <div className="mb-4">
        <label htmlFor="nome" className="block text-[10px] sm:text-xs font-bold uppercase tracking-widest text-stone-700 mb-2">
          Como você prefere ser chamado?
        </label>
        <input 
          type="text" 
          id="nome" 
          {...register("nome")}
          className={`w-full px-4 py-2.5 sm:py-3 bg-stone-50/80 border rounded-xl focus:bg-white focus:ring-2 focus:ring-stone-900/10 focus:border-stone-900 outline-none transition-all text-stone-800 placeholder-stone-400 font-medium text-sm ${errors.nome ? 'border-red-500' : 'border-stone-200'}`}
          placeholder="Seu nome ou apelido"
          aria-invalid={errors.nome ? "true" : "false"}
          aria-describedby={errors.nome ? "nome-error" : undefined}
        />
        {errors.nome && (
          <p id="nome-error" className="mt-1 text-sm text-red-600 font-medium" role="alert">{errors.nome.message}</p>
        )}
      </div>

      <fieldset className="mb-4">
        <legend className="block text-[10px] sm:text-xs font-bold uppercase tracking-widest text-stone-700 mb-2">
          Você já fez terapia antes?
        </legend>
        <div className="flex gap-3">
          <label className="flex-1 cursor-pointer">
            <input type="radio" value="sim" {...register("terapia")} className="peer sr-only" />
            <div className="text-center py-2.5 sm:py-3 rounded-xl border border-stone-200 peer-checked:border-stone-900 peer-checked:bg-stone-900 peer-checked:text-white peer-checked:shadow-md transition-all text-sm font-bold text-stone-600 hover:bg-stone-50 hover:border-stone-300">
              Sim
            </div>
          </label>
          <label className="flex-1 cursor-pointer">
            <input type="radio" value="nao" {...register("terapia")} className="peer sr-only" />
            <div className="text-center py-2.5 sm:py-3 rounded-xl border border-stone-200 peer-checked:border-stone-900 peer-checked:bg-stone-900 peer-checked:text-white peer-checked:shadow-md transition-all text-sm font-bold text-stone-600 hover:bg-stone-50 hover:border-stone-300">
              Não
            </div>
          </label>
        </div>
        {errors.terapia && <p className="mt-1 text-sm text-red-600 font-medium" role="alert">{errors.terapia.message}</p>}
      </fieldset>

      <fieldset className="mb-4">
        <legend className="block text-[10px] sm:text-xs font-bold uppercase tracking-widest text-stone-700 mb-2">
          Qual sua preferência de horário?
        </legend>
        <div className="flex gap-2 sm:gap-3">
          <label className="flex-1 cursor-pointer">
            <input type="radio" value="manha" {...register("horario")} className="peer sr-only" />
            <div className="text-center py-2.5 sm:py-3 rounded-xl border border-stone-200 peer-checked:border-stone-900 peer-checked:bg-stone-900 peer-checked:text-white peer-checked:shadow-md transition-all text-sm font-bold text-stone-600 hover:bg-stone-50 hover:border-stone-300">
              Manhã
            </div>
          </label>
          <label className="flex-1 cursor-pointer">
            <input type="radio" value="tarde" {...register("horario")} className="peer sr-only" />
            <div className="text-center py-2.5 sm:py-3 rounded-xl border border-stone-200 peer-checked:border-stone-900 peer-checked:bg-stone-900 peer-checked:text-white peer-checked:shadow-md transition-all text-sm font-bold text-stone-600 hover:bg-stone-50 hover:border-stone-300">
              Tarde
            </div>
          </label>
          <label className="flex-1 cursor-pointer">
            <input type="radio" value="noite" {...register("horario")} className="peer sr-only" />
            <div className="text-center py-2.5 sm:py-3 rounded-xl border border-stone-200 peer-checked:border-stone-900 peer-checked:bg-stone-900 peer-checked:text-white peer-checked:shadow-md transition-all text-sm font-bold text-stone-600 hover:bg-stone-50 hover:border-stone-300">
              Noite
            </div>
          </label>
        </div>
        {errors.horario && <p className="mt-1 text-sm text-red-600 font-medium" role="alert">{errors.horario.message}</p>}
      </fieldset>

      <div className="mb-6">
        <label htmlFor="motivo" className="block text-[10px] sm:text-xs font-bold uppercase tracking-widest text-stone-700 mb-2">
          Motivo da busca <span className="text-stone-400 font-normal normal-case tracking-normal ml-1">(Opcional)</span>
        </label>
        <textarea 
          id="motivo" 
          rows={2}
          {...register("motivo")}
          className={`w-full px-4 py-2.5 sm:py-3 bg-stone-50/80 border rounded-xl focus:bg-white focus:ring-2 focus:ring-stone-900/10 focus:border-stone-900 outline-none transition-all resize-none text-stone-800 placeholder-stone-400 font-medium text-sm ${errors.motivo ? 'border-red-500' : 'border-stone-200'}`}
          placeholder="Ex: Ansiedade, estresse..."
        />
        {errors.motivo && (
          <p className="mt-1 text-sm text-red-600 font-medium" role="alert">{errors.motivo.message}</p>
        )}
      </div>

      <button 
        type="submit" 
        disabled={isSubmitting}
        className="w-full bg-[#1b1b1b] hover:bg-black disabled:opacity-70 disabled:cursor-not-allowed text-white font-bold py-3.5 px-6 rounded-xl transition-all duration-300 flex items-center justify-center gap-3 shadow-[0_8px_20px_rgba(0,0,0,0.15)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.25)] hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-stone-200"
      >
        <WhatsAppIcon className="w-6 h-6" />
        {isSubmitting ? "Redirecionando..." : "Falar com Luiz no WhatsApp"}
      </button>
    </form>
  );
};

export default WhatsAppForm;
