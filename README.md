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

Naga Host uses a dark charcoal foundation, electric-lime accent, editorial typography, strong existing photography and restrained GSAP motion. Prioritise clarity, trust and the path to choosing a hosting plan.
