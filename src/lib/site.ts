// Coordonnées du magasin : une seule source pour toute la page.
// Les liens Facebook / TikTok pointent vers une recherche tant que
// les adresses exactes des pages ne sont pas connues.

export const site = {
  name: "Yacine Dahua",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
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
    facebook: "https://www.facebook.com/search/top?q=yacine%20dahua",
    tiktok: "https://www.tiktok.com/search?q=yacine%20dahua",
  },
} as const;

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
