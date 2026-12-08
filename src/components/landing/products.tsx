import Image, { type StaticImageData } from "next/image";
import type { Dictionary } from "@/i18n";
import { WhatsAppLink } from "./contact-links";
import { images, sectionIds } from "./images";

type ProductId = Dictionary["products"]["items"][number]["id"];

// Une entrée par produit du dictionnaire : un id oublié ou mal écrit ne compile pas
const productImages: Record<ProductId, { src: StaticImageData; position: string }> = {
  kit: { src: images.productKit, position: "55% 60%" },
  bullet: { src: images.productBullet, position: "50% 64%" },
  dome: { src: images.productDome, position: "50% 70%" },
  intercom: { src: images.productIntercom, position: "45% 60%" },
};

export function Products({ t }: { t: Dictionary }) {
  const [featured, ...others] = t.products.items;
  const ask = (name: string) => t.products.askPriceMessage + name;

  return (
    <section id={sectionIds.products} aria-labelledby="products-title" className="bg-panel">
      <div className="mx-auto max-w-[84rem] px-5 py-20 sm:px-8 lg:py-28">
        <div className="max-w-2xl">
          <h2 id="products-title" tabIndex={-1} className="font-title text-title">
            {t.products.title}
          </h2>
          <p className="mt-4 text-lead">{t.products.lead}</p>
        </div>

        {/* Le kit complet : le produit que la plupart des clients viennent chercher */}
        <article className="mt-14 grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="relative aspect-3/2 overflow-hidden rounded-md bg-housing lg:col-span-7">
            <Image
              src={productImages[featured.id].src}
              alt={featured.imageAlt}
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover"
              style={{ objectPosition: productImages[featured.id].position }}
            />
          </div>
          <div className="lg:col-span-5">
            <h3 className="font-title text-[1.75rem] leading-tight sm:text-4xl">{featured.name}</h3>
            {featured.text && <p className="mt-4 text-lg">{featured.text}</p>}
            <ul className="mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {featured.specs.map((spec) => (
                <li key={spec} className="flex items-baseline gap-2.5 text-ink">
                  <span className="size-1.5 shrink-0 translate-y-[-0.15em] rounded-full bg-signal" aria-hidden="true" />
                  {spec}
                </li>
              ))}
            </ul>
            <WhatsAppLink
              label={t.products.askPrice}
              detail={featured.name}
              newTabLabel={t.cta.newTab}
              message={ask(featured.name)}
              variant="ink"
              size="xl"
              className="mt-8 w-full sm:w-auto"
              iconClassName="text-whatsapp"
            />
          </div>
        </article>

        <ul className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((item) => {
            const image = productImages[item.id];
            return (
              <li key={item.id} className="flex flex-col">
                <div className="relative aspect-4/3 overflow-hidden rounded-md bg-housing">
                  <Image
                    src={image.src}
                    alt={item.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 100vw"
                    className="object-cover"
                    style={{ objectPosition: image.position }}
                  />
                </div>
                <h3 className="mt-5 text-xl font-bold leading-snug">{item.name}</h3>
                <ul className="mt-3 flex flex-col gap-1.5 text-[0.9375rem]">
                  {item.specs.map((spec) => (
                    <li key={spec}>{spec}</li>
                  ))}
                </ul>
                <div className="mt-auto pt-6">
                  <WhatsAppLink
                    label={t.products.askPrice}
                    detail={item.name}
                    newTabLabel={t.cta.newTab}
                    message={ask(item.name)}
                    variant="outline"
                    size="pill"
                    className="border-ink bg-transparent"
                    iconClassName="text-[#1a9e4b]"
                  />
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
