import localFont from "next/font/local";

const hanken = localFont({
  src: "./fonts/hanken-grotesk.woff2",
  weight: "100 900",
  variable: "--font-hanken",
});

// These two files hold only the letters in Suffah Education's Urdu and Arabic names.
const nastaliq = localFont({
  src: "./fonts/nastaliq-suffah.woff2",
  weight: "400",
  variable: "--font-nastaliq",
  preload: false,
  adjustFontFallback: false,
});

const amiri = localFont({
  src: "./fonts/amiri-suffah.woff2",
  weight: "400",
  variable: "--font-amiri",
  preload: false,
  adjustFontFallback: false,
});

export const fontVariables = [hanken, nastaliq, amiri].map((font) => font.variable).join(" ");
