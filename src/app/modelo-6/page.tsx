import type { Metadata } from "next";
import { BentoPage } from "@/variants/bento/bento-page";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  robots: { index: false, follow: false },
};

const Model6 = () => <BentoPage />;

export default Model6;
