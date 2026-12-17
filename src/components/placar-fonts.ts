import localFont from "next/font/local";

const inter = localFont({
  src: "../../assets/fonts/inter-latin.woff2",
  display: "swap",
  variable: "--font-inter-local",
});

export const placarFonts = `${inter.variable} font-inter`;
