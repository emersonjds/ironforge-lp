import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SITE_URL } from "@/content/product";
import "./globals.css";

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
  <html lang="pt-BR">
    <body className="bg-ink text-gray-900 antialiased">{children}</body>
  </html>
);

export default RootLayout;
