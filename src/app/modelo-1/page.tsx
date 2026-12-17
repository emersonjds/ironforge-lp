import type { Metadata } from "next";
import { VerdePage } from "@/variants/verde/verde-page";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  robots: { index: false, follow: false },
};

const Model1 = () => <VerdePage />;

export default Model1;
