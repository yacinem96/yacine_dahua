import { PhoneIcon } from "lucide-react";
import type { VariantProps } from "class-variance-authority";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { site, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./brand-icons";

type ButtonLook = VariantProps<typeof buttonVariants>;

type Phone = (typeof site.phones)[number];

/** Numéro affiché toujours de gauche à droite, même dans la page arabe. */
export function PhoneNumber({ phone, className }: { phone: Phone; className?: string }) {
  return (
    <span dir="ltr" className={cn("tabular-nums", className)}>
      {phone.display}
    </span>
  );
}

export function CallLink({
  label,
  phone = site.phones[0],
  showNumber = true,
  variant = "default",
  size = "xl",
  className,
}: {
  label: string;
  phone?: Phone;
  showNumber?: boolean;
  className?: string;
} & ButtonLook) {
  return (
    <a href={`tel:${phone.tel}`} className={cn(buttonVariants({ variant, size }), className)}>
      <PhoneIcon aria-hidden="true" />
      <span>{label}</span>
      {showNumber && <PhoneNumber phone={phone} />}
    </a>
  );
}

/**
 * Ouvre WhatsApp dans un nouvel onglet. `newTabLabel` le dit aux lecteurs d'écran ;
 * `detail` (lu seulement par eux) distingue des liens au même libellé, comme les « Demander le prix ».
 */
export function WhatsAppLink({
  label,
  newTabLabel,
  detail,
  message,
  variant = "whatsapp",
  size = "xl",
  className,
  iconClassName,
}: {
  label: string;
  newTabLabel: string;
  detail?: string;
  message?: string;
  className?: string;
  iconClassName?: string;
} & ButtonLook) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(buttonVariants({ variant, size }), className)}
    >
      <WhatsAppIcon className={iconClassName} />
      <span>{label}</span>
      <span className="sr-only">{" " + [detail, newTabLabel].filter(Boolean).join(" ")}</span>
    </a>
  );
}
