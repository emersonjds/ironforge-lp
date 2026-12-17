import localFont from "next/font/local";

const figtree = localFont({
  src: "../../assets/fonts/figtree-latin-variable.woff2",
  weight: "300 900",
  display: "swap",
  variable: "--font-figtree-local",
});

const manrope = localFont({
  src: "../../assets/fonts/manrope-latin-variable.woff2",
  weight: "200 800",
  display: "swap",
  variable: "--font-manrope-local",
});

export const figtreeFont = figtree.variable;
export const manropeFont = manrope.variable;
