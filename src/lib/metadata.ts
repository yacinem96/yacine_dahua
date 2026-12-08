import type { Metadata, Viewport } from "next";
import { dictionaries, localePath, type Locale } from "@/i18n";
import { site } from "./site";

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
  };
}

export const viewport: Viewport = {
  themeColor: "#f3f4f5",
};
