# 📝 Ghid de Editare — Atelier Tutova

Acest document explică cum să editezi conținutul site-ului fără cunoștințe tehnice avansate.

## 🏠 Informații Generale Site

**Fișier:** `src/data/site.ts`

Aici configurezi:
- Titlul și descrierea site-ului
- Informații de contact (email, telefon, adresă)
- Link-uri social media
- Cuvinte cheie SEO

```typescript
export const SITE = {
    name: "Atelier Tutova",
    email: "salut@ateliertutova.ro",
    phone: "+40 700 000 000",
    // ... etc
}
```

## 📦 Adăugare Lucrare Nouă

**Fișier:** `src/data/lucrari.ts`

### Pasul 1: Pregătește imaginile
Urcă imaginile pe un serviciu de hosting (ex: Unsplash, Cloudinary) și obține URL-urile.

### Pasul 2: Adaugă în array
Deschide fișierul și adaugă un obiect nou în array-ul `LUCRARI`:

```typescript
{
    slug: "masa-stejar-moderna",           // URL-ul proiectului (fără spații!)
    title: "Masă Stejar Modernă",         // Titlul vizibil
    category: "Mobilă la comandă",        // Categorie
    material: "Stejar masiv",             // Material folosit
    year: 2024,                           // An finalizare
    excerpt: "Descriere scurtă...",       // Descriere scurtă (150-200 caractere)
    description: [                        // Descriere detaliată (array de paragrafe)
        "Primul paragraf despre proiect...",
        "Al doilea paragraf cu detalii tehnice...",
        "Al treilea paragraf despre finisaj..."
    ],
    cover: "https://images.unsplash.com/photo-123",  // Imagine principală
    gallery: [                            // Galerie imagini (opțional)
        "https://images.unsplash.com/photo-456",
        "https://images.unsplash.com/photo-789"
    ],
    tags: ["stejar", "masă", "modern"]    // Tag-uri pentru filtrare
}
```

### Pasul 3: Salvează și testează
După ce salvezi fișierul, proiectul va apărea automat pe pagina `/lucrari` și va avea propriul URL: `/lucrari/masa-stejar-moderna`

## ✍️ Adăugare Articol în Jurnal (Blog)

**Director:** `src/content/jurnal/`

### Pasul 1: Creează fișier nou
Creează un fișier nou cu extensia `.md` (Markdown) în directorul `src/content/jurnal/`.
Numele fișierului va deveni URL-ul (ex: `finisaje-lemn.md` → `/jurnal/finisaje-lemn`)

### Pasul 2: Adaugă frontmatter
La începutul fișierului, adaugă informații între `---`:

```markdown
---
title: "Finisaje Naturale pentru Lemn"
description: "Ghid complet despre uleiurile și cerurile naturale folosite în tâmplărie."
date: 2024-12-20
author: "Atelier Tutova"
cover: "https://images.unsplash.com/photo-123"
coverAlt: "Finisaj natural pe lemn de nuc"
tags: ["finisaj", "uleiuri", "ceară"]
readingTime: "7 min"
draft: false
---
```

### Pasul 3: Scrie conținutul
După frontmatter, scrie conținutul în format Markdown:

```markdown
## Titlu Secțiune

Acesta este un paragraf normal. Poți folosi **bold** și *italic*.

### Subtitlu

- Lista cu puncte
- Al doilea element
- Al treilea element

> Acesta este un blockquote — perfect pentru citate importante.

Poți adăuga și [link-uri](https://example.com).
```

### Pasul 4: Salvează
Salvează fișierul și articolul va apărea automat pe `/jurnal`.

## 🎨 Personalizare Culori

**Fișier:** `tailwind.config.mjs`

Aici poți schimba culorile site-ului:

```javascript
colors: {
    bg: "#f2f2f2",        // Culoare fundal
    dark: "#111111",      // Culoare text închis
    gray: {
        400: "#b6b5b5",
        500: "#838282",
        800: "#1e1e1e",
    },
    echo: {               // Culorile efectului echo din hero
        1: "#c9a876",
        2: "#d4b896",
        3: "#dcc4a8",
        4: "#e3d0b8",
    },
}
```

## 📋 Editare Secțiuni Homepage

### Hero Section
**Fișier:** `src/components/Hero.astro`

Schimbă textul principal editând:
```javascript
const heading = "ATELIER\nTAMPLARIE";
```

### Secțiune Filozofie
**Fișier:** `src/pages/index.astro`

Caută componenta `<PhilosophySection>` și editează `pillars`:
```typescript
pillars={[
    {
        title: "Tradiție",
        body: "Text despre tradiție..."
    },
    // ... etc
]}
```

### Servicii
**Fișier:** `src/components/ServiceCards.astro`

Editează array-ul `services` de la început.

## 🔧 Comenzi Utile

```bash
# Instalează dependențele (prima dată)
npm install

# Pornește server local pentru dezvoltare
npm run dev
# Apoi deschide http://localhost:4321

# Verifică build-ul (înainte de publicare)
npm run build

# Preview build de producție
npm run preview
```

## 📸 Imagini Recomandate

### Dimensiuni optime:
- **Cover lucrări:** 2000x1500px (aspect 4:3)
- **Galerie:** 2000x1333px (aspect 3:2)
- **Cover articole blog:** 1600x900px (aspect 16:9)
- **Hero background:** 800x600px

### Format:
- JPEG pentru fotografii
- PNG pentru grafice cu transparență
- WebP pentru performanță optimă

### Optimizare:
Comprimă imaginile înainte de upload (folosește TinyPNG sau similar).

## ❓ Probleme Frecvente

**Eroare la build:** Verifică că toate câmpurile obligatorii sunt completate în frontmatter.

**Imaginea nu apare:** Verifică că URL-ul imaginii este valid și accesibil public.

**Link-ul nu funcționează:** Asigură-te că `slug` nu conține spații sau caractere speciale (doar litere, cifre și `-`).

## 📞 Suport

Pentru probleme tehnice sau întrebări, consultă documentația Astro: https://docs.astro.build
