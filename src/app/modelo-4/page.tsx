import type { Metadata } from "next";
import { VitrinePage } from "@/variants/vitrine/vitrine-page";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  robots: { index: false, follow: false },
};

const Model4 = () => <VitrinePage />;

export default Model4;
