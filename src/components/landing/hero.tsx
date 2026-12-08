import type { Dictionary } from "@/i18n";
import { site } from "@/lib/site";
import { CallLink, PhoneNumber, WhatsAppLink } from "./contact-links";
import { MonitorWall } from "./monitor-wall";
import { Seal } from "./seal";

export function Hero({ t }: { t: Dictionary }) {
  return (
    <section aria-labelledby="hero-title" className="overflow-hidden">
      <div className="mx-auto grid max-w-[84rem] gap-12 px-5 pt-10 pb-16 sm:px-8 sm:pt-14 lg:grid-cols-12 lg:items-center lg:gap-14 lg:pt-12 lg:pb-24">
        <div className="lg:col-span-5">
          <Seal label={t.hero.seal} />

          <h1 id="hero-title" className="font-display mt-6 text-display">
            {t.hero.title}
          </h1>

          <p className="mt-6 max-w-[34rem] text-lead text-graphite">{t.hero.lead}</p>

          <div id="hero-actions" className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <CallLink label={t.cta.call} className="w-full sm:w-auto" />
            <WhatsAppLink
              label={t.cta.whatsapp}
              message={t.cta.whatsappMessage}
              newTabLabel={t.cta.newTab}
              className="w-full sm:w-auto"
            />
          </div>
          <p className="mt-4 text-[0.9375rem] text-steel">
            {t.cta.alt}{" "}
            <a href={`tel:${site.phones[1].tel}`} className="font-semibold text-ink underline-offset-4 hover:underline">
              <PhoneNumber phone={site.phones[1]} />
            </a>
          </p>

        </div>

        <div className="lg:col-span-7">
          <MonitorWall labels={t.hero.channels} caption={t.hero.monitorLabel} />
        </div>
      </div>
    </section>
  );
}
