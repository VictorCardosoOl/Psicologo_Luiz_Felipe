/**
 * @author Victor Cardoso <https://github.com/VictorCardosoOl>
 * @provenance vc_f7d89e2a_cunyha_77440146
 * @brand BRASIL █ ARTE
 */

import { faqs } from './data';

const SITE_URL = 'https://psicologoluizfelipe.com.br';

export const seoSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: 'Psicólogo Luiz Felipe | Terapia Cognitivo-Comportamental',
      description:
        'Consultório de Psicologia Clínica especializado em Terapia Cognitivo-Comportamental (TCC) para tratamento de Ansiedade, Depressão e Burnout.',
      publisher: {
        '@id': `${SITE_URL}/#organization`,
      },
      inLanguage: 'pt-BR',
    },
    {
      '@type': ['MedicalBusiness', 'HealthAndBeautyBusiness'],
      '@id': `${SITE_URL}/#organization`,
      name: 'Psicólogo Luiz Felipe',
      legalName: 'Luiz Felipe Braziliano De Oliveira - Psicólogo Clínico',
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/images/about.webp`,
      image: `${SITE_URL}/images/Hero.webp`,
      telephone: '+5511945182364',
      email: 'contatopsicoluizfelipe@gmail.com',
      priceRange: '$$',
      description:
        'Atendimento psicológico clínico especializado com o Psicólogo Luiz Felipe Braziliano De Oliveira (CRP 06/181948). Terapia Cognitivo-Comportamental (TCC) baseada em evidências científicas em São Paulo - SP e online para todo o Brasil e exterior.',
      medicalSpecialty: 'Psychology',
      taxID: 'CRP 06/181948',
      identifier: 'CRP 06/181948',
      founder: {
        '@id': `${SITE_URL}/#psychologist`,
      },
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'São Paulo',
        addressRegion: 'SP',
        addressCountry: 'BR',
      },
      areaServed: [
        {
          '@type': 'City',
          name: 'São Paulo',
        },
        {
          '@type': 'State',
          name: 'São Paulo',
        },
        {
          '@type': 'Country',
          name: 'Brasil',
        },
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+55-11-94518-2364',
        contactType: 'customer service',
        email: 'contatopsicoluizfelipe@gmail.com',
        availableLanguage: ['Portuguese'],
        areaServed: 'BR',
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '08:00',
          closes: '20:00',
        },
      ],
      sameAs: ['https://www.instagram.com/psico.luizfelipe'],
      availableService: [
        {
          '@type': 'MedicalTherapy',
          name: 'Terapia Cognitivo-Comportamental (TCC)',
          description:
            'Tratamento baseado em evidências para reestruturação de pensamentos automáticos e regulação emocional.',
        },
        {
          '@type': 'MedicalTherapy',
          name: 'Tratamento para Ansiedade e TAG',
          description:
            'Ferramentas práticas para desacelerar a mente e controlar sintomas de pânico e ansiedade generalizada.',
        },
        {
          '@type': 'MedicalTherapy',
          name: 'Acompanhamento para Depressão e Burnout',
          description:
            'Ativação comportamental e restabelecimento de limites saudáveis de produtividade e bem-estar.',
        },
      ],
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#psychologist`,
      name: 'Luiz Felipe Braziliano De Oliveira',
      alternateName: 'Psicólogo Luiz Felipe',
      jobTitle: 'Psicólogo Clínico',
      identifier: 'CRP 06/181948',
      image: `${SITE_URL}/images/about.webp`,
      url: `${SITE_URL}/#about`,
      worksFor: {
        '@id': `${SITE_URL}/#organization`,
      },
      knowsAbout: [
        'Terapia Cognitivo-Comportamental',
        'Transtorno de Ansiedade Generalizada',
        'Depressão',
        'Síndrome de Burnout',
        'Síndrome do Pânico',
        'Regulação Emocional',
      ],
      sameAs: ['https://www.instagram.com/psico.luizfelipe'],
    },
    {
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/#faq-schema`,
      mainEntity: faqs.map((faqItem) => ({
        '@type': 'Question',
        name: faqItem.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faqItem.a,
        },
      })),
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${SITE_URL}/#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Início',
          item: `${SITE_URL}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Transtornos Atendidos',
          item: `${SITE_URL}/#sinais`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Abordagem TCC',
          item: `${SITE_URL}/#methodology`,
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'Sobre Mim',
          item: `${SITE_URL}/#about`,
        },
        {
          '@type': 'ListItem',
          position: 5,
          name: 'Serviços',
          item: `${SITE_URL}/#services`,
        },
        {
          '@type': 'ListItem',
          position: 6,
          name: 'Dúvidas Comuns',
          item: `${SITE_URL}/#faq`,
        },
        {
          '@type': 'ListItem',
          position: 7,
          name: 'Contato e Agendamento',
          item: `${SITE_URL}/#contact`,
        },
      ],
    },
  ],
};
