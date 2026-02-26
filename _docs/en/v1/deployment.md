---
title: Deployment
description: Deploy DocPortal
order: 4
---

# Deployment

## Vercel (Recommended)

```bash
npx vercel --prod
```

## Docker

```bash
docker-compose up --build -d
docker-compose logs -f app
```

## Production Dockerfile

```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY . .
RUN npm install && npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV production
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json
EXPOSE 3000
CMD ["npm", "start"]
```

## Environment Variables for Production

```bash
NODE_ENV=production
NEXT_PUBLIC_SITE_URL=https://your-domain.com
REVALIDATION_SECRET=your-secret-here
```

## Health Check

```bash
curl http://localhost:3000
```
