import { Inject, Injectable, Optional, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TenantContextService } from './tenant-context.service';
import { DEMO_TENANTS } from './mock-tenants';
import { TenantContextModel } from './tenant.model';

@Injectable({ providedIn: 'root' })
export class TenantResolverService {
  private readonly route = inject(ActivatedRoute, { optional: true });
  private readonly tenantContext = inject(TenantContextService);

  constructor(
    @Optional() @Inject('REQUEST_HOST') private readonly requestHost?: string,
    @Optional() @Inject('REQUEST_QUERY') private readonly requestQuery?: Record<string, string>
  ) {}

  initialize(): void {
    const tenant = this.resolveTenant();
    this.tenantContext.setTenant(tenant);
  }

  resolveTenant(): TenantContextModel {
    const override = this.requestQuery?.tenant ?? this.route?.snapshot.queryParamMap.get('tenant') ?? undefined;
    if (override && DEMO_TENANTS[override]) {
      return DEMO_TENANTS[override];
    }

    const host = this.requestHost ?? (typeof window !== 'undefined' ? window.location.host : 'localhost:4200');
    const hostNoPort = host.split(':')[0];
    const mapped = Object.values(DEMO_TENANTS).find((tenant) => tenant.domains.includes(hostNoPort));
    if (mapped) {
      return mapped;
    }

    // Development safety fallback keeps local work running when domain mapping is absent.
    return DEMO_TENANTS.demo;
  }
}
