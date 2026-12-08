import Image, { type StaticImageData } from "next/image";
import type { CSSProperties } from "react";
import { site } from "@/lib/site";
import { images } from "./images";
import { OsdClock } from "./osd-clock";

type Channel = { image: StaticImageData; position: string };

// Ordre des chaînes : magasin, écran de contrôle, coffret mural, caméra en boîte
const feeds: Channel[] = [
  { image: images.store, position: "50% 14%" },
  { image: images.workControl, position: "50% 40%" },
  { image: images.workWall, position: "50% 33%" },
  { image: images.productBullet, position: "50% 62%" },
];

/**
 * Le hero : un écran d'enregistreur en mosaïque 2x2, comme ceux que le client
 * installe. Les chaînes s'allument l'une après l'autre au chargement.
 */
export function MonitorWall({ labels, caption }: { labels: string[]; caption: string }) {
  return (
    <figure className="relative">
      <div className="rounded-[14px] bg-ink p-2 pb-0 shadow-[0_40px_70px_-40px_rgba(0,0,0,0.55)] sm:p-3 sm:pb-0">
        <div dir="ltr" className="grid grid-cols-2 gap-0.75 overflow-hidden rounded-[3px] bg-[#1a1c1f]">
          {feeds.map((feed, i) => (
            <div key={i} className="relative aspect-16/10 overflow-hidden bg-black">
              <div className="channel-feed absolute inset-0" style={{ "--channel": i } as CSSProperties}>
                <Image
                  src={feed.image}
                  alt=""
                  fill
                  loading="eager"
                  fetchPriority={i < 2 ? "high" : "auto"}
                  sizes="(min-width: 1024px) 26vw, 50vw"
                  className="object-cover"
                  style={{ objectPosition: feed.position }}
                />
              </div>

              {/* Incrustations décoratives : la légende du figure suffit aux lecteurs d'écran */}
              <span
                aria-hidden="true"
                className="osd absolute inset-s-2 bottom-1.5 text-[10px] font-semibold sm:inset-s-2.5 sm:bottom-2 sm:text-xs"
              >
                {/* bdi : isole le libellé arabe pour que « 5MP » reste collé au bon mot */}
                CH{i + 1} <bdi className="font-medium">{labels[i]}</bdi>
              </span>

              {i === 0 && (
                <span
                  aria-hidden="true"
                  className="osd absolute inset-s-2 top-1.5 flex items-center gap-1.5 text-[10px] font-bold sm:inset-s-2.5 sm:top-2 sm:text-xs"
                >
                  <span className="rec-dot size-2 rounded-full bg-signal shadow-[0_0_0_1px_#000]" />
                  REC
                </span>
              )}
              {i === 1 && (
                <OsdClock className="osd absolute inset-e-2 top-1.5 text-[10px] font-semibold sm:inset-e-2.5 sm:top-2 sm:text-xs" />
              )}
            </div>
          ))}
        </div>

        {/* Bas de l'écran : marque et voyant d'alimentation */}
        <div dir="ltr" aria-hidden="true" className="relative flex h-7 items-center justify-center sm:h-9">
          <span className="text-[10px] font-semibold tracking-wide text-[#8a9099] sm:text-[11px]">{site.name}</span>
          <span className="absolute inset-e-4 size-1.5 rounded-full bg-signal" />
        </div>
      </div>
      <figcaption className="sr-only">{caption}</figcaption>
    </figure>
  );
}
