import localFont from "next/font/local";

const figtree = localFont({
  src: "../../assets/fonts/figtree-latin-variable.woff2",
  weight: "300 900",
  display: "swap",
  variable: "--font-figtree-local",
});

export const figtreeFont = figtree.variable;
