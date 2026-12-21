# Bella Cucina — AI Concierge

An AI customer support chatbot for **Bella Cucina**, a fictional upscale Italian restaurant in Manhattan, New York. Built as a portfolio demo showcasing a full RAG (Retrieval-Augmented Generation) pipeline, streaming responses, and a polished multi-page UI.

**Live persona:** Sofia — a warm, sophisticated AI concierge who answers questions about the menu, reservations, hours, dietary accommodations, and more.

![Bella Cucina AI Concierge — Chat interface](docs/screenshots/screenshot-1-chat-empty.png)

---

## Pages

### Chat with Sofia — `/`

The main experience. Sofia greets the guest, offers suggested questions, and streams responses in real time.

![Active conversation with Sofia](docs/screenshots/screenshot-2-chat-active.png)

### Restaurant Menu — `/menu`

A full filterable menu page with dish cards, pricing, and dietary badge chips (Vegan, Gluten-Free, Contains Nuts).

![Menu page with filter bar and dish cards](docs/screenshots/screenshot-3-menu.png)

### Admin Dashboard — `/admin`

Password-gated dashboard layout with KPI cards, a query-category bar chart, and a recent conversations table. **All figures are hard-coded sample data, not real analytics.**

![Admin dashboard with KPIs and chart](docs/screenshots/screenshot-4-admin.png)

### Responsive Design

Fully mobile-first layout tested at 375 / 768 / 1280 px.

<img src="docs/screenshots/screenshot-5-mobile.png" alt="Mobile view of the chat interface" width="320">

---

## Features

- **Full RAG pipeline** — 16 restaurant knowledge chunks embedded once, retrieved at runtime via cosine similarity
- **Streaming responses** — token-by-token streaming via Vercel AI SDK v6
- **Sofia persona** — warm Italian AI concierge with a distinct voice and personality
- **Filterable menu page** — sticky filter pills, 2-column card grid, dietary badges
- **Admin dashboard (sample data)** — password gate, KPI cards, bar chart, conversations table
- **Shared navigation** — header with active-link highlighting across all three pages
- **Suggested question chips** — quick-start prompts that fade out on first send
- **Hover-to-copy** — clipboard button on every message bubble
- **Smart timestamps** — "Just now" for recent messages, then switches to clock time
- **Typing indicator** — animated wave dots while Sofia is thinking
- **Scroll-to-bottom FAB** — appears when user scrolls up mid-stream
- **localStorage persistence** — conversation survives page refresh
- **New Conversation button** — one-click reset from the header
- **Character counter** — live 0 / 500 counter on the input
- **Safe-area insets** — padded correctly for notched phones
- **Accessible** — aria-labels, terracotta focus rings, keyboard navigation

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router, `src/` directory) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 + shadcn/ui |
| LLM | Google Gemini 2.5 Flash via `@ai-sdk/google` |
| Embeddings | Google `gemini-embedding-001` (3072-dim) |
| Streaming | Vercel AI SDK v6 (`ai`, `@ai-sdk/react`) |
| RAG Store | In-memory vector store from `embeddings/knowledge.json` |
| Animations | Framer Motion v12 |
| Icons | Lucide React |
| Fonts | Playfair Display + Inter (via `next/font/google`) |
| Deployment | Vercel |

---

## Getting Started

### 1. Clone and install

```bash
git clone https://github.com/ahmeraftab/bella-cucina.git
cd bella-cucina
npm install
```

### 2. Set up your API key

Create a `.env.local` file in the project root:

```
GOOGLE_GENERATIVE_AI_API_KEY=your_api_key_here
```

Get a free key at [Google AI Studio](https://aistudio.google.com/app/apikey).

### 3. Generate embeddings (one-time)

This script embeds the restaurant knowledge base and saves vectors to `embeddings/knowledge.json`:

```bash
npm run generate-embeddings
```

> Commit `embeddings/knowledge.json` so it's available in production without re-running the script.

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Route | Description |
|---|---|
| `/` | Chat with Sofia |
| `/menu` | Filterable restaurant menu |
| `/admin` | Analytics dashboard (password: `bellacucina2024`) |

---

## Project Structure

```
.
├── src/
│   ├── app/
│   │   ├── api/chat/route.ts      # Streaming POST endpoint (RAG + Gemini)
│   │   ├── admin/page.tsx         # Password-protected admin dashboard
│   │   ├── menu/page.tsx          # Filterable menu page
│   │   ├── robots.ts              # Auto-generated robots.txt
│   │   ├── sitemap.ts             # Auto-generated sitemap.xml
│   │   ├── globals.css            # Tailwind v4 + Bella Cucina theme tokens
│   │   ├── layout.tsx             # Root layout with fonts and OG metadata
│   │   └── page.tsx               # Chat page
│   ├── components/
│   │   ├── SiteHeader.tsx         # Shared dark header with nav links
│   │   ├── SiteFooter.tsx         # Shared dark footer
│   │   ├── ChatWindow.tsx         # useChat, message list, scroll, localStorage
│   │   ├── ChatMessage.tsx        # Message bubble with markdown + copy button
│   │   ├── ChatInput.tsx          # Textarea, suggestions, char counter, send
│   │   └── TypingIndicator.tsx    # Animated three-dot wave indicator
│   ├── data/
│   │   └── restaurant.ts          # 16 knowledge chunks about Bella Cucina
│   └── lib/
│       ├── embeddings.ts          # Gemini gemini-embedding-001 wrapper
│       ├── vectorStore.ts         # Loads JSON, cosine similarity search
│       ├── rag.ts                 # RAG pipeline: embed → retrieve → prompt
│       └── utils.ts               # shadcn cn() utility
├── scripts/
│   └── generateEmbeddings.ts     # One-time embedding generation script
├── embeddings/
│   └── knowledge.json             # Pre-generated embeddings (commit this)
└── docs/
    └── screenshots/               # UI screenshots for this README
```

---

## Deployment on Vercel

1. Push the repo to GitHub (including `embeddings/knowledge.json`)
2. Import the repo in [Vercel](https://vercel.com)
3. Add `GOOGLE_GENERATIVE_AI_API_KEY` as an Environment Variable
4. Deploy — Vercel detects Next.js automatically

No additional build config needed.

---

## RAG Architecture

```
User message
     │
     ▼
Generate query embedding   (gemini-embedding-001, 3072-dim)
     │
     ▼
Cosine similarity search   (top-5 chunks from knowledge.json)
     │
     ▼
Inject context into system prompt
     │
     ▼
streamText(gemini-2.5-flash, system + context + messages)
     │
     ▼
toUIMessageStreamResponse()  →  token-by-token to browser
```

The knowledge base is embedded once at build time via `npm run generate-embeddings`. All retrieval happens at request time in the API route — no database required.

---

## Design Tokens

| Token | Value |
|---|---|
| Background | `#FDF8F0` — warm cream |
| Text | `#2C2C2C` — charcoal |
| Accent | `#C4622D` — terracotta |
| Secondary | `#5C6B2E` — olive green |
| Header / Footer | `#1C1C1C` — near-black |
| Heading font | Playfair Display |
| Body font | Inter |

---

## Built By

**Ahmer Aftab**

---

**Live demo:** [bella-cucina-roan.vercel.app](https://bella-cucina-roan.vercel.app)
