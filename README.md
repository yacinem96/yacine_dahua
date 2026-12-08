# Yacine Dahua — landing page

Site vitrine du magasin Yacine Dahua (Boufarik) : vente, installation et réparation de caméras de surveillance et d'alarmes.
Next.js 16, Tailwind CSS 4, shadcn/ui. Deux langues : français sur `/`, arabe (droite à gauche) sur `/ar`.

## Lancer le projet

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build de production (pages statiques)
```

L'adresse du site est écrite dans les pages au moment du build (liens canoniques, image de partage, `sitemap.xml`, `robots.txt`). Sur Netlify, elle est prise automatiquement. Ailleurs, la définir **avant** `npm run build`, par exemple dans un fichier `.env.production` à la racine ; sans elle, le build affiche un avertissement et ces liens pointent vers `localhost` :

```bash
NEXT_PUBLIC_SITE_URL=https://www.exemple.dz
```

## Mise en ligne (Netlify)

Le site est déployé par Netlify à partir de la branche `main` du dépôt GitHub : chaque push sur `main` le reconstruit et le met en ligne. Les réglages de build sont dans `netlify.toml`.

- **Adresse** : Netlify fournit l'adresse principale du site pendant le build (variable `URL`), nom de domaine personnalisé compris. Après avoir ajouté ou changé le domaine, relancer un déploiement pour que les liens canoniques et le sitemap le prennent.
- **Forcer une autre adresse** : définir `NEXT_PUBLIC_SITE_URL` dans Netlify (Project configuration > Environment variables), puis relancer un déploiement.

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

## Référencement Google

- Titre et description de la page : `meta` dans `src/i18n/fr.ts` et `src/i18n/ar.ts`.
- Fiche du magasin lue par Google (schema.org) : `src/lib/structured-data.ts`. La tester avec le [Rich Results Test](https://search.google.com/test/rich-results).
- **Google Search Console** : ajouter une propriété « Préfixe d'URL » avec l'adresse du site, choisir la validation « Balise HTML » et copier uniquement le code du `content="…"`. Le mettre dans la variable Netlify `GOOGLE_SITE_VERIFICATION`, relancer un déploiement, cliquer sur « Valider ». Soumettre ensuite `sitemap.xml` dans Search Console.

## À compléter avec le client

- Lien Google Maps précis du magasin (pour l'instant : recherche par adresse). À reporter aussi dans `src/lib/structured-data.ts` (`hasMap`), avec les coordonnées GPS (`geo`).
- Horaires d'ouverture, si le client souhaite les afficher (et `openingHoursSpecification` dans `src/lib/structured-data.ts`).
- Communes et wilayas où le client se déplace pour installer (`areaServed`, et à citer dans les textes).
- Une photo plus grande de l'armoire réseau (`images/t1.jpg` ne fait que 720 px de large) : elle illustre les prestations et paraît un peu floue sur grand écran.
