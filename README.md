<div align="center">

# Maison Vérone

### Haute Joaillerie · Paris · Depuis 1924

Site vitrine d'une maison de haute joaillerie fictive : une identité élégante, des interactions soignées et un design 100% responsive.

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![CSS Modules](https://img.shields.io/badge/CSS-Modules-346674?style=for-the-badge&logo=css3&logoColor=white)](https://github.com/css-modules/css-modules)

![Aperçu du projet](./public/images/apercu.png)

[Voir le site](https://verone-virid.vercel.app/) · [Code source](https://github.com/Dravix89/verone) · [Signaler un problème](https://github.com/Dravix89/verone/issues)

</div>

---

## Sommaire

- [À propos](#à-propos)
- [Fonctionnalités](#fonctionnalités)
- [Technologies](#technologies)
- [Pages du site](#pages-du-site)
- [Structure du projet](#structure-du-projet)
- [Design system](#design-system)
- [Installation](#installation)
- [Scripts disponibles](#scripts-disponibles)
- [Déploiement](#déploiement)
- [Responsive](#responsive)
- [Crédits](#crédits)
- [Auteur](#auteur)

---

## À propos

**Maison Vérone** est un site vitrine pour une maison de haute joaillerie parisienne imaginaire, fondée en 1924 au 18 Place Vendôme.

Le projet met l'accent sur un rendu luxueux : typographie serif raffinée, palette teal et crème, effet **sceau de cire** sur les éléments interactifs, fond **papier grainé** et une **enveloppe animée** qui révèle un certificat d'origine.

Il est entièrement développé avec **Next.js (App Router)** et **TypeScript**, avec un fichier CSS global et un **CSS Module par page et par composant**.

---

## Fonctionnalités

- **Identité visuelle premium** : logo en sceau, boutons et icônes avec effet cire en relief.
- **Enveloppe interactive** : au clic, le rabat se retourne, le certificat d'origine sort et le sceau s'estompe.
- **Fond papier** : texture de grain générée en SVG, appliquée au corps de page et à la navbar.
- **Navbar sticky** : lien actif souligné, bouton Contact en sceau, menu mobile en carte déroulante sous le header.
- **Footer complet** : lettre d'information, liens, réseaux sociaux, adresse et horaires.
- **Bouton retour en haut** : apparaît après défilement, au style sceau.
- **Pages légales regroupées** : conditions générales et confidentialité d'un côté, cookies et mentions légales de l'autre, avec sommaire collant.
- **Collage d'images en formes** : cercle, arche et quarts de cercle pour le hero et les collections.
- **Formulaire de contact** et **newsletter** (interface côté client).
- **100% responsive** : mobile, tablette et desktop, sans contenu ni image coupés.
- **Accessibilité** : navigation clavier, `aria-label`, focus visible, respect de `prefers-reduced-motion`.

---

## Technologies

| Catégorie | Outil                                                 |
| --------- | ----------------------------------------------------- |
| Framework | Next.js 16 (App Router, Turbopack)                    |
| Langage   | TypeScript                                            |
| UI        | React 19                                              |
| Styles    | CSS global + CSS Modules                              |
| Polices   | `next/font` : Cormorant Garamond et Plus Jakarta Sans |
| Images    | `next/image` + Unsplash                               |
| Icônes    | SVG inline                                            |

---

## Pages du site

| Route                         | Description                                                             |
| ----------------------------- | ----------------------------------------------------------------------- |
| `/`                           | Accueil : hero, collections, histoire, enveloppe scellée, chiffres clés |
| `/histoire`                   | Notre histoire : frise de 1924 à aujourd'hui                            |
| `/savoir-faire`               | Les quatre étapes de l'atelier parisien                                 |
| `/valeurs`                    | Or éthique, platine 950 et fabrication à Paris                          |
| `/contact`                    | Coordonnées, horaires et formulaire de demande                          |
| `/conditions-confidentialite` | Conditions générales et politique de confidentialité                    |
| `/cookies-mentions`           | Gestion des cookies, mentions légales et poinçons                       |

---

## Structure du projet

```text
verone/
├── app/
│   ├── layout.tsx                    # Layout racine : polices, navbar, footer
│   ├── globals.css                   # Variables, reset, boutons, fond papier
│   ├── page.tsx                      # Accueil
│   ├── page.module.css
│   ├── histoire/
│   │   ├── page.tsx
│   │   └── page.module.css
│   ├── savoir-faire/
│   │   ├── page.tsx
│   │   └── page.module.css
│   ├── valeurs/
│   │   ├── page.tsx
│   │   └── page.module.css
│   ├── contact/
│   │   ├── page.tsx
│   │   └── page.module.css
│   ├── conditions-confidentialite/
│   │   └── page.tsx
│   └── cookies-mentions/
│       └── page.tsx
├── components/
│   ├── Navbar.tsx / .module.css      # Navigation et menu mobile
│   ├── Footer.tsx / .module.css      # Newsletter, liens, retour en haut
│   ├── Brand.tsx / .module.css       # Logo : sceau + nom
│   ├── Seal.tsx / .module.css        # Sceau en relief
│   ├── Photo.tsx / .module.css       # Image avec cadre et formes
│   ├── PageHeader.tsx / .module.css  # En-tête des pages intérieures
│   ├── EnvelopeSection.tsx / .module.css  # Enveloppe animée
│   ├── ContactForm.tsx / .module.css
│   └── LegalLayout.tsx / .module.css # Gabarit des pages légales
├── lib/
│   └── images.ts                     # Liste centralisée des images Unsplash
├── public/
│   └── images/
│       └── apercu.png                # Aperçu du projet
├── next.config.ts                    # Domaines d'images autorisés
├── tsconfig.json
└── package.json
```

---

## Design system

### Palette

| Nom        | Valeur    | Usage                                 |
| ---------- | --------- | ------------------------------------- |
| `--deep`   | `#203f4b` | Fonds sombres, titres                 |
| `--teal`   | `#346674` | Accents, sections, textes secondaires |
| `--teal-l` | `#4f8493` | Focus, détails                        |
| `--mist`   | `#a9c1c4` | Textes sur fond sombre                |
| `--cream`  | `#f1efe8` | Fond principal                        |
| `--sand`   | `#e6e1d4` | Boutons secondaires, blocs            |
| `--ink`    | `#1b3844` | Texte principal                       |

### Typographie

- **Titres** : Cormorant Garamond (serif, avec italiques)
- **Texte** : Plus Jakarta Sans

### Effet sceau

Les variables `--seal` et `--seal-shadow` définies dans `globals.css` créent le relief du sceau (dégradé radial, lumière interne et ombre portée). Elles sont réutilisées par le logo, les boutons, le burger et le bouton retour en haut.

---

## Installation

**Prérequis** : Node.js 20 ou plus récent, et npm.

```bash
# 1. Cloner le dépôt
git clone https://github.com/Dravix89/verone.git

# 2. Aller dans le dossier
cd verone

# 3. Installer les dépendances
npm install

# 4. Lancer le serveur de développement
npm run dev
```

Le site est ensuite disponible sur [http://localhost:3000](http://localhost:3000).

---

## Scripts disponibles

| Commande        | Action                               |
| --------------- | ------------------------------------ |
| `npm run dev`   | Lance le serveur de développement    |
| `npm run build` | Compile le projet pour la production |
| `npm run start` | Lance le projet compilé              |

---

## Responsive

Le site est conçu pour trois familles d'écrans :

| Écran    | Largeur           | Adaptation                                                |
| -------- | ----------------- | --------------------------------------------------------- |
| Mobile   | jusqu'à 700 px    | Menu déroulant, colonnes empilées, boutons pleine largeur |
| Tablette | jusqu'à 960 px    | Grilles à 2 colonnes, hero empilé                         |
| Desktop  | au-delà de 960 px | Mise en page complète, collage du hero en 2 x 2           |

Les images utilisent `object-fit: cover` et des ratios fixes pour ne jamais être coupées de façon disgracieuse.

---

## Crédits

- Photographies : [Unsplash](https://unsplash.com/)
- Polices : [Google Fonts](https://fonts.google.com/)
- Marque, textes et adresse : fictifs, créés pour ce projet

---

## Auteur

**David Roussety**

[![GitHub](https://img.shields.io/badge/GitHub-Dravix89-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Dravix89)

---

<div align="center">

© 2026 Maison Vérone · Projet réalisé par David Roussety

</div>
