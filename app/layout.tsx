import type { Metadata } from "next";
import "../index.css";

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
    <html lang="pt-BR">
      <head>
        <link rel="apple-touch-icon" sizes="180x180" href="/favicons/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicons/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicons/favicon-16x16.png" />
        <link rel="manifest" href="/favicons/site.webmanifest" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&display=swap"
          rel="stylesheet"
        />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
      </head>
      <body className="bg-stone-50 text-stone-900 font-sans antialiased selection:bg-primary-200/30 selection:text-primary-900 overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
