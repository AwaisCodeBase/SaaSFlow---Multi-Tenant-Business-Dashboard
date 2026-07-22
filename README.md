# SaaSFlow — Multi-Tenant Business Dashboard

A production-quality, multi-tenant SaaS dashboard built with Next.js 16, TypeScript, and a modern full-stack architecture. Built to portfolio and enterprise standards.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 |
| UI Components | shadcn/ui |
| ORM | Prisma 7 |
| Database | PostgreSQL |
| Authentication | Better Auth |
| Forms | React Hook Form + Zod |
| State | Zustand |
| Data Fetching | TanStack Query v5 |
| Charts | Recharts |
| Animations | Framer Motion |
| Notifications | Sonner |

## Architecture

```
src/
├── app/                     # Next.js App Router — routing only
│   ├── (auth)/              # Auth route group (login, register)
│   ├── (dashboard)/         # Dashboard route group (protected)
│   └── api/                 # API routes
├── features/                # Feature modules (domain logic lives here)
│   ├── auth/
│   ├── dashboard/
│   ├── analytics/
│   ├── customers/
│   ├── billing/
│   └── settings/
├── components/
│   ├── ui/                  # shadcn/ui primitives (never modified directly)
│   ├── layout/              # Sidebar, Navbar, Shell
│   └── shared/              # Reusable cross-feature components
├── lib/                     # Utilities, Prisma client, auth config
├── hooks/                   # Shared React hooks
├── stores/                  # Zustand stores
├── types/                   # Global TypeScript types
└── config/                  # App-wide constants and configuration
```

## Getting Started

### Prerequisites
- Node.js 20+
- PostgreSQL database

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/AwaisCodeBase/SaaSFlow---Multi-Tenant-Business-Dashboard.git
cd SaaSFlow---Multi-Tenant-Business-Dashboard

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env.local
# Edit .env.local with your database URL and auth secret

# 4. Set up the database
npm run db:push

# 5. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Development Scripts

```bash
npm run dev          # Start dev server
npm run build        # Production build
npm run typecheck    # TypeScript type checking
npm run lint         # ESLint
npm run format       # Prettier
npm run db:studio    # Prisma Studio (database GUI)
npm run db:migrate   # Run database migrations
```

## Multi-Tenancy Model

Each organization is completely isolated:
- All data is scoped to an `organizationId`
- Row-level access control enforced at the data layer
- Members have roles: `owner`, `admin`, `member`, `viewer`

## License

MIT
