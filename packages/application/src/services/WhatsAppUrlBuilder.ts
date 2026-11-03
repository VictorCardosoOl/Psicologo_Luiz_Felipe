import { CreateScreeningLeadDTO } from '../dtos/CreateScreeningLeadDTO';

export class WhatsAppUrlBuilder {
  private static sanitizeText(text: string): string {
    return text
      .replace(/[*_~`]/g, '')
      .replace(/[\r\n]+/g, ' ')
      .trim();
  }

  static build(data: CreateScreeningLeadDTO, phoneNumber: string = "5511945182364"): string {
    const nomeLimpo = this.sanitizeText(data.nome);
    const terapiaText = data.terapia === "sim" ? "Já fiz terapia antes." : "Nunca fiz terapia antes.";
    const horarioMap: Record<CreateScreeningLeadDTO["horario"], string> = {
      manha: "Manhã",
      tarde: "Tarde",
      noite: "Noite",
    };
    const horarioText = horarioMap[data.horario];
    const motivoLimpo = data.motivo ? this.sanitizeText(data.motivo) : "";
    const motivoText = motivoLimpo ? `\n\nO principal motivo da minha busca é: *${motivoLimpo}*` : "";

    const mensagem = `Olá, Luiz Felipe! Meu nome é *${nomeLimpo}*.\n\nGostaria de agendar uma primeira sessão.\n${terapiaText}\nMinha preferência de horário é no período da *${horarioText}*.${motivoText}\n\nPodemos conversar sobre os horários disponíveis?`;

    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(mensagem)}`;
  }
}
