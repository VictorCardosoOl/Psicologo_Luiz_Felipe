"use client";

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { WHATSAPP_NUMBER } from '../src/constants/data';
import {
  createScreeningLeadSchema,
  CreateScreeningLeadDTO,
  WhatsAppUrlBuilder,
} from '@psicologo/application';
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
      window.location.assign(url);
    } catch {
      setSubmitError(
        'Não foi possível redirecionar para o WhatsApp. Tente novamente ou entre em contato diretamente.'
      );
    } finally {
      window.setTimeout(() => setIsSubmitting(false), 1200);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      data-lenis-prevent
      className="bg-white pt-4 pb-safe sm:py-8 px-6 sm:px-8 rounded-t-[2rem] sm:rounded-[2rem] shadow-[0_25px_70px_-15px_rgba(0,0,0,0.22)] border-t sm:border border-stone-200/80 w-full max-w-lg mx-auto relative overflow-y-auto max-h-[92dvh] sm:max-h-[90dvh]"
      aria-label="Formulário de triagem para agendamento"
      noValidate
    >
      {/* Mobile Bottom Sheet Handle */}
      <div className="sm:hidden w-full flex justify-center mb-4" aria-hidden="true">
        <div className="w-11 h-1 rounded-full bg-stone-300" />
      </div>

      <div className="mb-6 text-left sm:text-center pr-12 sm:pr-0">
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-stone-400 block mb-1">
          TRIAGEM INICIAL · CRP 06/181948
        </span>
        <h3
          id="modal-title"
          className="text-2xl sm:text-3xl font-serif font-medium text-stone-900 tracking-tight"
        >
          Agende sua Sessão
        </h3>
        <p className="text-xs sm:text-sm text-stone-500 mt-1 font-light">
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
          {...register('website_url_check')}
        />
      </div>

      {submitError && (
        <div
          className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700"
          role="alert"
        >
          {submitError}
        </div>
      )}

      {/* Field 1: Progressive Underline Input */}
      <div className="mb-5 group/field">
        <div className="relative flex flex-col-reverse">
          <input
            type="text"
            id="nome"
            inputMode="text"
            autoComplete="name"
            enterKeyHint="next"
            {...register('nome')}
            placeholder="Seu nome ou apelido"
            aria-invalid={errors.nome ? 'true' : 'false'}
            aria-describedby={errors.nome ? 'nome-error' : undefined}
            className={`peer w-full min-h-[48px] px-1 py-2.5 bg-transparent border-b outline-none transition-colors text-stone-900 placeholder-stone-400 font-medium text-base sm:text-sm ${
              errors.nome ? 'border-red-500' : 'border-stone-300'
            }`}
          />
          {/* Progressive 2px Underline growing left-to-right on focus */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-0 bg-stone-950 transition-all duration-500 ease-out peer-focus:w-full"
          />
          <label
            htmlFor="nome"
            className="block text-[11px] sm:text-xs font-bold uppercase tracking-widest text-stone-500 peer-focus:text-stone-950 transition-colors duration-300 mb-1"
          >
            Como você prefere ser chamado?
          </label>
        </div>
        {errors.nome && (
          <p id="nome-error" className="mt-1.5 text-xs text-red-600 font-medium" role="alert">
            {errors.nome.message}
          </p>
        )}
      </div>

      <fieldset className="mb-5">
        <legend className="block text-[11px] sm:text-xs font-bold uppercase tracking-widest text-stone-600 mb-2">
          Você já fez terapia antes?
        </legend>
        <div className="flex gap-3">
          <label className="flex-1 cursor-pointer">
            <input type="radio" value="sim" {...register('terapia')} className="peer sr-only" />
            <div className="min-h-[44px] flex items-center justify-center text-center py-2.5 px-3 rounded-xl border border-stone-200 peer-checked:border-stone-900 peer-checked:bg-stone-900 peer-checked:text-white peer-checked:shadow-md transition-all text-sm font-bold text-stone-600 hover:bg-stone-50 hover:border-stone-300 active:scale-95">
              Sim
            </div>
          </label>
          <label className="flex-1 cursor-pointer">
            <input type="radio" value="nao" {...register('terapia')} className="peer sr-only" />
            <div className="min-h-[44px] flex items-center justify-center text-center py-2.5 px-3 rounded-xl border border-stone-200 peer-checked:border-stone-900 peer-checked:bg-stone-900 peer-checked:text-white peer-checked:shadow-md transition-all text-sm font-bold text-stone-600 hover:bg-stone-50 hover:border-stone-300 active:scale-95">
              Não
            </div>
          </label>
        </div>
        {errors.terapia && (
          <p className="mt-1.5 text-xs text-red-600 font-medium" role="alert">
            {errors.terapia.message}
          </p>
        )}
      </fieldset>

      <fieldset className="mb-5">
        <legend className="block text-[11px] sm:text-xs font-bold uppercase tracking-widest text-stone-600 mb-2">
          Qual sua preferência de horário?
        </legend>
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          <label className="cursor-pointer">
            <input type="radio" value="manha" {...register('horario')} className="peer sr-only" />
            <div className="min-h-[44px] flex items-center justify-center text-center py-2.5 px-2 rounded-xl border border-stone-200 peer-checked:border-stone-900 peer-checked:bg-stone-900 peer-checked:text-white peer-checked:shadow-md transition-all text-sm font-bold text-stone-600 hover:bg-stone-50 hover:border-stone-300 active:scale-95">
              Manhã
            </div>
          </label>
          <label className="cursor-pointer">
            <input type="radio" value="tarde" {...register('horario')} className="peer sr-only" />
            <div className="min-h-[44px] flex items-center justify-center text-center py-2.5 px-2 rounded-xl border border-stone-200 peer-checked:border-stone-900 peer-checked:bg-stone-900 peer-checked:text-white peer-checked:shadow-md transition-all text-sm font-bold text-stone-600 hover:bg-stone-50 hover:border-stone-300 active:scale-95">
              Tarde
            </div>
          </label>
          <label className="cursor-pointer">
            <input type="radio" value="noite" {...register('horario')} className="peer sr-only" />
            <div className="min-h-[44px] flex items-center justify-center text-center py-2.5 px-2 rounded-xl border border-stone-200 peer-checked:border-stone-900 peer-checked:bg-stone-900 peer-checked:text-white peer-checked:shadow-md transition-all text-sm font-bold text-stone-600 hover:bg-stone-50 hover:border-stone-300 active:scale-95">
              Noite
            </div>
          </label>
        </div>
        {errors.horario && (
          <p className="mt-1.5 text-xs text-red-600 font-medium" role="alert">
            {errors.horario.message}
          </p>
        )}
      </fieldset>

      {/* Field 2: Progressive Underline Textarea */}
      <div className="mb-6">
        <div className="relative flex flex-col-reverse">
          <textarea
            id="motivo"
            rows={2}
            enterKeyHint="send"
            {...register('motivo')}
            placeholder="Ex: Ansiedade, estresse..."
            className={`peer w-full px-1 py-2 bg-transparent border-b outline-none transition-colors resize-none text-stone-900 placeholder-stone-400 font-medium text-base sm:text-sm ${
              errors.motivo ? 'border-red-500' : 'border-stone-300'
            }`}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-0 bg-stone-950 transition-all duration-500 ease-out peer-focus:w-full"
          />
          <label
            htmlFor="motivo"
            className="block text-[11px] sm:text-xs font-bold uppercase tracking-widest text-stone-500 peer-focus:text-stone-950 transition-colors duration-300 mb-1"
          >
            Motivo da busca{' '}
            <span className="text-stone-400 font-normal normal-case tracking-normal ml-1">
              (Opcional)
            </span>
          </label>
        </div>
        {errors.motivo && (
          <p className="mt-1.5 text-xs text-red-600 font-medium" role="alert">
            {errors.motivo.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full min-h-[48px] bg-stone-950 hover:bg-black active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed text-white font-bold py-3.5 px-5 sm:px-6 rounded-full transition-all duration-300 flex items-center justify-center gap-2.5 sm:gap-3 shadow-[0_8px_25px_rgba(0,0,0,0.18)] hover:shadow-[0_12px_35px_rgba(0,0,0,0.28)] hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-stone-200 text-xs sm:text-sm uppercase tracking-[0.16em]"
      >
        <WhatsAppIcon className="w-5 h-5 shrink-0" />
        <span>{isSubmitting ? 'Redirecionando...' : 'Falar com Luiz no WhatsApp'}</span>
      </button>
    </form>
  );
};

export default WhatsAppForm;
