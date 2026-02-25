import { TenantContextModel } from '../tenant/tenant.model';

export interface AvailabilityWindow {
  daysOfWeek?: number[];
  startTime?: string;
  endTime?: string;
}

export interface LimitedDateRange {
  startDate?: string;
  endDate?: string;
}

export interface MenuItem {
  _id: string;
  name: string;
  description: string;
  tags: string[];
  spiceLevel?: 'mild' | 'medium' | 'hot';
  imageUrl?: string;
  imageWidth?: number;
  imageHeight?: number;
  priceVariants: Array<{ label: string; price: number }>;
  isSoldOut?: boolean;
  availabilityWindows?: AvailabilityWindow[];
  limitedTimeRange?: LimitedDateRange;
}

export interface MenuCategory {
  _id: string;
  title: string;
  sortOrder: number;
  availabilityWindows?: AvailabilityWindow[];
  items: MenuItem[];
}

export interface RestaurantContent {
  tenant: TenantContextModel;
  cuisine: string;
  hours: string[];
  promotions: Array<{ title: string; body: string }>;
  seo: { title: string; description: string; ogImage?: string };
  categories: MenuCategory[];
}
