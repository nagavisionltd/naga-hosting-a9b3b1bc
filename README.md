# Naga Host

Naga Host is NagaVision's website-hosting storefront. The landing page presents the hosting plans, explains the cPanel handover, answers buyer questions and routes customers into the existing checkout flow.

## Development

- Install: `pnpm install --frozen-lockfile`
- Local development: `pnpm dev`
- Production/static cPanel build: `pnpm build`
- Cloudflare Worker branch preview: `pnpm run build:worker-preview`

The normal build keeps TanStack Start's SPA shell for the cPanel/static hosting path. The Worker preview build disables SPA shell prerendering and builds the SSR Worker output for Cloudflare's branch preview pipeline.

## Safety

- `main` is the production branch.
- Visual work is developed from `production-visual-refresh-base` on `naga-host-visual-refresh`.
- Branch previews are non-production. Do not run `wrangler versions deploy` or merge to `main` without explicit release approval.
- Preserve the existing checkout PHP endpoint, plan identifiers, prices and domain-search integration when changing the storefront.

## Brand direction

Naga Host uses a cinematic dark lead and feature sections, balanced with light editorial pricing and FAQ sections. The palette combines midnight blue, deep teal, atmospheric image/video and a restrained electric-lime signature. Use ambitious art direction, bespoke visual compositions, confident typography and purposeful GSAP / Three.js motion. Keep customer routes image-led and checkout clear. Avoid generic hosting-template layouts and stock server-rack hero photography.
