import {
  SubmitScreeningLeadUseCase,
  createScreeningLeadSchema,
} from '@psicologo/application';
import { InMemoryLeadRepository } from '@psicologo/infra';

export class ScreeningController {
  private submitUseCase = new SubmitScreeningLeadUseCase();
  private leadRepository = new InMemoryLeadRepository();

  async handleScreening(reqBody: unknown) {
    try {
      const parsedBody = createScreeningLeadSchema.safeParse(reqBody);

      if (!parsedBody.success) {
        return {
          success: false,
          statusCode: 400,
          error: parsedBody.error.issues[0]?.message ?? 'Dados de triagem inválidos.',
        };
      }

      const result = this.submitUseCase.execute(parsedBody.data);

      await this.leadRepository.create({
        nome: result.leadData.nome,
        jaFezTerapia: result.leadData.terapia === 'sim',
        periodoPreferencia: result.leadData.horario,
        motivo: result.leadData.motivo,
        status: 'ENCAMINHADO',
      });

      return {
        success: true,
        statusCode: 200,
        data: result,
      };
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Erro interno ao processar triagem.';
      return {
        success: false,
        statusCode: 500,
        error: message,
      };
    }
  }
}


