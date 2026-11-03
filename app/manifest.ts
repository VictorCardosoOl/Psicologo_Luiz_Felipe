import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Psicólogo Luiz Felipe | Terapia Cognitivo-Comportamental (CRP 06/181948)',
    short_name: 'Psicólogo Luiz Felipe',
    description:
      'Atendimento psicológico clínico com o Psicólogo Luiz Felipe Braziliano De Oliveira (CRP 06/181948). Especialista em Terapia Cognitivo-Comportamental (TCC) para ansiedade, depressão e burnout em São Paulo - SP e online.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#1c1917',
    lang: 'pt-BR',
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
    ],
  };
}

