---
title: Installation
description: How to install DocPortal
order: 2
---

# Installation

## Prerequisites

- **Node.js** v18 or later
- **npm** v9 or later
- **Git**

## Step 1: Clone the Repository

```bash
git clone https://github.com/your-org/docportal.git
cd docportal
```

## Step 2: Install Dependencies

```bash
npm install
```

## Step 3: Configure Environment

```bash
cp .env.example .env
```

Edit `.env` with your settings:

```bash
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SITE_NAME=DocPortal
```

## Step 4: Run Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000).

## Step 5: Build for Production

```bash
npm run build
npm start
```

## Docker Setup

```bash
docker-compose up --build
```
