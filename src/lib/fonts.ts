import { Archivo, Noto_Kufi_Arabic } from "next/font/google";

// Archivo avec l'axe de largeur (wdth) : large et gras pour les titres,
// normal pour le texte.
export const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

// Même police pour la page arabe, mais sans police de repli ajustée :
// la police de repli (Arial) contient des glyphes arabes et passerait
// devant Noto Kufi Arabic dans la pile de polices.
export const archivoLatin = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo-latin",
  display: "swap",
  adjustFontFallback: false,
  preload: false,
});

export const kufi = Noto_Kufi_Arabic({
  subsets: ["arabic"],
  variable: "--font-kufi",
  display: "swap",
});
