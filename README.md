# 🏢 GSC IMMO BENIN

Plateforme immobilière premium n°1 du Bénin — Frontend Next.js 15.

## 🚀 Démarrer le projet

### 1. Prérequis
- **Node.js 20+** ([télécharger](https://nodejs.org))
- **npm** (fourni avec Node.js) ou pnpm/yarn

### 2. Installation

Ouvre un terminal dans le dossier `gsc-immo-benin` et lance :

```bash
npm install
```

Cela installe toutes les dépendances (Next.js 15, React 19, Tailwind, Framer Motion...).

### 3. Lancer en développement

```bash
npm run dev
```

Puis ouvre ton navigateur sur : **http://localhost:3000** 🎉

### 4. Build de production

```bash
npm run build
npm start
```

## 📁 Structure

```
gsc-immo-benin/
├── app/                    # Pages (Next.js App Router)
│   ├── page.tsx           # Accueil
│   ├── recherche/         # Recherche + filtres
│   ├── biens/[slug]/      # Fiche annonce
│   ├── acheter/           # Biens à vendre
│   ├── louer/             # Biens à louer
│   ├── terrains/          # Terrains
│   ├── carte/             # Carte interactive
│   ├── agences/           # Agences partenaires
│   ├── blog/              # Blog immobilier
│   ├── connexion/         # Login
│   ├── inscription/       # Signup
│   ├── tableau-de-bord/   # Dashboard user
│   ├── deposer-annonce/   # Wizard publication
│   ├── a-propos/          # About
│   └── contact/           # Contact
├── components/            # Composants réutilisables
│   ├── layout/           # Navbar, Footer
│   ├── home/             # Sections page d'accueil
│   ├── property/         # PropertyCard, etc.
│   └── search/           # SearchBar, filtres
├── lib/                   # Utilitaires + données démo
└── public/                # Assets statiques
```

## 🎨 Stack

- **Next.js 15** (App Router, SSR)
- **React 19**
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** (animations)
- **Lucide Icons**
- **React Hook Form + Zod**
- **React Query**

## 🎯 Fonctionnalités

✅ Page d'accueil premium avec Hero, moteur de recherche, sections dynamiques
✅ Recherche avec filtres avancés (prix, type, surface, chambres...)
✅ Fiches d'annonces détaillées avec galerie, carte, calculateur de mensualité
✅ Pages Acheter / Louer / Terrains
✅ Carte interactive (OpenStreetMap)
✅ Dashboard utilisateur avec stats
✅ Wizard de dépôt d'annonce en 5 étapes
✅ Système d'authentification (UI)
✅ Blog immobilier
✅ Pages Agences
✅ Design responsive mobile-first
✅ Animations fluides
✅ Palette Bleu / Or / Blanc premium

## 🇧🇯 Marché cible

Cotonou, Porto-Novo, Abomey-Calavi, Parakou et toutes les grandes villes du Bénin.

Prix en **FCFA**, paiements Mobile Money (MTN, Moov, Fedapay, Kkiapay).

---

© 2026 GSC IMMO BENIN — Tous droits réservés
