---
title: Introduction
description: Welcome to DocPortal v3
order: 1
---

# Introduction (v3)

**DocPortal v3** is rebuilt with Next.js 14 App Router and React Server Components.

## What is New in v3?

- **App Router** – Built with Next.js 14 App Router
- **React Server Components** – Less client-side JavaScript
- **Streaming** – Progressive rendering with Suspense
- **Server Actions** – Forms without API routes

## Performance

| Metric | v1 | v2 | v3 |
|--------|----|----|-----|
| LCP | 2.8s | 1.4s | 0.9s |
| FID | 45ms | 15ms | 8ms |
| CLS | 0.15 | 0.04 | 0.01 |

## Server Components Example

```tsx
// app/docs/[slug]/page.tsx
export default async function DocPage({ params }) {
  const doc = await getDoc(params.slug);
  return <article>{doc.content}</article>;
}
```
