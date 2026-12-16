import type { Metadata } from "next";
import { HomePage } from "../home-page";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  robots: { index: false, follow: false },
};

const Model3 = () => <HomePage dual />;

export default Model3;
