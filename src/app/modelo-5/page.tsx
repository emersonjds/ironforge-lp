import type { Metadata } from "next";
import { AntesPage } from "@/variants/antes/antes-page";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  robots: { index: false, follow: false },
};

const Model5 = () => <AntesPage />;

export default Model5;
