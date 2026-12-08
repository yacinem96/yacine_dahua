import Image from "next/image";
import { cacheLife } from "next/cache";
import type { Dictionary } from "@/i18n";
import { site } from "@/lib/site";
import { images } from "./images";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export async function SiteFooter({ t }: { t: Dictionary }) {
  const year = await getCurrentYear();

  return (
    <footer className="border-t border-line pb-24 md:pb-0">
      <div className="mx-auto flex max-w-[84rem] flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <Image src={images.logo} alt="" width={60} height={48} className="h-12 w-auto" />
          <p className="max-w-md text-[0.9375rem]">{t.footer.tagline}</p>
        </div>
        <div className="flex items-center gap-5 text-sm text-steel">
          <p>
            <span dir="ltr">
              © {year} {site.name}
            </span>
            . {t.footer.rights}
          </p>
          <a
            href={t.language.href}
            hrefLang={t.language.lang}
            lang={t.language.lang}
            className="font-semibold text-ink underline-offset-4 hover:underline"
          >
            {t.language.label}
          </a>
        </div>
      </div>
    </footer>
  );
}
