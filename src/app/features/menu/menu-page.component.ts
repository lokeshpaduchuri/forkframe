import { NgClass, NgFor, NgIf } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ContentRepositoryService } from '../../core/content/content-repository.service';
import { MenuCategory } from '../../core/content/content.model';
import { isAvailableNow, isWithinDateRange } from '../../shared/utils/availability.util';
import { SeoService } from '../../core/seo/seo.service';

@Component({
  standalone: true,
  imports: [NgFor, NgIf, NgClass, FormsModule],
  // External template keeps component logic focused and improves maintainability.
  templateUrl: './menu-page.component.html'
})
export class MenuPageComponent implements OnInit {
  private readonly repository = inject(ContentRepositoryService);
  private readonly seo = inject(SeoService);

  readonly categories = signal<MenuCategory[]>([]);
  readonly activeTag = signal('');
  readonly search = signal('');
  readonly tags = ['vegan', 'gluten-free', 'spicy'];

  readonly filteredCategories = computed(() => {
    const tag = this.activeTag();
    const query = this.search().toLowerCase();

    return this.categories()
      .map((category) => ({
        ...category,
        items: category.items.filter((item) => {
          const tagMatch = !tag || item.tags.includes(tag);
          const queryMatch = !query || item.name.toLowerCase().includes(query);
          return tagMatch && queryMatch;
        })
      }))
      .filter((category) => category.items.length > 0);
  });

  async ngOnInit(): Promise<void> {
    const content = await this.repository.getRestaurantContent();
    const now = new Date();

    const categories = content.categories.map((category) => ({
      ...category,
      items: category.items.map((item) => {
        const availableByTime = isAvailableNow(now, item.availabilityWindows, category.availabilityWindows);
        const availableByDate = isWithinDateRange(now, item.limitedTimeRange);
        // Availability logic is pure + deterministic to keep SSR and CSR output identical.
        return { ...item, available: availableByTime && availableByDate && !item.isSoldOut };
      })
    }));

    this.categories.set(categories);
    this.seo.update(content);
  }
}
