# Site web CAp 2027 — https://cap2027.github.io

Site statique Jekyll, compilé et hébergé automatiquement par GitHub Pages à chaque `git push` sur `main`.

## Où modifier quoi

| Pour changer… | Modifier |
|---|---|
| Dates, lieu, e-mail de contact, lien de soumission, lien d'inscription | `_config.yml` (bloc `conf:`) — toutes les pages se mettent à jour |
| Orateurs invités (nom, affiliation, photo, page web) | `_data/speakers.yml` (photos dans `assets/img/speakers/`) |
| Menu | `_data/navigation.yml` |
| Accueil / News | `index.html` |
| Appel à communications | `call-for-papers.md` |
| Programme | `program.md` |
| Inscription / Infos pratiques | `registration.md`, `practical-information.md` |
| Sponsors | `sponsors.md` (logos dans `assets/img/`) |
| Comités / Bénévoles | `committees/*.md` |
| Mise en page, couleurs | `_layouts/default.html`, `assets/css/style.css` |

Une valeur laissée à `"TBA"` ou vide dans `_config.yml` s'affiche avec une pastille violette « TBA ».
Dans les pages, `<span class="tbd">TBA</span>` produit la même pastille.

## Publier une modification

```bash
git add -A
git commit -m "Mise à jour des dates"
git push
```

Le site est en ligne 1 à 2 minutes après le push (suivi dans l'onglet *Actions* du dépôt).
On peut aussi éditer les fichiers directement sur github.com (icône crayon), puis cliquer sur *Commit changes*.

## Prévisualiser en local (optionnel)

```bash
gem install bundler jekyll
jekyll serve      # puis ouvrir http://localhost:4000
```
