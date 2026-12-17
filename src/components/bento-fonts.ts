import localFont from "next/font/local";

const manrope = localFont({
  src: "../../assets/fonts/manrope-latin-variable.woff2",
  weight: "200 800",
  display: "swap",
  variable: "--font-manrope-local",
});

export const manropeFont = manrope.variable;
