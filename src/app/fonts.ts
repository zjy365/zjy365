import { IBM_Plex_Mono, Instrument_Serif, Manrope } from "next/font/google";

export const foldSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-fold-serif",
  display: "swap",
});

export const foldSans = Manrope({
  subsets: ["latin"],
  variable: "--font-fold-sans",
  display: "swap",
});

export const foldMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-fold-mono",
  display: "swap",
});
