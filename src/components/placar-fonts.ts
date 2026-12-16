import localFont from "next/font/local";

const inter = localFont({
  src: "../../assets/fonts/inter-latin.woff2",
  display: "swap",
  variable: "--font-inter-local",
});

const anton = localFont({
  src: "../../assets/fonts/anton-latin.woff2",
  display: "swap",
  variable: "--font-anton-local",
});

export const placarFonts = `${inter.variable} ${anton.variable} font-inter`;
