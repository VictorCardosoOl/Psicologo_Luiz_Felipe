"use client";

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { WHATSAPP_NUMBER } from '../src/constants/data';

const formSchema = z.object({
  nome: z.string().min(2, "O nome deve ter no mínimo 2 caracteres").max(100, "Nome muito longo"),
  terapia: z.enum(["sim", "nao"], { message: "Por favor, selecione uma opção" }),
  horario: z.enum(["manha", "tarde", "noite"], { message: "Por favor, selecione uma opção" }),
  motivo: z.string().max(500, "Por favor, resuma em até 500 caracteres").optional(),
});

type FormData = z.infer<typeof formSchema>;

const WhatsAppForm: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      nome: '',
      motivo: '',
    },
  });

  const formatWhatsAppMessage = (data: FormData): string => {
    const terapiaText = data.terapia === "sim" ? "Já fiz terapia antes." : "Nunca fiz terapia antes.";
    const horarioText = data.horario === "manha" ? "Manhã" : data.horario === "tarde" ? "Tarde" : "Noite";
    const motivoText = data.motivo?.trim() ? `\n\nO principal motivo da minha busca é: *${data.motivo.trim()}*` : "";
    
    return `Olá, Luiz Felipe! Meu nome é *${data.nome.trim()}*.\n\nGostaria de agendar uma primeira sessão.\n${terapiaText}\nMinha preferência de horário é no período da *${horarioText}*.${motivoText}\n\nPodemos conversar sobre os horários disponíveis?`;
  };

  const generateWhatsAppUrl = (mensagem: string): string => {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensagem)}`;
  };

  const onSubmit = (data: FormData) => {
    try {
      setIsSubmitting(true);
      
      const mensagem = formatWhatsAppMessage(data);
      const url = generateWhatsAppUrl(mensagem);
      
      const newWindow = window.open(url, '_blank', 'noopener,noreferrer');
      if (!newWindow) {
         console.error('Falha ao abrir nova aba. Verifique o bloqueador de pop-ups.');
      }
    } catch (error) {
      console.error('Erro ao processar o formulário:', error);
    } finally {
      setTimeout(() => setIsSubmitting(false), 1000);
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
        <h3 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 tracking-tight">
          Agende sua Sessão
        </h3>
        <p className="text-xs sm:text-sm text-stone-500 mt-2 font-medium">
          Preencha rapidamente para agilizar seu atendimento.
        </p>
      </div>
      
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
        />
        {errors.nome && (
          <p className="mt-1 text-sm text-red-600 font-medium" role="alert">{errors.nome.message}</p>
        )}
      </div>

      <div className="mb-4">
        <label className="block text-[10px] sm:text-xs font-bold uppercase tracking-widest text-stone-700 mb-2">
          Você já fez terapia antes?
        </label>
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
      </div>

      <div className="mb-4">
        <label className="block text-[10px] sm:text-xs font-bold uppercase tracking-widest text-stone-700 mb-2">
          Qual sua preferência de horário?
        </label>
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
      </div>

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
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
        {isSubmitting ? "Redirecionando..." : "Falar com Luiz no WhatsApp"}
      </button>
    </form>
  );
};

export default WhatsAppForm;
