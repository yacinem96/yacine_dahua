import Image from "next/image";
import type { Dictionary } from "@/i18n";
import { images, sectionIds } from "./images";

export function Services({ t }: { t: Dictionary }) {
  const { featured } = t.services;

  return (
    <section id={sectionIds.services} aria-labelledby="services-title" className="bg-panel">
      <div className="mx-auto max-w-[84rem] px-5 py-20 sm:px-8 lg:py-28">
        <div className="max-w-2xl">
          <h2 id="services-title" tabIndex={-1} className="font-title text-title">
            {t.services.title}
          </h2>
          <p className="mt-4 text-lead">{t.services.lead}</p>
        </div>

        <div className="mt-14 grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* La prestation principale prend la place qu'elle a dans le métier */}
          <article className="lg:col-span-7">
            <div className="relative aspect-16/10 overflow-hidden rounded-md bg-ink">
              <Image
                src={images.workCabinet}
                alt={featured.imageAlt}
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover"
                style={{ objectPosition: "50% 30%" }}
              />
            </div>
            <h3 className="font-title mt-8 text-[1.75rem] leading-tight sm:text-4xl">{featured.title}</h3>
            <p className="mt-4 max-w-[38rem] text-lg">{featured.text}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {featured.points.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-2 rounded-full bg-housing px-3.5 py-1.5 text-[0.9375rem] font-medium text-ink"
                >
                  <span className="size-1.5 rounded-full bg-signal" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </article>

          <ul className="flex flex-col lg:col-span-5">
            {t.services.items.map((item) => (
              <li key={item.id} className="border-t border-line py-7 first:border-t-0 first:pt-0 lg:first:pt-1">
                <h3 className="font-title text-2xl leading-tight">{item.title}</h3>
                <p className="mt-2.5 max-w-[34rem] leading-body">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
