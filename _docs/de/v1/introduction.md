---
title: Einführung
description: Willkommen bei DocPortal
order: 1
---

# Einführung

Willkommen bei **DocPortal** – einer hochleistungsfähigen, mehrsprachigen Dokumentationsplattform.

## Was ist DocPortal?

DocPortal kombiniert statische Seitengenerierung mit **Inkrementeller Statischer Regenerierung (ISR)** für schnelle und aktuelle Inhalte.

## Hauptfunktionen

- **ISR** – Seiten werden alle 60 Sekunden neu validiert
- **i18n** – Vier Sprachen mit Unterpfad-Routing
- **Dunkel/Hell-Theme** – Systemeinstellungsabhängig
- **Volltextsuche** – Sofortige clientseitige Suche

## Schnellbeispiel

```javascript
// next.config.js
const nextConfig = {
  i18n: {
    defaultLocale: 'de',
    locales: ['en', 'es', 'fr', 'de'],
  },
};
module.exports = nextConfig;
```

## Systemanforderungen

- Node.js 18.0 oder höher
- npm 9.0 oder höher
