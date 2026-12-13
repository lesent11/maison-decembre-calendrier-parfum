# Maison Décembre — calendrier de l'Avent parfum (brouillon)

Premier brouillon du site du projet de Geneviève St-Martin : un calendrier de
l'Avent de **24 parfums de grandes maisons, flacons d'au moins 50 ml**, valeur
de plus de 3 500 $, vendu **1 999,95 $** en précommande pour **décembre 2027**.
Deux éditions (Femme / Homme), financement maison sur 6 mois, commande payée à
100 % avant le **15 novembre 2027**, livraison à temps pour le 1er décembre.
Les parfums restent secrets : aucune marque n'est nommée sur le site.

> « Maison Décembre » est un nom provisoire, facile à changer partout
> (chercher-remplacer dans `tools/build.py` puis régénérer).

## Structure

Site statique multipage, trilingue (français, anglais, espagnol) — pas de
one-page. Chaque langue a 7 pages : accueil, édition Femme, édition Homme,
concept, précommande/financement, FAQ, contact.

```
fr/  en/  es/        pages générées (slugs localisés)
assets/              style.css, app.js, favicon.svg
tools/build.py       générateur : tout le contenu vit ici
sitemap.xml          avec alternates hreflang
robots.txt
```

## Régénérer

```sh
python3 tools/build.py
```

Modifiez les textes dans `tools/build.py`, régénérez, puis poussez. Ne modifiez
pas les HTML générés à la main.

## SEO

- Titres et méta-descriptions uniques par page et par langue
- `canonical` + `hreflang` (fr-CA / en-CA / es / x-default) sur chaque page
- Open Graph + Twitter cards, `sitemap.xml`, `robots.txt`
- Données structurées schema.org : WebSite, Product (prix CAD, PreOrder), FAQPage
- URLs propres (`/fr/calendrier-femme/`), slugs localisés

⚠️ Les URLs canoniques pointent vers
`https://lesent11.github.io/maison-decembre-calendrier-parfum/` — à mettre à
jour dans `tools/build.py` (`BASE`) quand le vrai domaine sera choisi.

## À brancher avant le lancement

- **Stripe** : paiements carte + versements du financement maison. Les
  formulaires actuels ne font qu'afficher un remerciement local — ils
  n'envoient et ne stockent **aucune** donnée.
- Vrai nom de marque + domaine, courriel de contact, comptes TikTok/Instagram.
- Photos/vidéos réelles du calendrier et des flacons (le brouillon utilise des
  visuels CSS, aucun visuel de marque).
- Pages légales : conditions de précommande, remboursement, livraison, taxes.
- Vérifier les règles applicables à la revente de parfums de marque et aux
  allégations de valeur avant de prendre des paiements.

## Déploiement

Le workflow `.github/workflows/pages.yml` publie le site sur GitHub Pages à
chaque push sur `main`.
