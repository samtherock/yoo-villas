import localFont from "next/font/local";

export const openSans = localFont({
  src: [
    { path: "../fonts/OpenSans-Regular.ttf", weight: "300", style: "normal" },
    { path: "../fonts/OpenSans-Regular.ttf", weight: "400", style: "normal" },
    { path: "../fonts/OpenSans-Regular.ttf", weight: "500", style: "normal" },
  ],
  variable: "--font-family-sans",
  display: "swap",
});

export const zapfHumanist = localFont({
  src: [
    { path: "../fonts/Zapf-Humanist-Regular.otf", weight: "300", style: "normal" },
    { path: "../fonts/Zapf-Humanist-Regular.otf", weight: "400", style: "normal" },
  ],
  variable: "--font-family-serif",
  display: "swap",
});
