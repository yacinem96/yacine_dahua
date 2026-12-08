// Coordonnées du magasin : une seule source pour toute la page.

export const site = {
  name: "Yacine Dahua",
  // Sur Netlify, URL (adresse principale du site, nom de domaine compris) est fournie pendant le build
  url: process.env.NEXT_PUBLIC_SITE_URL ?? process.env.URL ?? "http://localhost:3000",
  phones: [
    { display: "0771 026 917", tel: "+213771026917" },
    { display: "0550 446 065", tel: "+213550446065" },
  ],
  /** Numéro WhatsApp au format international, sans « + » */
  whatsapp: "213550446065",
  email: "yacinedahua@gmail.com",
  address: {
    street: "Rue des Frères Retal",
    city: "Boufarik",
    region: "Blida",
    country: "DZ",
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Yacine Dahua, Rue des Frères Retal, Boufarik"),
  social: {
    facebook: "https://www.facebook.com/installation.camera.surveillance",
    tiktok: "https://www.tiktok.com/@www.installation900",
  },
} as const;

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
