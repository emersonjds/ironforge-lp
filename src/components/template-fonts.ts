import localFont from "next/font/local";

const ubuntu = localFont({
  src: [
    { path: "../../assets/fonts/ubuntu-latin-400.woff2", weight: "400" },
    { path: "../../assets/fonts/ubuntu-latin-700.woff2", weight: "700" },
  ],
  display: "swap",
  variable: "--font-ubuntu-local",
});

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

export const ubuntuFont = ubuntu.variable;
export const figtreeFont = figtree.variable;
export const manropeFont = manrope.variable;
