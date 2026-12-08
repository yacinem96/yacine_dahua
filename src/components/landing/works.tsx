"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import type { Dictionary } from "@/i18n";
import { cn } from "@/lib/utils";
import { images, sectionIds } from "./images";

type WorkId = Dictionary["works"]["items"][number]["id"];

const tiles: Record<WorkId, { src: StaticImageData; position: string; className: string }> = {
  control: { src: images.workControl, position: "50% 45%", className: "aspect-2/1 sm:col-span-2 sm:aspect-auto" },
  cabinet: { src: images.workCabinet, position: "50% 40%", className: "aspect-3/4 sm:row-span-2 sm:aspect-auto" },
  wall: { src: images.workWall, position: "50% 33%", className: "aspect-4/3 sm:aspect-auto" },
  power: { src: images.workPower, position: "50% 44%", className: "aspect-4/3 sm:aspect-auto" },
};

export function Works({ t }: { t: Dictionary }) {
  const [open, setOpen] = useState(false);
  // On garde la dernière photo choisie pour qu'elle reste visible pendant la fermeture
  const [selectedId, setSelectedId] = useState<WorkId | null>(null);
  const current = t.works.items.find((item) => item.id === selectedId);

  return (
    <section id={sectionIds.works} aria-labelledby="works-title">
      <div className="mx-auto max-w-[84rem] px-5 py-20 sm:px-8 lg:py-28">
        <div className="max-w-2xl">
          <h2 id="works-title" tabIndex={-1} className="font-title text-title">
            {t.works.title}
          </h2>
          <p className="mt-4 text-lead">{t.works.lead}</p>
        </div>

        <ul className="mt-12 grid gap-3 sm:auto-rows-[15rem] sm:grid-cols-2 lg:auto-rows-[20rem] lg:grid-cols-3">
          {t.works.items.map((item, i) => {
            const tile = tiles[item.id];
            return (
              <li key={item.id} className={cn("relative", tile.className)}>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedId(item.id);
                    setOpen(true);
                  }}
                  className="group absolute inset-0 cursor-zoom-in overflow-hidden rounded-md bg-ink text-start"
                >
                  <Image
                    src={tile.src}
                    alt=""
                    fill
                    sizes={i === 0 ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"}
                    className="object-cover"
                    style={{ objectPosition: tile.position }}
                  />
                  <span className="absolute inset-s-3 bottom-3 max-w-[calc(100%-1.5rem)] rounded-[3px] bg-ink/85 px-2.5 py-1.5 text-sm font-medium text-white transition-colors group-hover:bg-signal group-focus-visible:bg-signal">
                    <span className="sr-only">{t.works.enlarge} </span>
                    {item.caption}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          closeLabel={t.nav.close}
          className="photo-viewer max-w-[calc(100%-1.5rem)] gap-3 bg-ink p-2 text-white ring-0 sm:max-w-5xl sm:p-3 **:data-[slot=dialog-close]:bg-white **:data-[slot=dialog-close]:text-ink"
        >
          {current && (
            <>
              <Image
                src={tiles[current.id].src}
                alt=""
                sizes="(min-width: 1024px) 64rem, 100vw"
                className="mx-auto max-h-[78vh] w-auto rounded-[3px] object-contain"
              />
              <DialogTitle className="px-1 pb-1 text-base font-medium text-white">{current.caption}</DialogTitle>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
