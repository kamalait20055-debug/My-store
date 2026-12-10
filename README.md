# TP1 – Nuxt 3 (FakeStoreAPI)

## Lancer en local
```bash
npm install
npm run dev      # http://localhost:3000
```

## Déployer sur Netlify
```bash
git init
git add .
git commit -m "TP1 Nuxt 3"
git branch -M main
git remote add origin https://github.com/<ton-compte>/<ton-repo>.git
git push -u origin main
```
Puis sur netlify.com : Add new site > Import from Git > GitHub > choisir le repo > Deploy.
Commande de build : `npm run build` (Nuxt est détecté automatiquement).
