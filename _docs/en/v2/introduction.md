---
title: Introduction
description: Welcome to DocPortal v2
order: 1
---

# Introduction (v2)

**DocPortal v2** introduces major improvements: enhanced search, better performance, and new components.

## What is New in v2?

- **Enhanced Search** – Fuzzy matching with highlighted results
- **Better ISR** – Smarter cache invalidation
- **New Components** – Richer UI elements
- **Accessibility** – Full WCAG 2.1 AA compliance

## Migration from v1

```bash
npm install next@latest react@latest react-dom@latest
```

## On-Demand ISR

Version 2 adds on-demand revalidation:

```javascript
// pages/api/revalidate.js
export default async function handler(req, res) {
  await res.revalidate(req.body.path);
  return res.json({ revalidated: true });
}
```

## Performance Improvements

| Metric | v1 | v2 |
|--------|----|----|
| LCP | 2.8s | 1.4s |
| FID | 45ms | 15ms |
| CLS | 0.15 | 0.04 |
