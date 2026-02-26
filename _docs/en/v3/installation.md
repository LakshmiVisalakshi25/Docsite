---
title: Installation
description: Install DocPortal v3
order: 2
---

# Installation (v3)

## Requirements

- Node.js 20 or later

## Quick Start

```bash
npx create-docportal@v3 my-docs
cd my-docs
npm run dev
```

## App Router Structure

```
src/app/
├── layout.tsx
├── page.tsx
└── docs/
    └── [slug]/
        └── page.tsx
```

## Start Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).
