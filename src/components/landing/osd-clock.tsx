"use client";

import { startTransition, useEffect, useState } from "react";

const format = new Intl.DateTimeFormat("fr-FR", {
  timeZone: "Africa/Algiers",
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

/**
 * Horodatage incrusté de l'écran, à l'heure d'Alger. Le serveur rend des tirets.
 * Décoratif : masqué aux lecteurs d'écran, qui n'ont pas à suivre une horloge qui change chaque seconde.
 */
export function OsdClock({ className }: { className?: string }) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => startTransition(() => setNow(Date.now()));
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);

  return (
    <time
      dir="ltr"
      aria-hidden="true"
      className={className}
      dateTime={now ? new Date(now).toISOString() : undefined}
    >
      {now ? format.format(now).replace(",", "") : "--/--/---- --:--:--"}
    </time>
  );
}
