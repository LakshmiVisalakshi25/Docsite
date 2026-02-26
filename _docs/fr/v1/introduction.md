---
title: Introduction
description: Bienvenue sur DocPortal
order: 1
---

# Introduction

Bienvenue sur **DocPortal** – une plateforme de documentation haute performance et multilingue construite avec Next.js.

## Qu'est-ce que DocPortal?

DocPortal combine la génération de sites statiques avec la **Régénération Statique Incrémentale (ISR)** pour un contenu rapide et frais. Compatible avec l'anglais, l'espagnol, le français et l'allemand.

## Fonctionnalités Principales

- **ISR** – Les pages sont revalidées toutes les 60 secondes
- **i18n** – Quatre langues avec routage par sous-chemin
- **Thème Sombre/Clair** – Adapté aux préférences du système
- **Recherche** – Recherche instantanée côté client

## Exemple Rapide

```javascript
// next.config.js
const nextConfig = {
  i18n: {
    defaultLocale: 'fr',
    locales: ['en', 'es', 'fr', 'de'],
  },
};
module.exports = nextConfig;
```

## Configuration Requise

- Node.js 18.0 ou ultérieur
- npm 9.0 ou ultérieur
