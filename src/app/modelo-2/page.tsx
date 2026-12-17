import type { Metadata } from "next";
import { ManifestoPage } from "@/variants/manifesto/manifesto-page";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  robots: { index: false, follow: false },
};

const Model2 = () => <ManifestoPage />;

export default Model2;
