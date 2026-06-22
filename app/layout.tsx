import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' });

export const metadata: Metadata = {
  title: "Psicólogo Luiz Felipe Braziliano | Especialista em TCC",
  description: "Busca um psicólogo? Luiz Felipe Braziliano oferece atendimento online e presencial em Terapia Cognitivo-Comportamental (TCC) focado em ansiedade, depressão e saúde mental.",
  keywords: ["Psicólogo Luiz Felipe", "Psicólogo Luiz Felipe Braziliano", "Luiz Felipe Psicólogo", "Psicólogo", "TCC", "Terapia Cognitivo-Comportamental", "Ansiedade", "Depressão", "Terapia Online", "Saúde Mental"],
  openGraph: {
    title: "Psicólogo Luiz Felipe Braziliano | Especialista em TCC",
    description: "Inicie sua jornada de autoconhecimento com foco e clareza. Luiz Felipe é Psicólogo Clínico especialista em TCC.",
    url: "https://seusite.com.br", // Recomenda-se trocar pelo domínio oficial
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
    "name": "Psicólogo Luiz Felipe Braziliano",
    "description": "Psicólogo Clínico especialista em Terapia Cognitivo-Comportamental (TCC)",
    "url": "https://seusite.com.br", // Trocar depois
    "medicalSpecialty": "Psychiatric",
    "availableService": {
      "@type": "MedicalTest",
      "name": "Psicoterapia Online e Presencial"
    }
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
