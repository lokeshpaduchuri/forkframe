import { Inject, Injectable, Optional, TransferState, inject, makeStateKey } from '@angular/core';
import { createClient, SanityClient } from '@sanity/client';
import { RestaurantContent } from './content.model';
import { DEMO_CONTENT } from './demo-content';
import { TenantContextService } from '../tenant/tenant-context.service';

interface CachedValue {
  expiresAt: number;
  data: RestaurantContent;
}

@Injectable({ providedIn: 'root' })
export class ContentRepositoryService {
  private readonly tenantContext = inject(TenantContextService);
  private readonly transferState = inject(TransferState);
  private readonly cache = new Map<string, CachedValue>();
  private readonly client?: SanityClient;

  constructor(
    @Optional() @Inject('SANITY_PROJECT_ID') projectId?: string,
    @Optional() @Inject('SANITY_DATASET') dataset?: string,
    @Optional() @Inject('SANITY_API_VERSION') apiVersion?: string,
    @Optional() @Inject('SANITY_READ_TOKEN') token?: string
  ) {
    if (projectId && dataset && apiVersion) {
      this.client = createClient({ projectId, dataset, apiVersion, token, useCdn: true });
    }
  }

  async getRestaurantContent(): Promise<RestaurantContent> {
    const tenant = this.tenantContext.getTenant();
    const stateKey = makeStateKey<RestaurantContent>(`tenant-content-${tenant.tenantKey}`);
    const hydrated = this.transferState.get(stateKey, null as RestaurantContent | null);
    if (hydrated) {
      return hydrated;
    }

    const cached = this.cache.get(tenant.tenantKey);
    const now = Date.now();
    if (cached && cached.expiresAt > now) {
      return cached.data;
    }

    const content = (await this.fetchFromSanity(tenant.tenantKey)) ?? DEMO_CONTENT[tenant.tenantKey] ?? DEMO_CONTENT.demo;
    // 60-second per-tenant in-memory cache to reduce repeated CMS reads during SSR load.
    this.cache.set(tenant.tenantKey, { expiresAt: now + 60_000, data: content });
    this.transferState.set(stateKey, content);
    return content;
  }

  private async fetchFromSanity(tenantKey: string): Promise<RestaurantContent | null> {
    if (!this.client) {
      return null;
    }

    const query = `{
      "restaurant": *[_type == "restaurant" && tenantKey == $tenantKey][0],
      "categories": *[_type == "menuCategory" && restaurant->tenantKey == $tenantKey] | order(sortOrder asc) {
        _id,
        title,
        sortOrder,
        availabilityWindows,
        "items": *[_type == "menuItem" && references(^._id)] {
          _id, name, description, tags, spiceLevel, imageUrl, imageWidth, imageHeight,
          priceVariants, isSoldOut, availabilityWindows, limitedTimeRange
        }
      },
      "promotions": *[_type == "promotion" && restaurant->tenantKey == $tenantKey],
      "seo": *[_type == "siteSeo" && restaurant->tenantKey == $tenantKey][0]
    }`;

    const result = await this.client.fetch(query, { tenantKey });
    if (!result?.restaurant) {
      return null;
    }

    return {
      tenant: {
        tenantKey: result.restaurant.tenantKey,
        restaurantName: result.restaurant.name,
        orderingEnabled: !!result.restaurant.orderingEnabled,
        domains: result.restaurant.domains,
        theme: result.restaurant.theme
      },
      cuisine: result.restaurant.cuisine,
      hours: result.restaurant.hours ?? [],
      categories: result.categories ?? [],
      promotions: result.promotions ?? [],
      seo: {
        title: result.seo?.title ?? result.restaurant.name,
        description: result.seo?.description ?? result.restaurant.description ?? ''
      }
    };
  }
}
