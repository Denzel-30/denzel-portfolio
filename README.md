# Denzel's portfolio

Next.js (App Router) + TypeScript + Tailwind CSS + MDX, exported as a static site and hosted on Cloudflare Workers (free `workers.dev`).

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
```

## Build and deploy

```bash
npm run build      # writes the static site to ./out
npx wrangler deploy  # uploads ./out to Cloudflare (needs `npx wrangler login` once)
```
