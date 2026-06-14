import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' });

export const metadata: Metadata = {
  title: "Luiz Felipe Braziliano | Psicólogo Clínico - TCC",
  description: "Atendimento psicológico clínico especializado em Terapia Cognitivo-Comportamental (TCC). Agende sua sessão para tratar ansiedade, depressão e focar em saúde mental.",
  keywords: ["Psicólogo", "TCC", "Terapia Cognitivo-Comportamental", "Ansiedade", "Depressão", "Terapia Online", "Saúde Mental"],
  openGraph: {
    title: "Luiz Felipe Braziliano | Psicólogo Clínico - TCC",
    description: "Inicie sua jornada de autoconhecimento com foco e clareza. Especialista em TCC.",
    url: "https://seusite.com.br",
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
  return (
    <html lang="pt-BR" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <link rel="shortcut icon" href="/favicon.ico" />
      </head>
      <body className="bg-white text-stone-900 font-sans antialiased selection:bg-primary-200/30 selection:text-primary-900 overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
