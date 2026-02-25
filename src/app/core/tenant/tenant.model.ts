export interface TenantTheme {
  primary: string;
  secondary: string;
  background: string;
  text: string;
}

export interface TenantContextModel {
  tenantKey: string;
  restaurantName: string;
  orderingEnabled: boolean;
  domains: string[];
  theme: TenantTheme;
}
