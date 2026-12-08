import type { NextConfig } from "next";
import { PHASE_PRODUCTION_BUILD } from "next/constants";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Une page 404 commune aux deux mises en page racines (/ et /ar)
    globalNotFound: true,
  },
  turbopack: {
    // Évite que Next remonte jusqu'à un package-lock.json du dossier utilisateur
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default function config(phase: string): NextConfig {
  // L'adresse du site est figée dans les pages au moment du build (liens de partage, sitemap, Google)
  // La config est chargée deux fois pendant le build : la variable évite d'afficher l'avertissement en double
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? process.env.URL;
  if (phase === PHASE_PRODUCTION_BUILD && !siteUrl && !process.env.SITE_URL_WARNED) {
    process.env.SITE_URL_WARNED = "1";
    console.warn(
      "\n⚠ NEXT_PUBLIC_SITE_URL n'est pas défini : les liens canoniques, l'image de partage et le sitemap " +
        "pointeront vers http://localhost:3000. Définissez-le avant `npm run build` pour la mise en ligne.\n",
    );
  }
  return nextConfig;
}
