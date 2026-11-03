import { MetadataRoute } from 'next';

const SITE_DOMAIN = process.env.NEXT_PUBLIC_SITE_URL || 'https://[SEU_DOMINIO_AQUI.com.br]';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_DOMAIN}/`,
      lastModified: new Date('2026-11-03'),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
  ];
}
