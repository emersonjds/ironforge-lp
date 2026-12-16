import type { Metadata } from "next";
import { NuvemPage } from "@/variants/nuvem/nuvem-page";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  robots: { index: false, follow: false },
};

const Model2 = () => <NuvemPage />;

export default Model2;
