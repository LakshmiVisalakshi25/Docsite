---
title: Installation
description: Install DocPortal v2
order: 2
---

# Installation (v2)

## Requirements

- Node.js 20 or later
- npm 10 or later

## Quick Start

```bash
npx create-docportal@v2 my-docs
cd my-docs
npm run dev
```

## Manual Install

```bash
git clone -b v2 https://github.com/your-org/docportal.git
cd docportal
npm install
npm run dev
```

## TypeScript Config

```json
{
  "compilerOptions": {
    "target": "es2022",
    "strict": true
  }
}
```
