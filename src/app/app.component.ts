import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { NgIf } from '@angular/common';
import { TenantContextService } from './core/tenant/tenant-context.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, NgIf],
  templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {
  private readonly tenantContext = inject(TenantContextService);
  readonly tenant = signal(this.tenantContext.getTenant());
  readonly orderingLabel = computed(() => (this.tenant().orderingEnabled ? 'Ordering enabled' : 'Ordering disabled'));

  ngOnInit(): void {
    this.tenantContext.applyTheme(this.tenant());
  }
}
