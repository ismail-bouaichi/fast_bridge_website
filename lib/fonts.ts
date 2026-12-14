import localFont from "next/font/local";

// Fonts are bundled locally (no request to Google at build or run time).
export const poppins = localFont({
  variable: "--font-poppins",
  display: "swap",
  src: [
    { path: "../app/fonts/poppins-latin-400-normal.woff2", weight: "400" },
    { path: "../app/fonts/poppins-latin-500-normal.woff2", weight: "500" },
    { path: "../app/fonts/poppins-latin-600-normal.woff2", weight: "600" },
    { path: "../app/fonts/poppins-latin-700-normal.woff2", weight: "700" },
    { path: "../app/fonts/poppins-latin-800-normal.woff2", weight: "800" },
  ],
});

export const tajawal = localFont({
  variable: "--font-tajawal",
  display: "swap",
  preload: false,
  src: [
    { path: "../app/fonts/tajawal-arabic-400-normal.woff2", weight: "400" },
    { path: "../app/fonts/tajawal-arabic-500-normal.woff2", weight: "500" },
    { path: "../app/fonts/tajawal-arabic-700-normal.woff2", weight: "700" },
    { path: "../app/fonts/tajawal-arabic-800-normal.woff2", weight: "800" },
  ],
});

export const mono = localFont({
  variable: "--font-mono",
  display: "swap",
  src: [
    { path: "../app/fonts/jetbrains-mono-latin-400-normal.woff2", weight: "400" },
    { path: "../app/fonts/jetbrains-mono-latin-500-normal.woff2", weight: "500" },
  ],
});
