import { DOCUMENT } from '@angular/common';
import { Injectable, Renderer2, RendererFactory2, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RestaurantContent } from '../content/content.model';

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);
  private readonly renderer: Renderer2;

  constructor() {
    const rendererFactory = inject(RendererFactory2);
    this.renderer = rendererFactory.createRenderer(null, null);
  }

  update(content: RestaurantContent): void {
    this.title.setTitle(content.seo.title);
    this.meta.updateTag({ name: 'description', content: content.seo.description });
    this.meta.updateTag({ property: 'og:title', content: content.seo.title });
    this.meta.updateTag({ property: 'og:description', content: content.seo.description });
    this.meta.updateTag({ property: 'twitter:card', content: 'summary_large_image' });

    const ld = {
      '@context': 'https://schema.org',
      '@type': 'Restaurant',
      name: content.tenant.restaurantName,
      servesCuisine: content.cuisine,
      hasMenu: '/menu',
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Menu',
        itemListElement: content.categories.flatMap((cat) =>
          cat.items.map((item) => ({ '@type': 'MenuItem', name: item.name, description: item.description }))
        )
      }
    };

    const existing = this.document.getElementById('json-ld');
    if (existing) {
      existing.textContent = JSON.stringify(ld);
      return;
    }
    const script = this.renderer.createElement('script');
    script.id = 'json-ld';
    script.type = 'application/ld+json';
    script.text = JSON.stringify(ld);
    this.renderer.appendChild(this.document.head, script);
  }
}
