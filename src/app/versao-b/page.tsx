import type { Metadata } from "next";
import { EstudioPage } from "@/variants/estudio/estudio-page";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  robots: { index: false, follow: false },
};

const VersionB = () => <EstudioPage />;

export default VersionB;
