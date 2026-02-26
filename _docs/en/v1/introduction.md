---
title: Introduction
description: Welcome to DocPortal
order: 1
---

# Introduction

Welcome to **DocPortal** – a high-performance, multi-language documentation platform built with Next.js. This documentation will guide you through setup, configuration, and deployment.

## What is DocPortal?

DocPortal combines static site generation with **Incremental Static Regeneration (ISR)** for fast and fresh content. It supports English, Spanish, French, and German out of the box.

## Key Features

- **ISR** – Pages revalidate every 60 seconds automatically
- **i18n** – Four languages with sub-path routing
- **Dark/Light Theme** – System preference aware
- **Full-Text Search** – Instant client-side search
- **API Reference** – Interactive Swagger UI
- **Versioning** – Docs for v1, v2, and v3

## Quick Example

Here is a sample Next.js configuration:

```javascript
// next.config.js
const nextConfig = {
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es', 'fr', 'de'],
  },
};
module.exports = nextConfig;
```

## System Requirements

- Node.js 18.0 or later
- npm 9.0 or later

```bash
node --version
npm --version
```

## Architecture

The platform has three pillars:

1. **Next.js Pages Router** with ISR for optimal performance
2. **next-i18next** for seamless internationalization
3. **Tailwind CSS** for utility-first styling
