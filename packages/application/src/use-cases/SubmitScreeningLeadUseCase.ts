import { CreateScreeningLeadDTO, createScreeningLeadSchema } from '../dtos/CreateScreeningLeadDTO';
import { WhatsAppUrlBuilder } from '../services/WhatsAppUrlBuilder';

export interface SubmitScreeningResult {
  whatsAppUrl: string;
  leadData: CreateScreeningLeadDTO;
}

export class SubmitScreeningLeadUseCase {
  execute(input: CreateScreeningLeadDTO): SubmitScreeningResult {
    const validatedData = createScreeningLeadSchema.parse(input);
    const whatsAppUrl = WhatsAppUrlBuilder.build(validatedData);

    return {
      whatsAppUrl,
      leadData: validatedData,
    };
  }
}

