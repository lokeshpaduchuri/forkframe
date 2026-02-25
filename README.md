# Forkframe — Multi-tenant Angular 20 SSR restaurant platform

Production-ready foundation for restaurant websites with:
- Angular 20 standalone APIs + SSR + hydration
- Multi-tenant by domain (one domain per restaurant)
- Tailwind + runtime CSS variable theming
- Sanity CMS schema pack for tenant-scoped content editing
- SEO-focused menu experience with structured data and sitemap

## Project structure

```text
src/app/core (tenant, content, seo)
src/app/features/menu
src/app/shared/ui
src/app/shared/utils
cms/
```

## Local setup

```bash
npm install
npm run start
```

Angular SSR dev server is exposed via `ng serve`.

## Required environment variables

- `SANITY_PROJECT_ID`
- `SANITY_DATASET`
- `SANITY_API_VERSION`
- `SANITY_READ_TOKEN`

If not provided, the app automatically serves demo mock tenant content.

## Multi-tenant flow

1. SSR server passes `Host` header and query params through DI providers.
2. `TenantResolverService` maps host to `tenantKey`, optional `?tenant=demo` override.
3. `TenantContextService` stores tenant in `TransferState` for hydration-safe reuse.
4. Theme CSS variables are applied on client bootstrap for tenant branding.

## Add a new restaurant tenant

1. Create a `restaurant` document in Sanity with unique `tenantKey`.
2. Add domain values in `domains[]`.
3. Set `theme.primary/secondary/background/text` as RGB token strings (`"220 38 38"`).
4. Set `orderingEnabled` for feature flag controlled ordering button.
5. Add related `menuCategory`, `menuItem`, `promotion`, `siteSeo` documents.

## Domain mapping

- Production: configure reverse proxy so each domain points to the same SSR runtime.
- Add each domain to the restaurant document `domains[]`.
- For local testing, append `?tenant=demo` or map `/etc/hosts` for custom local domains.

## Sanity roles

Detailed in `cms/README.md`.

- **Admin**: full access to all restaurants.
- **Manager**: restricted to one restaurant reference only.
- Create one manager role per restaurant and assign one manager user to one restaurant.

## Deployment

1. Build: `npm run build`
2. Start SSR server: `npm run serve:ssr:forkframe`
3. Provide Sanity env vars in runtime environment.
4. Enable CDN/proxy caching for `/assets` and `sitemap.xml`.

## Demo tenant seed data

Demo content and tenant mapping live in:
- `src/app/core/tenant/mock-tenants.ts`
- `src/app/core/content/demo-content.ts`

This allows full local render even without Sanity credentials.
