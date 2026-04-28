# Wrivo

AI-powered content writing SaaS for small and medium-sized businesses in the German market. Wrivo learns each company's brand voice from a handful of examples and produces blog posts, social media captions, ad copy, and newsletters that genuinely sound like they came from that company — not a generic AI.

**Target users:** SMB owners, solo founders, and small marketing teams who want to produce consistent, on-brand content in German without a copywriter.

---

## Features

- **Brand voice learning** — train on five example sentences; Wrivo captures tone, vocabulary, register (du/Sie), and rhythm
- **Multi-channel output** — one draft becomes a blog post, LinkedIn version, caption, and newsletter teaser automatically
- **Streaming generation** — content appears in real time, under 300 ms to first token
- **Multi-tenant workspaces** — full team support with OWNER / ADMIN / MEMBER roles
- **Usage metering** — per-workspace token tracking and Stripe subscription management
- **GDPR-compliant by design** — all data processed on servers in Germany

---

## Tech stack

### Frontend & Backend (`apps/web`)

| Technology | Role |
|---|---|
| Next.js 16 (App Router) | Full-stack framework — UI, API routes, server logic |
| React 19 | UI library |
| TypeScript (strict) | Type safety end-to-end |
| Tailwind CSS v4 | Styling — CSS-based config, no config file needed |
| Turbopack | Bundler (built into Next.js 16) |
| Auth.js v5 (next-auth beta) | Authentication — GitHub OAuth, JWT sessions, DB user/workspace provisioning |
| @auth/prisma-adapter | Connects Auth.js to Prisma/PostgreSQL |
| Prisma 7 | Type-safe ORM |
| Tiptap v2 | Rich text editor |
| Stripe | Subscriptions and usage-based billing |
| Zod | Runtime validation |

### AI Microservice (`apps/ai-service`)

| Technology | Role |
|---|---|
| Python 3.12 | Runtime |
| FastAPI | HTTP framework with automatic OpenAPI docs |
| Pydantic v2 | Request/response validation |
| Anthropic Claude | Content generation (Phase 1–4) |
| LangChain / LangGraph | LLM chaining and multi-step agents (Phase 3–4) |
| LlamaIndex | RAG pipeline and document ingestion (Phase 3) |
| Celery + Redis | Async job queue for document processing (Phase 3) |

### Infrastructure

| Technology | Role |
|---|---|
| PostgreSQL 16 + pgvector | Primary database and vector store |
| Docker + Docker Compose | Local development environment |
| GitHub Actions | CI/CD pipeline |
| Vercel | Frontend hosting (Phase 1–3) |
| AWS ECS / RDS | Production infrastructure (Phase 4+) |

---

## Architecture

```
Browser
   │
   ▼
Next.js :3000 ──── Prisma ────▶ PostgreSQL :5432
   │
   └──── HTTP ────▶ FastAPI :8000
                        │
                        └──── asyncpg ────▶ PostgreSQL :5432
```

Next.js never calls any AI API directly. All generation, embedding, and evaluation logic lives in the Python service. This separation means the AI layer can scale independently and be replaced (e.g. swapping Claude for a fine-tuned model in Phase 5) without touching the frontend.

---

## Getting started

### Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- Node.js 20+
- Python 3.12+

### 1. Clone and configure

```bash
git clone https://github.com/your-username/wrivo.git
cd wrivo
cp .env.example .env
```

Open `.env` and fill in:
- `AUTH_SECRET` — generate with `openssl rand -base64 32`
- `AUTH_GITHUB_ID` and `AUTH_GITHUB_SECRET` — create an OAuth app at [github.com/settings/developers](https://github.com/settings/developers), set the callback URL to `http://localhost:3000/api/auth/callback/github`
- `ANTHROPIC_API_KEY` — from [console.anthropic.com](https://console.anthropic.com)
- `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_PRO_PRICE_ID` — from [dashboard.stripe.com](https://dashboard.stripe.com). For local webhook testing run `stripe listen --forward-to localhost:3000/api/webhooks/stripe`

### 2. Start the database

```bash
docker compose up postgres -d
```

### 3. Set up the web app

```bash
cd apps/web
npm install
npx prisma migrate dev
```

### 4. Set up the AI service

```bash
cd apps/ai-service
python3 -m venv .venv
source .venv/bin/activate      # Windows: .venv\Scripts\activate
pip install -e ".[dev]"
```

### 5. Run

**Option A — Recommended for development (services run natively, hot reload):**

```bash
# From the monorepo root
make dev
```

This starts Next.js on `:3000` and FastAPI on `:8000` in parallel. The database stays in Docker.

**Option B — Everything in Docker:**

```bash
docker compose up --build
```

Then open [http://localhost:3000](http://localhost:3000).

---

## Project structure

```
wrivo/
├── apps/
│   ├── web/                    ← Next.js app
│   │   ├── src/
│   │   │   ├── app/            ← File-system router (pages and API routes)
│   │   │   ├── components/     ← UI components organised by feature
│   │   │   ├── hooks/          ← Custom React hooks
│   │   │   ├── lib/            ← Singletons: Prisma, Auth, Stripe, AI client
│   │   │   ├── actions/        ← Server Actions (one file per domain)
│   │   │   └── types/          ← Zod schemas and inferred TypeScript types
│   │   └── prisma/             ← Schema and migrations
│   └── ai-service/             ← FastAPI microservice
│       └── app/
│           ├── routers/        ← HTTP endpoints (thin — validate and delegate)
│           ├── services/       ← Business logic (LLM, RAG, eval)
│           ├── models/         ← Pydantic schemas
│           └── config.py       ← All config via pydantic-settings
├── packages/
│   └── shared-types/           ← Shared TypeScript types (future)
├── docker-compose.yml
├── .env.example
└── Makefile
```

---

## Development commands

```bash
# Start everything
make dev                                      # web + AI service in parallel (native)
docker compose up                             # everything in Docker

# Database
cd apps/web
npx prisma migrate dev --name <description>   # create and apply a migration
npx prisma studio                             # visual database browser at :5555
npx prisma generate                           # regenerate TypeScript client

# Testing
cd apps/web && npx vitest                     # unit tests
cd apps/web && npx playwright test            # end-to-end tests
cd apps/ai-service && pytest                  # Python tests

# Verify services are running
curl http://localhost:3000/api/health
curl http://localhost:8000/health
open http://localhost:8000/docs               # FastAPI auto-generated API docs
```

---

## Build roadmap

| Phase | Scope | Status |
|---|---|---|
| **Phase 1** | Foundation — scaffold, auth, database, editor UI, workspace dashboard, first Claude call | In progress |
| **Phase 2** | Billing — Stripe subscriptions, usage metering, content templates | In progress |
| **Phase 3** | RAG — document ingestion, vector search, LangSmith evals | Planned |
| **Phase 4** | Agents + cloud — LangGraph agents, A/B experiments, AWS deployment | Planned |
| **Phase 5** | Fine-tuning — QLoRA on Mistral/Llama, vLLM serving, replace Claude | Planned |

---

## License

Private — all rights reserved.
