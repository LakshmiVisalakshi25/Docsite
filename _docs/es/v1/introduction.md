---
title: Introducción
description: Bienvenido a DocPortal
order: 1
---

# Introducción

Bienvenido a **DocPortal** – una plataforma de documentación de alto rendimiento y múltiples idiomas construida con Next.js.

## ¿Qué es DocPortal?

DocPortal combina la generación de sitios estáticos con la **Regeneración Estática Incremental (ISR)** para contenido rápido y actualizado. Compatible con inglés, español, francés y alemán.

## Características Principales

- **ISR** – Las páginas se revalidan cada 60 segundos
- **i18n** – Cuatro idiomas con enrutamiento por sub-ruta
- **Tema Oscuro/Claro** – Adaptado a las preferencias del sistema
- **Búsqueda** – Búsqueda instantánea del lado del cliente
- **Referencia API** – Interfaz Swagger interactiva

## Ejemplo Rápido

```javascript
// next.config.js
const nextConfig = {
  i18n: {
    defaultLocale: 'es',
    locales: ['en', 'es', 'fr', 'de'],
  },
};
module.exports = nextConfig;
```

## Requisitos del Sistema

- Node.js 18.0 o posterior
- npm 9.0 o posterior

```bash
node --version
npm --version
```
