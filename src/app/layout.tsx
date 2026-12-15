import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { SITE_URL } from "@/content/product";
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

const OG_IMAGE = "/og.png";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "IronForge: app e painel para personal trainer escalar alunos",
  description:
    "Monte treinos, atribua em massa e acompanhe a constância dos seus alunos. Painel para o personal e app para o aluno, leves e completos.",
  alternates: { canonical: "/", languages: { "pt-BR": "/" } },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "IronForge",
    url: "/",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "IronForge: Menos planilha. Mais aluno treinando.",
      },
    ],
  },
  twitter: { card: "summary_large_image", images: [OG_IMAGE] },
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
