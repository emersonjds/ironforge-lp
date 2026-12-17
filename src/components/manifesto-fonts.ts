import localFont from "next/font/local";

const plusJakartaSans = localFont({
  src: "../../assets/fonts/plus-jakarta-sans-latin-variable.woff2",
  weight: "400 700",
  display: "swap",
  variable: "--font-jakarta-local",
});

export const jakartaFont = plusJakartaSans.variable;
