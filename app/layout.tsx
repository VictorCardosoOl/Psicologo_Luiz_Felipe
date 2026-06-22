import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' });

export const metadata: Metadata = {
  title: {
    template: '%s | Psicólogo Luiz Felipe',
    default: 'Psicólogo Luiz Felipe | Terapia Cognitivo-Comportamental', 
  },
  description: 'Atendimento psicológico clínico com o Psicólogo Luiz Felipe. Agende sua consulta para tratamento de ansiedade, depressão e desenvolvimento pessoal.',
  keywords: ['psicólogo Luiz Felipe', 'terapia', 'psicólogo clínico', 'saúde mental'],
  openGraph: {
    title: "Psicólogo Luiz Felipe | Terapia Cognitivo-Comportamental",
    description: "Atendimento psicológico clínico com o Psicólogo Luiz Felipe. Agende sua consulta.",
    url: "https://psicologoluizfelipe.com.br",
    type: "website",
    locale: "pt_BR",
  },
  robots: {
    index: true,
    follow: true,
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Physician",
    "name": "Psicólogo Luiz Felipe",
    "url": "https://psicologoluizfelipe.com.br",
    "telephone": "+5511945182364",
    "description": "Psicólogo clínico especialista em Terapia Cognitivo-Comportamental (TCC)",
    "medicalSpecialty": "Psychiatric"
  };

  return (
    <html lang="pt-BR" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <link rel="shortcut icon" href="/favicon.ico" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-white text-stone-900 font-sans antialiased selection:bg-primary-200/30 selection:text-primary-900 overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
