# DocPortal – Next.js Multi-Language Documentation Site

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Docker

```bash
copy .env.example .env
docker-compose up --build
```

## Features
- ISR with 60s revalidation
- i18n: English, Spanish, French, German (/en/, /es/, /fr/, /de/)
- Dark/Light theme
- Full-text search
- Swagger UI API reference at /api-reference
- Versioned docs (v1, v2, v3)

## Routes
- `/` → redirects to `/en/docs/v1/introduction`
- `/{locale}/docs/{version}/{slug}` → documentation page
- `/api-reference` → Swagger UI
