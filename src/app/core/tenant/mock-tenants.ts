import { TenantContextModel } from './tenant.model';

export const DEMO_TENANTS: Record<string, TenantContextModel> = {
  demo: {
    tenantKey: 'demo',
    restaurantName: 'Demo Bistro',
    orderingEnabled: true,
    domains: ['localhost', 'demo.localhost'],
    theme: {
      primary: '220 38 38',
      secondary: '234 88 12',
      background: '255 251 235',
      text: '17 24 39'
    }
  },
  coastal: {
    tenantKey: 'coastal',
    restaurantName: 'Coastal Grill',
    orderingEnabled: false,
    domains: ['coastal.example.com'],
    theme: {
      primary: '14 116 144',
      secondary: '8 145 178',
      background: '240 249 255',
      text: '12 74 110'
    }
  }
};
