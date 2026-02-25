import { Component, OnInit, inject, signal } from '@angular/core';
import { NgFor } from '@angular/common';
import { ContentRepositoryService } from '../../core/content/content-repository.service';
import { RestaurantContent } from '../../core/content/content.model';
import { SeoService } from '../../core/seo/seo.service';

@Component({
  standalone: true,
  imports: [NgFor],
  templateUrl: './home.component.html'
})
export class HomeComponent implements OnInit {
  private readonly repository = inject(ContentRepositoryService);
  private readonly seo = inject(SeoService);
  readonly content = signal<RestaurantContent | null>(null);

  async ngOnInit(): Promise<void> {
    const content = await this.repository.getRestaurantContent();
    this.content.set(content);
    this.seo.update(content);
  }
}
