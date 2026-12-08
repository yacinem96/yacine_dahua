"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { MenuIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { localePath, type Dictionary, type Locale } from "@/i18n";
import { site } from "@/lib/site";
import { CallLink, PhoneNumber, WhatsAppLink } from "./contact-links";
import { images, sectionIds } from "./images";

export function SiteHeader({ t, locale }: { t: Dictionary; locale: Locale }) {
  const [open, setOpen] = useState(false);
  // Section choisie dans le menu mobile : à la fermeture, le focus va sur son titre
  // (et pas sur le bouton du menu, en haut de page), pour continuer au clavier depuis là.
  const navTarget = useRef<string | null>(null);

  const focusAfterClose = () => {
    const id = navTarget.current;
    navTarget.current = null;
    return (id && document.getElementById(id)?.querySelector<HTMLElement>("h2")) || true;
  };

  const links = [
    { href: `#${sectionIds.services}`, label: t.nav.services },
    { href: `#${sectionIds.products}`, label: t.nav.products },
    { href: `#${sectionIds.works}`, label: t.nav.works },
    { href: `#${sectionIds.contact}`, label: t.nav.contact },
  ];

  const languageLink = (
    <a
      href={t.language.href}
      hrefLang={t.language.lang}
      lang={t.language.lang}
      className="shrink-0 rounded-full px-2 py-1.5 text-[0.9375rem] font-semibold text-ink underline-offset-4 hover:underline sm:px-3"
    >
      {t.language.label}
    </a>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-housing/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[84rem] items-center gap-3 px-5 sm:gap-4 sm:px-8 lg:h-18">
        {/* min-w-0 + truncate : sur un écran très étroit, le nom se coupe au lieu de faire déborder la barre */}
        <a href={localePath[locale]} aria-label={t.nav.home} className="flex min-w-0 items-center gap-2 sm:gap-2.5">
          <Image
            src={images.logo}
            alt=""
            width={50}
            height={40}
            loading="eager"
            className="h-9 w-auto shrink-0 sm:h-10"
          />
          <span
            dir="ltr"
            className="font-title truncate text-[1.0625rem] leading-tight text-ink max-[22.5rem]:hidden sm:text-[1.1875rem]"
          >
            {site.name}
          </span>
        </a>

        <nav aria-label={t.nav.label} className="ms-auto hidden lg:block">
          <ul className="flex items-center gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-full px-3 py-1.5 text-[0.9375rem] font-medium text-graphite transition-colors hover:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ms-auto flex shrink-0 items-center gap-1 sm:gap-2 lg:ms-2">
          {languageLink}
          <CallLink label={t.cta.call} showNumber={false} size="pill" className="hidden md:inline-flex" />

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={<Button variant="ghost" size="icon-lg" className="lg:hidden" aria-label={t.nav.menu} />}
            >
              <MenuIcon className="size-6" />
            </SheetTrigger>
            <SheetContent
              side={locale === "ar" ? "left" : "right"}
              closeLabel={t.nav.close}
              finalFocus={focusAfterClose}
              className="gap-0 bg-panel p-0 data-[side=left]:w-[86%] data-[side=right]:w-[86%] sm:max-w-sm"
            >
              <SheetTitle className="sr-only">{t.nav.menuTitle}</SheetTitle>
              <nav aria-label={t.nav.label} className="px-6 pt-16">
                <ul className="flex flex-col">
                  {links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={() => {
                          navTarget.current = link.href.slice(1);
                          setOpen(false);
                        }}
                        className="font-title block border-b border-line py-4 text-2xl text-ink"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="mt-auto flex flex-col gap-3 p-6">
                <CallLink label={t.cta.call} size="xl" />
                <WhatsAppLink
                  label={t.cta.whatsapp}
                  message={t.cta.whatsappMessage}
                  newTabLabel={t.cta.newTab}
                  size="xl"
                />
                <p className="pt-1 text-center text-[0.9375rem] text-steel">
                  {t.cta.alt}{" "}
                  <a href={`tel:${site.phones[1].tel}`} className="font-semibold text-ink underline-offset-4 hover:underline">
                    <PhoneNumber phone={site.phones[1]} />
                  </a>
                </p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
