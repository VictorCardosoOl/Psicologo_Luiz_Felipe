/**
 * @author Victor Cardoso <https://github.com/VictorCardosoOl>
 * @provenance vc_f7d89e2a_cunyha_77440146
 * @brand BRASIL █ ARTE
 */

import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import DevConsoleSignature from "../components/DevConsoleSignature";
import { seoSchema } from "../src/constants/seoSchema";

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' });

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://psicologoluizfelipe.com.br";

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
  themeColor: '#ffffff',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: '%s | Psicólogo Luiz Felipe (CRP 06/181948)',
    default: 'Psicólogo Luiz Felipe | Terapia Cognitivo-Comportamental (CRP 06/181948)',
  },
  description:
    'Atendimento psicológico clínico com o Psicólogo Luiz Felipe Braziliano De Oliveira (CRP 06/181948). Especialista em Terapia Cognitivo-Comportamental (TCC) para ansiedade, depressão e burnout em São Paulo - SP e online.',
  keywords: [
    'Psicólogo Luiz Felipe',
    'Luiz Felipe Braziliano De Oliveira',
    'CRP 06/181948',
    'Terapia Cognitivo-Comportamental',
    'TCC',
    'psicólogo clínico São Paulo',
    'psicoterapia online',
    'tratamento para ansiedade',
    'tratamento para depressão',
    'tratamento para burnout',
    'saúde mental',
  ],
  authors: [
    { name: 'Luiz Felipe Braziliano De Oliveira (CRP 06/181948)' },
    { name: 'Victor Cardoso', url: 'https://github.com/VictorCardosoOl' },
  ],
  creator: 'Victor Cardoso',
  publisher: 'Psicólogo Luiz Felipe',
  category: 'health',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Psicólogo Luiz Felipe | Terapia Cognitivo-Comportamental (CRP 06/181948)',
    description:
      'Atendimento psicológico clínico especializado em Terapia Cognitivo-Comportamental (TCC) com o Psicólogo Luiz Felipe (CRP 06/181948). Sessões online para São Paulo, Brasil e exterior.',
    url: SITE_URL,
    siteName: 'Psicólogo Luiz Felipe',
    type: 'website',
    locale: 'pt_BR',
    images: [
      {
        url: '/images/Hero.webp',
        width: 1200,
        height: 630,
        alt: 'Psicólogo Luiz Felipe Braziliano De Oliveira (CRP 06/181948) — Terapia Cognitivo-Comportamental',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Psicólogo Luiz Felipe | Terapia Cognitivo-Comportamental (CRP 06/181948)',
    description:
      'Psicoterapia clínica em Terapia Cognitivo-Comportamental (TCC) para ansiedade, depressão e burnout com o Psicólogo Luiz Felipe (CRP 06/181948).',
    images: ['/images/Hero.webp'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="author" href="/llms.txt" />
        <meta name="creator" content="Victor Cardoso" />
        <meta name="developer" content="Victor Cardoso (https://github.com/VictorCardosoOl)" />
        <meta name="x-author-signature" content="vc_f7d89e2a_cunyha_77440146" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(seoSchema) }}
        />
      </head>
      <body className="bg-white text-stone-900 font-sans antialiased selection:bg-primary-200/30 selection:text-primary-900">
        <DevConsoleSignature />
        {children}
      </body>
    </html>
  );
}
