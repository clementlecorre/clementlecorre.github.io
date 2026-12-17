# clementlecorre.github.io

Portfolio personnel, construit avec [Astro](https://astro.build) et déployé sur GitHub Pages.

## Développement

```sh
nvm use        # Node 24 (voir .nvmrc)
npm install
npm run dev    # http://localhost:4321
npm run build  # astro check + build statique dans dist/
```

## Où modifier quoi

- `src/data/resume.json` : identité, parcours, formation, compétences, projets open source
- `src/content/projects/*.md` : articles (le nom du fichier donne l'URL)
- `src/styles/global.css` : thème (clair/sombre automatique)
- `public/images/` : images servies telles quelles

Le déploiement part automatiquement à chaque push sur `master`.
