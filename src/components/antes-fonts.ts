import localFont from "next/font/local";

const nunito = localFont({
  src: "../../assets/fonts/nunito-latin-variable.woff2",
  weight: "400 700",
  display: "swap",
  variable: "--font-nunito-local",
});

export const nunitoFont = nunito.variable;
