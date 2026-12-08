# Yacine Dahua — landing page

Site vitrine du magasin Yacine Dahua (Boufarik) : vente, installation et réparation de caméras de surveillance et d'alarmes.
Next.js 16, Tailwind CSS 4, shadcn/ui. Deux langues : français sur `/`, arabe (droite à gauche) sur `/ar`.

## Lancer le projet

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build de production (pages statiques)
```

Pour la mise en ligne, définir l'adresse du site **avant** `npm run build` : elle est écrite dans les pages au moment du build (liens canoniques, image de partage, `sitemap.xml`, `robots.txt`). Sans elle, le build affiche un avertissement et ces liens pointent vers `localhost`. Le plus simple est un fichier `.env.production` à la racine :

```bash
NEXT_PUBLIC_SITE_URL=https://www.exemple.dz
```

## Où modifier quoi

| Quoi | Fichier |
| --- | --- |
| Téléphones, WhatsApp, email, adresse, liens Facebook / TikTok | `src/lib/site.ts` |
| Textes en français | `src/i18n/fr.ts` |
| Textes en arabe (mêmes clés) | `src/i18n/ar.ts` |
| Couleurs et typographie | `src/app/globals.css` |
| Sections de la page | `src/components/landing/` |

## Photos

Les originaux sont dans `images/`. Après en avoir ajouté ou remplacé un, régénérer les versions optimisées :

```bash
node scripts/optimize-images.mjs
```

Le script écrit dans `src/assets/` et produit aussi l'icône du site et l'image de partage (WhatsApp, Facebook) à partir de `images/prestation.png`.

## À compléter avec le client

- Liens exacts des pages Facebook et TikTok (pour l'instant : une recherche « yacine dahua »).
- Lien Google Maps précis du magasin (pour l'instant : recherche par adresse).
- Horaires d'ouverture, si le client souhaite les afficher.
- Une photo plus grande de l'armoire réseau (`images/t1.jpg` ne fait que 720 px de large) : elle illustre les prestations et paraît un peu floue sur grand écran.
