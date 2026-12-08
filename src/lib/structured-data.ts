import { images } from "@/components/landing/images";
import { dictionaries, localePath, type Locale } from "@/i18n";
import { site } from "./site";

const absolute = (path: string) => new URL(path, site.url).href;

/**
 * Données structurées (schema.org) lues par Google : la fiche du magasin et le site.
 * Le même @id dans les deux langues indique à Google qu'il s'agit d'un seul et même commerce.
 * Seuls des faits confirmés y figurent : horaires, coordonnées GPS et zone desservie
 * sont à ajouter quand le client les aura donnés (voir README).
 */
export function buildJsonLd(locale: Locale) {
  const t = dictionaries[locale];
  const storeId = absolute("/#store");

  const services = [
    { name: t.services.featured.title, description: t.services.featured.text },
    ...t.services.items.map((item) => ({ name: item.title, description: item.text })),
  ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ElectronicsStore",
        "@id": storeId,
        name: site.name,
        description: t.meta.description,
        url: absolute(localePath[locale]),
        image: absolute(images.store.src),
        logo: absolute(images.logo.src),
        telephone: site.phones.map((phone) => phone.tel),
        email: site.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: site.address.street,
          addressLocality: site.address.city,
          addressRegion: site.address.region,
          addressCountry: site.address.country,
        },
        sameAs: Object.values(site.social),
        brand: ["Dahua", "Hikvision"].map((name) => ({ "@type": "Brand", name })),
        // Prestations seulement : des produits sans prix déclencheraient des avertissements dans Search Console
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: t.services.title,
          itemListElement: services.map((service) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", ...service, provider: { "@id": storeId } },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": absolute("/#website"),
        url: absolute("/"),
        name: site.name,
        inLanguage: ["fr", "ar"],
        publisher: { "@id": storeId },
      },
    ],
  };
}
