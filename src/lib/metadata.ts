import type { Metadata, Viewport } from "next";
import { dictionaries, localePath, type Locale } from "@/i18n";
import { site } from "./site";

const googleSiteVerification = process.env.GOOGLE_SITE_VERIFICATION;

export function buildMetadata(locale: Locale): Metadata {
  const { meta } = dictionaries[locale];
  return {
    metadataBase: new URL(site.url),
    title: meta.title,
    description: meta.description,
    applicationName: site.name,
    alternates: {
      canonical: localePath[locale],
      languages: { fr: localePath.fr, ar: localePath.ar, "x-default": localePath.fr },
    },
    openGraph: {
      type: "website",
      siteName: site.name,
      title: meta.title,
      description: meta.description,
      url: localePath[locale],
      locale: meta.ogLocale,
      alternateLocale: locale === "fr" ? dictionaries.ar.meta.ogLocale : dictionaries.fr.meta.ogLocale,
    },
    twitter: { card: "summary_large_image", title: meta.title, description: meta.description },
    formatDetection: { telephone: false },
    // Autorise Google à montrer la grande image et un extrait complet dans les résultats
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    },
    // Validation de Google Search Console par balise meta (sur un sous-domaine netlify.app, pas d'accès au DNS).
    // Le code est à mettre dans la variable Netlify GOOGLE_SITE_VERIFICATION, puis relancer un déploiement.
    ...(googleSiteVerification && { verification: { google: googleSiteVerification } }),
  };
}

export const viewport: Viewport = {
  themeColor: "#f3f4f5",
};
