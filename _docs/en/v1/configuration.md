---
title: Configuration
description: Configure DocPortal
order: 3
---

# Configuration

## Next.js Configuration

```javascript
// next.config.js
const { i18n } = require('./next-i18next.config');
const nextConfig = {
  i18n,
  reactStrictMode: true,
};
module.exports = nextConfig;
```

## i18n Configuration

```javascript
// next-i18next.config.js
module.exports = {
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es', 'fr', 'de'],
  },
  localePath: './public/locales',
};
```

## Theme Configuration

```jsx
// pages/_app.tsx
import { ThemeProvider } from 'next-themes';
export default function App({ Component, pageProps }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system">
      <Component {...pageProps} />
    </ThemeProvider>
  );
}
```

## Documentation Structure

```
_docs/
├── en/v1/introduction.md
├── en/v2/introduction.md
├── es/v1/introduction.md
└── fr/v1/introduction.md
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NEXT_PUBLIC_SITE_URL` | Base URL | `http://localhost:3000` |
| `NEXT_PUBLIC_SITE_NAME` | Site name | `DocPortal` |
| `REVALIDATION_SECRET` | ISR secret | — |
