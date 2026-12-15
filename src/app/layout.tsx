import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import "./globals.css";

const inter = localFont({
  src: "../../assets/fonts/inter-latin.woff2",
  display: "swap",
  variable: "--font-inter-local",
});

export const metadata: Metadata = {
  title: "IronForge | Sistema de treino para personal trainer",
  description:
    "Monte, entregue e acompanhe o treino de muitos alunos sem planilha nem WhatsApp. O app deixa o aluno treinar sem pensar.",
};

const RootLayout = ({ children }: { children: ReactNode }) => (
  <html lang="pt-BR" className={inter.variable}>
    <body className="bg-brand-25 font-inter text-gray-900 antialiased">
      {children}
    </body>
  </html>
);

export default RootLayout;
