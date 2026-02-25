import { Injectable, PLATFORM_ID, TransferState, inject, makeStateKey } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { TenantContextModel } from './tenant.model';
import { DEMO_TENANTS } from './mock-tenants';

const TENANT_STATE_KEY = makeStateKey<TenantContextModel>('tenant-context');

@Injectable({ providedIn: 'root' })
export class TenantContextService {
  private readonly transferState = inject(TransferState);
  private readonly platformId = inject(PLATFORM_ID);
  private context: TenantContextModel = DEMO_TENANTS.demo;

  setTenant(context: TenantContextModel): void {
    this.context = context;
    this.transferState.set(TENANT_STATE_KEY, context);
    if (isPlatformBrowser(this.platformId)) {
      this.applyTheme(context);
    }
  }

  getTenant(): TenantContextModel {
    const hydrated = this.transferState.get(TENANT_STATE_KEY, this.context);
    this.context = hydrated;
    return this.context;
  }

  applyTheme(context = this.context): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    const root = document.documentElement;
    root.style.setProperty('--color-primary', context.theme.primary);
    root.style.setProperty('--color-secondary', context.theme.secondary);
    root.style.setProperty('--color-background', context.theme.background);
    root.style.setProperty('--color-text', context.theme.text);
  }
}
