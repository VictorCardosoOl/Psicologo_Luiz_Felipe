import test from 'node:test';
import assert from 'node:assert/strict';
import { WhatsAppUrlBuilder } from './WhatsAppUrlBuilder';
import { createScreeningLeadSchema } from '../dtos/CreateScreeningLeadDTO';

test('createScreeningLeadSchema validates valid screening leads and rejects empty name', () => {
  const valid = createScreeningLeadSchema.safeParse({
    nome: 'Maria Silva',
    terapia: 'sim',
    horario: 'manha',
    motivo: 'Ansiedade no trabalho',
    website_url_check: '',
  });
  assert.equal(valid.success, true);

  const invalid = createScreeningLeadSchema.safeParse({
    nome: 'A',
    terapia: 'sim',
    horario: 'manha',
  });
  assert.equal(invalid.success, false);
});

test('WhatsAppUrlBuilder builds sanitized wa.me redirect URL', () => {
  const url = WhatsAppUrlBuilder.build(
    {
      nome: '*Carlos* _Eduardo_',
      terapia: 'nao',
      horario: 'noite',
      motivo: 'Burnout',
    },
    '5511945182364'
  );
  assert.ok(url.startsWith('https://wa.me/5511945182364?text='));
  const decoded = decodeURIComponent(url);
  assert.ok(decoded.includes('Meu nome é *Carlos Eduardo*'));
  assert.ok(decoded.includes('Nunca fiz terapia antes.'));
  assert.ok(decoded.includes('*Noite*'));
  assert.ok(decoded.includes('*Burnout*'));
});
