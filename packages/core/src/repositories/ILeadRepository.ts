import { ScreeningLead } from '../entities/Patient';

export interface ILeadRepository {
  create(lead: Omit<ScreeningLead, 'id' | 'criadoEm'>): Promise<ScreeningLead>;
  findById(id: string): Promise<ScreeningLead | null>;
}

