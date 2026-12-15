import type { Metadata } from "next";
import { HomePage } from "../home-page";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  robots: { index: false, follow: false },
};

const VersionB = () => <HomePage ctaVariant="b" />;

export default VersionB;
