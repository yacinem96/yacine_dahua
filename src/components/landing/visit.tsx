import Image from "next/image";
import { MailIcon, MapPinIcon } from "lucide-react";
import type { Dictionary } from "@/i18n";
import { site } from "@/lib/site";
import { FacebookIcon, TikTokIcon } from "./brand-icons";
import { PhoneNumber, WhatsAppLink } from "./contact-links";
import { images, sectionIds } from "./images";

export function Visit({ t }: { t: Dictionary }) {
  const { contact } = t;

  return (
    <section id={sectionIds.contact} aria-labelledby="contact-title" className="bg-panel">
      <div className="mx-auto grid max-w-[84rem] gap-12 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:py-28">
        <div className="relative aspect-4/5 overflow-hidden rounded-md bg-housing lg:col-span-5 lg:aspect-auto lg:min-h-[34rem]">
          <Image
            src={images.store}
            alt={contact.storeAlt}
            fill
            sizes="(min-width: 1024px) 38vw, 100vw"
            className="object-cover"
            style={{ objectPosition: "50% 20%" }}
          />
        </div>

        <div className="flex flex-col lg:col-span-7 lg:justify-center">
          <h2 id="contact-title" tabIndex={-1} className="font-title text-title">
            {contact.title}
          </h2>
          <p className="mt-4 max-w-xl text-lead">{contact.lead}</p>

          <dl className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2">
            <div>
              <dt className="text-sm text-steel">{contact.phone}</dt>
              <dd className="mt-2 flex flex-col gap-1">
                {site.phones.map((phone) => (
                  <a
                    key={phone.tel}
                    href={`tel:${phone.tel}`}
                    className="font-title w-fit text-[1.75rem] leading-tight text-ink underline-offset-4 hover:underline"
                  >
                    <PhoneNumber phone={phone} />
                  </a>
                ))}
              </dd>
            </div>

            <div>
              <dt className="text-sm text-steel">{contact.address}</dt>
              <dd className="mt-2">
                <p dir="ltr" className="w-fit text-lg font-semibold text-ink">
                  {site.address.street}
                  <br />
                  {site.address.city}, {site.address.region}
                </p>
                <a
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 font-semibold text-ink underline decoration-signal decoration-2 underline-offset-4"
                >
                  <MapPinIcon className="size-4 text-signal" aria-hidden="true" />
                  {contact.directions}
                </a>
              </dd>
            </div>

            <div>
              <dt className="text-sm text-steel">{contact.email}</dt>
              <dd className="mt-2">
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-2 text-lg font-semibold break-all text-ink underline-offset-4 hover:underline"
                >
                  <MailIcon className="size-4 shrink-0 text-steel" aria-hidden="true" />
                  <span dir="ltr">{site.email}</span>
                </a>
              </dd>
            </div>

            <div>
              <dt className="text-sm text-steel">{contact.follow}</dt>
              <dd className="mt-2 flex flex-wrap gap-2">
                <a
                  href={site.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-housing px-3.5 py-2 font-semibold text-ink hover:bg-secondary"
                >
                  <FacebookIcon className="size-4.5 text-[#0866ff]" />
                  Facebook
                </a>
                <a
                  href={site.social.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-housing px-3.5 py-2 font-semibold text-ink hover:bg-secondary"
                >
                  <TikTokIcon className="size-4" />
                  TikTok
                </a>
              </dd>
            </div>
          </dl>

          <div className="mt-12">
            <WhatsAppLink
              label={t.cta.whatsapp}
              message={t.cta.whatsappMessage}
              newTabLabel={t.cta.newTab}
              className="w-full sm:w-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
