import type { MetadataRoute } from "next";
import { localePath } from "@/i18n";
import { site } from "@/lib/site";

const languages = {
  fr: new URL(localePath.fr, site.url).href,
  ar: new URL(localePath.ar, site.url).href,
};

/** Les deux versions de la page, chacune avec son équivalent dans l'autre langue. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: languages.fr, alternates: { languages } },
    { url: languages.ar, alternates: { languages } },
  ];
}
