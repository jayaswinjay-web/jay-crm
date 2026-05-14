<div align="center">
  <h1>📊 JAY CRM</h1>
  <p><em>Customer Relationship Management platform for modern businesses</em></p>

  <p>
    <img src="https://img.shields.io/badge/framework-Next.js-000000?style=flat-square&logo=nextdotjs" alt="Next.js">
    <img src="https://img.shields.io/badge/language-TypeScript-3178C6?style=flat-square&logo=typescript" alt="TypeScript">
    <img src="https://img.shields.io/badge/database-PostgreSQL-4169E1?style=flat-square&logo=postgresql" alt="PostgreSQL">
    <img src="https://img.shields.io/badge/ORM-Prisma-2D3748?style=flat-square&logo=prisma" alt="Prisma">
    <img src="https://img.shields.io/badge/license-MIT-blue?style=flat-square" alt="License">
  </p>
</div>

![License](https://img.shields.io/github/license/jayaswinjay-web/jay-crm?style=flat&color=1a8a7a)
![Last Commit](https://img.shields.io/github/last-commit/jayaswinjay-web/jay-crm?style=flat&color=1a8a7a)
![CI](https://github.com/jayaswinjay-web/jay-crm/actions/workflows/ci.yml/badge.svg)
![GitHub Repo](https://img.shields.io/github/repo-size/jayaswinjay-web/jay-crm?style=flat&color=1a8a7a)

## Overview

JAY CRM is a modern Customer Relationship Management platform built with Next.js, TypeScript, and Prisma. Designed for small to medium businesses to manage leads, contacts, sales pipelines, and customer interactions efficiently.

Part of the JAY TECH SOLUTIONS product suite.

## Features

- **Lead management** — Track and manage sales leads through the pipeline
- **Contact management** — Store detailed customer information and history
- **Sales pipeline** — Visual pipeline view with drag-and-drop stages
- **Interaction tracking** — Log calls, emails, meetings, and notes
- **Analytics dashboard** — View key metrics and performance indicators
- **Role-based access** — Admin, manager, and agent roles
- **Responsive design** — Works on desktop and mobile

## Quick Start

### Prerequisites

- Node.js 18+
- PostgreSQL database

### Installation

```bash
npm install
```

### Environment Setup

Copy `.env.example` to `.env` and configure your database:

```bash
cp .env.example .env
```

### Database Setup

```bash
npx prisma migrate dev
npx prisma db seed
```

### Development

```bash
npm run dev
```

### Production Build

```bash
npm run build
npm start
```

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Database | PostgreSQL (via Prisma) |
| ORM | Prisma |
| Auth | NextAuth.js |

## Project Structure

```
jay-crm/
├── app/                 # Next.js App Router pages
│   ├── dashboard/       # Main dashboard views
│   ├── leads/           # Lead management
│   ├── contacts/        # Contact management
│   └── api/             # API routes
├── components/          # Reusable React components
├── lib/                 # Utility functions and config
├── prisma/              # Database schema and migrations
├── .env.example         # Environment template
├── next.config.js       # Next.js configuration
├── tailwind.config.js   # Tailwind CSS configuration
└── tsconfig.json        # TypeScript configuration
```

## About JAY TECH SOLUTIONS

JAY CRM is part of the [JAY TECH SOLUTIONS](https://jaytechsoln.in) product suite — a collection of business software products serving 50,000+ users across India.

## License

MIT License
