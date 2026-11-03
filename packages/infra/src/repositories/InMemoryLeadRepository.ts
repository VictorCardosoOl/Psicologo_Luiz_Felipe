import { ILeadRepository, ScreeningLead } from '@psicologo/core';

export class InMemoryLeadRepository implements ILeadRepository {
  private leads: ScreeningLead[] = [];

  async create(lead: Omit<ScreeningLead, 'id' | 'criadoEm'>): Promise<ScreeningLead> {
    const newLead: ScreeningLead = {
      ...lead,
      id: `lead_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
      criadoEm: new Date(),
    };
    this.leads.push(newLead);
    return newLead;
  }

  async findById(id: string): Promise<ScreeningLead | null> {
    return this.leads.find((l) => l.id === id) || null;
  }
}

