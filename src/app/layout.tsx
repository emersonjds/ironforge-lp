import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import "./globals.css";

const inter = localFont({
  src: "../../assets/fonts/inter-latin.woff2",
  display: "swap",
  variable: "--font-inter-local",
});

const anton = localFont({
  src: "../../assets/fonts/anton-latin.woff2",
  display: "swap",
  variable: "--font-anton-local",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://web-production-fe757aee.up.railway.app"),
  title: "IronForge | Sistema de treino para personal trainer",
  description:
    "Monte, entregue e acompanhe o treino de muitos alunos sem planilha nem WhatsApp. O app deixa o aluno treinar sem pensar.",
  robots: { index: false, follow: false },
};

const RootLayout = ({ children }: { children: ReactNode }) => (
  <html lang="pt-BR" className={`${inter.variable} ${anton.variable}`}>
    <body className="bg-ink font-inter text-gray-900 antialiased">
      <a
        href="#conteudo"
        className="sr-only rounded-lg bg-brand-500 px-4 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
      >
        Pular para o conteúdo
      </a>
      {children}
    </body>
  </html>
);

export default RootLayout;
