import { z } from 'zod';

export const createScreeningLeadSchema = z.object({
  nome: z
    .string()
    .trim()
    .min(2, "O nome deve ter no mínimo 2 caracteres")
    .max(100, "Nome muito longo")
    .regex(/^[^<>{}[\]\\^`~*]+$/, "O nome contém caracteres inválidos"),
  terapia: z.enum(["sim", "nao"], { message: "Por favor, selecione uma opção" }),
  horario: z.enum(["manha", "tarde", "noite"], { message: "Por favor, selecione uma opção" }),
  motivo: z.string().max(500, "Por favor, resuma em até 500 caracteres").optional(),
  website_url_check: z.string().max(0, "Acesso automatizado detectado").optional(),
});

export type CreateScreeningLeadDTO = z.infer<typeof createScreeningLeadSchema>;
