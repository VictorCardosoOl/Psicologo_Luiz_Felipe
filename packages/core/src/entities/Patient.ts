export interface Patient {
  id: string;
  name: string;
  preferredName?: string;
  email?: string;
  phone?: string;
  consentLgpd: boolean;
  createdAt: Date;
}

export interface ScreeningLead {
  id: string;
  nome: string;
  jaFezTerapia: boolean;
  periodoPreferencia: 'manha' | 'tarde' | 'noite';
  motivo?: string;
  status: 'PENDENTE' | 'ENCAMINHADO' | 'CONVERTIDO';
  criadoEm: Date;
}

