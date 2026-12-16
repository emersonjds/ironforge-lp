import type { Metadata } from "next";
import { RevistaPage } from "@/variants/revista/revista-page";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  robots: { index: false, follow: false },
};

const Model5 = () => <RevistaPage />;

export default Model5;
