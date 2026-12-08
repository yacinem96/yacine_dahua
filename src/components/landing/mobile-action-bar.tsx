"use client";

import { useEffect, useState } from "react";
import type { Dictionary } from "@/i18n";
import { cn } from "@/lib/utils";
import { CallLink, WhatsAppLink } from "./contact-links";

/**
 * Sur téléphone, appeler ou écrire reste à portée de pouce.
 * La barre n'apparaît qu'une fois les boutons du haut de page sortis de l'écran,
 * pour ne pas afficher deux fois les mêmes actions.
 */
export function MobileActionBar({ t }: { t: Dictionary }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const target = document.getElementById("hero-actions");
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => {
      // Visible seulement quand les boutons sont passés au-dessus de l'écran
      setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      inert={!visible}
      className={cn(
        "fixed inset-x-0 bottom-0 z-30 border-t border-line bg-panel/95 px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md transition-transform duration-300 ease-out md:hidden",
        visible ? "translate-y-0" : "translate-y-full"
      )}
    >
      <div className="grid grid-cols-2 gap-2.5">
        <CallLink label={t.cta.call} showNumber={false} size="xl" className="h-12 w-full" />
        <WhatsAppLink
          label={t.cta.whatsappShort}
          message={t.cta.whatsappMessage}
          newTabLabel={t.cta.newTab}
          size="xl"
          className="h-12 w-full"
        />
      </div>
    </div>
  );
}
