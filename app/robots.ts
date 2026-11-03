import { MetadataRoute } from 'next';

const SITE_DOMAIN = process.env.NEXT_PUBLIC_SITE_URL || 'https://[SEU_DOMINIO_AQUI.com.br]';

const AI_CRAWLERS = [
  'Google-Extended',
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'PerplexityBot',
  'Applebot-Extended',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/llms.txt', '/_next/static/'],
        disallow: ['/api/', '/admin/', '/private/', '/_next/data/'],
      },
      ...AI_CRAWLERS.map((crawler) => ({
        userAgent: crawler,
        allow: ['/', '/llms.txt'],
        disallow: ['/api/', '/admin/'],
      })),
    ],
    sitemap: `${SITE_DOMAIN}/sitemap.xml`,
  };
}
