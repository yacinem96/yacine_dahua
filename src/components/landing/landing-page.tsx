import { dictionaries, type Locale } from "@/i18n";
import { buildJsonLd } from "@/lib/structured-data";
import { Hero } from "./hero";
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
  const jsonLd = buildJsonLd(locale);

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
