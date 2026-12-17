import localFont from "next/font/local";

const ubuntu = localFont({
  src: [
    { path: "../../assets/fonts/ubuntu-latin-400.woff2", weight: "400" },
    { path: "../../assets/fonts/ubuntu-latin-700.woff2", weight: "700" },
  ],
  display: "swap",
  variable: "--font-ubuntu-local",
});

export const ubuntuFont = ubuntu.variable;
