# Sanity CMS Setup

This folder defines the Sanity Studio schema contract for Forkframe.

## Roles

1. **Admin role**
   - Full CRUD across all restaurants and content types.
   - Assign only to central platform operators.

2. **Manager role (single restaurant)**
   - Restrict write access so `restaurant._ref` must equal the manager's assigned restaurant document.
   - Managers must be assigned to exactly one restaurant.
   - Recommended: create one role per restaurant (`manager-demo`, `manager-coastal`) to avoid cross-tenant access.

## Schema files
- `schemas/restaurant.ts`
- `schemas/menu-category.ts`
- `schemas/menu-item.ts`
- `schemas/promotion.ts`
- `schemas/site-seo.ts`

## Minimal studio config snippet

```ts
import {defineConfig} from 'sanity';
import {schemaTypes} from './schemas';

export default defineConfig({
  name: 'default',
  title: 'Forkframe CMS',
  projectId: process.env.SANITY_PROJECT_ID!,
  dataset: process.env.SANITY_DATASET || 'production',
  schema: { types: schemaTypes }
});
```
