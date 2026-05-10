# Atelier Tutova — Meșteșug în Lemn

Un site modern pentru atelier de tâmplărie, construit cu **Astro** și **Tailwind CSS**, optimizat pentru performanță și SEO.

## 🚀 Caracteristici

- ✨ **Design modern și minimalist** inspirat din meșteșugul tradițional
- 📱 **Complet responsive** — optimizat pentru mobile, tablet și desktop
- 🎨 **Animații subtile** — floating backgrounds, reveal on scroll, smooth transitions
- ⚡ **Performanță excelentă** — Astro build static, optimizat pentru viteza de încărcare
- 🔍 **SEO complet** — meta tags, Open Graph, JSON-LD schema markup
- ♿ **Accesibilitate** — semantic HTML, ARIA labels, keyboard navigation
- 🌐 **View Transitions API** — navigare fluidă între pagini

## 📂 Structura Proiectului

```
├── public/                  # Fișiere statice (favicon, og-image, robots.txt)
├── src/
│   ├── components/          # Componente Astro reutilizabile
│   │   ├── Footer.astro     # Footer cu informații de contact
│   │   ├── Hero.astro       # Hero section cu efect echo și imagini floating
│   │   ├── JsonLd.astro     # Schema markup pentru SEO
│   │   ├── LucrareCard.astro # Card pentru prezentarea lucrărilor
│   │   ├── Navigation.astro # Header navigation cu mobile menu
│   │   ├── PageHero.astro   # Hero pentru pagini interne
│   │   ├── PhilosophySection.astro # Secțiune filozofie cu pillars
│   │   ├── SEO.astro        # Component SEO (meta tags, OG, Twitter)
│   │   ├── ServiceCards.astro # Cards pentru servicii
│   │   └── ShowcaseGrid.astro # Grid asimetric pentru showcase
│   ├── content/
│   │   ├── config.ts        # Configurare content collections
│   │   └── jurnal/          # Articole blog (Markdown)
│   ├── data/
│   │   ├── lucrari.ts       # Date pentru proiecte/portofoliu
│   │   └── site.ts          # Configurare site (SEO, contact, nav)
│   ├── layouts/
│   │   └── Layout.astro     # Layout principal cu SEO și scroll animations
│   ├── pages/
│   │   ├── index.astro      # Homepage
│   │   ├── jurnal/          # Blog pages
│   │   │   ├── index.astro  # Lista articole
│   │   │   └── [slug].astro # Pagină individuală articol
│   │   ├── lucrari/         # Portofoliu pages
│   │   │   ├── index.astro  # Lista lucrări
│   │   │   └── [slug].astro # Pagină individuală lucrare
│   │   └── proces.astro     # Pagina procesului de lucru
│   └── styles/
│       └── global.css       # Stiluri globale, animații, utilities
├── astro.config.mjs         # Configurare Astro
├── tailwind.config.mjs      # Configurare Tailwind (colors, fonts, animations)
└── package.json
```

## 🎨 Tehnologii Utilizate

- **[Astro](https://astro.build)** — Static Site Generator modern
- **[Tailwind CSS](https://tailwindcss.com)** — Utility-first CSS framework
- **[Fontshare](https://www.fontshare.com/)** — Fonts: Clash Display, Satoshi, Gambetta
- **View Transitions API** — Smooth page transitions
- **JSON-LD Schema** — Rich snippets pentru motoare de căutare

## 🛠️ Comenzi

| Comandă                | Acțiune                                          |
| ---------------------- | ------------------------------------------------ |
| `npm install`          | Instalează dependențele                          |
| `npm run dev`          | Pornește serverul de dezvoltare la `localhost:4321` |
| `npm run build`        | Build production în directorul `./dist/`         |
| `npm run preview`      | Preview local al build-ului de producție         |

## 📄 Pagini Create

### Homepage (`/`)
- Hero section cu efect echo text și imagini floating
- Secțiune filozofie cu 3 pillars
- Showcase grid asimetric cu 4 lucrări
- Servicii (3 cards)
- CTA section

### Lucrări (`/lucrari`)
- Lista completă de proiecte în grid 3 coloane
- Card-uri cu hover effects
- Pagini individuale pentru fiecare lucrare (`/lucrari/[slug]`)
  - Breadcrumb navigation
  - Hero image
  - Detalii proiect (categorie, material, an)
  - Galerie foto
  - Meta info și tags

### Proces (`/proces`)
- Descriere detaliată a procesului de lucru
- 6 etape vizuale (consultanță, selecție, uscare, îmbinări, asamblare, finisare)
- Layout alternativ text/imagine

### Jurnal (`/jurnal`)
- Lista articole blog cu sorting by date
- Card-uri cu cover image, date, tags
- Pagini individuale pentru articole (`/jurnal/[slug]`)
  - Breadcrumb
  - Markdown content styling
  - Share buttons (Facebook, Twitter)
  - Article schema markup

## 🎯 SEO & Performanță

- **Meta tags complete** — title, description, keywords
- **Open Graph** — pentru social media sharing
- **JSON-LD Schema** — Organization, Product, BlogPosting, WebSite
- **Sitemap XML** — generat automat cu `@astrojs/sitemap`
- **robots.txt** — configurare crawlers
- **Optimizare imagini** — lazy loading, width/height, decoding async
- **Prefetching** — viewport strategy pentru navigare rapidă
- **HTML compression** — enabled în astro.config

## 🎨 Animații

- **Floating backgrounds** — 5 variante de keyframes pentru imagini
- **Reveal on scroll** — IntersectionObserver cu fade-up effect
- **Staggered delays** — reveal-delay-1 până la reveal-delay-4
- **Hover effects** — scale și grayscale pentru imagini
- **View transitions** — fade + scale între pagini

## 📝 Editare Conținut

### Adăugare Lucrare Nouă
Editează `src/data/lucrari.ts` și adaugă un nou obiect în array-ul `LUCRARI`:

```typescript
{
    slug: "nume-proiect",
    title: "Titlu Proiect",
    category: "Categorie",
    material: "Material",
    year: 2024,
    excerpt: "Descriere scurtă...",
    description: ["Paragraf 1", "Paragraf 2"],
    cover: "URL imagine cover",
    gallery: ["URL 1", "URL 2"],
    tags: ["tag1", "tag2"],
}
```

### Adăugare Articol Jurnal
Creează un fișier nou `.md` în `src/content/jurnal/`:

```markdown
---
title: "Titlu Articol"
description: "Descriere scurtă pentru SEO"
date: 2024-12-20
author: "Atelier Tutova"
cover: "URL imagine"
tags: ["tag1", "tag2"]
---

Conținut articol în Markdown...
```

## 📞 Contact & Configurare

Editează informațiile de contact și SEO în `src/data/site.ts`.

## 📜 Licență

© 2024 Atelier Tutova. Toate drepturile rezervate.
