import { dictionaries, localePath, type Locale } from "@/i18n";
import { site } from "@/lib/site";
import { Hero } from "./hero";
import { images } from "./images";
import { MobileActionBar } from "./mobile-action-bar";
import { Process } from "./process";
import { Products } from "./products";
import { Services } from "./services";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { Visit } from "./visit";
import { Works } from "./works";

export function LandingPage({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];

  // Fiche « commerce local » pour Google
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Store",
    name: site.name,
    description: t.meta.description,
    url: new URL(localePath[locale], site.url).toString(),
    image: new URL(images.store.src, site.url).toString(),
    logo: new URL(images.logo.src, site.url).toString(),
    telephone: site.phones.map((phone) => phone.tel),
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      addressCountry: site.address.country,
    },
    brand: ["Dahua", "Hikvision"].map((name) => ({ "@type": "Brand", name })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <a
        href="#main"
        className="sr-only z-50 rounded-full bg-ink px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:inset-s-4 focus:top-3"
      >
        {t.nav.skip}
      </a>
      <SiteHeader t={t} locale={locale} />
      <main id="main">
        <Hero t={t} />
        <Services t={t} />
        <Process t={t} />
        <Products t={t} />
        <Works t={t} />
        <Visit t={t} />
      </main>
      <SiteFooter t={t} />
      <MobileActionBar t={t} />
    </>
  );
}
