import type { Metadata } from "next";
import { BentoPage } from "@/variants/bento/bento-page";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  robots: { index: false, follow: false },
};

const VersionC = () => <BentoPage />;

export default VersionC;
