import type { Metadata } from "next";
import { MonocromoPage } from "@/variants/monocromo/monocromo-page";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  robots: { index: false, follow: false },
};

const Model1 = () => <MonocromoPage />;

export default Model1;
