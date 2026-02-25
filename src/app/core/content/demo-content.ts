import { RestaurantContent } from './content.model';
import { DEMO_TENANTS } from '../tenant/mock-tenants';

export const DEMO_CONTENT: Record<string, RestaurantContent> = {
  demo: {
    tenant: DEMO_TENANTS.demo,
    cuisine: 'Mediterranean',
    hours: ['Mon-Fri 10:30-22:00', 'Sat-Sun 09:00-23:00'],
    promotions: [{ title: 'Lunch Combo', body: 'Get a free drink 11:00-14:00.' }],
    seo: {
      title: 'Demo Bistro | Fresh Mediterranean Dishes',
      description: 'Explore our seasonal menu, healthy options, and chef specials.'
    },
    categories: [
      {
        _id: 'cat-1',
        title: 'Starters',
        sortOrder: 1,
        items: [
          {
            _id: 'item-1',
            name: 'Hummus Plate',
            description: 'Classic chickpea hummus with pita.',
            tags: ['vegan'],
            priceVariants: [{ label: 'Regular', price: 8.5 }],
            availabilityWindows: [{ daysOfWeek: [1, 2, 3, 4, 5, 6, 0], startTime: '10:30', endTime: '22:00' }]
          }
        ]
      },
      {
        _id: 'cat-2',
        title: 'Mains',
        sortOrder: 2,
        availabilityWindows: [{ daysOfWeek: [1, 2, 3, 4, 5], startTime: '11:00', endTime: '21:30' }],
        items: [
          {
            _id: 'item-2',
            name: 'Spicy Falafel Bowl',
            description: 'Falafel, couscous, greens, tahini.',
            tags: ['vegan', 'spicy'],
            spiceLevel: 'hot',
            imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800',
            imageWidth: 800,
            imageHeight: 533,
            priceVariants: [{ label: 'Bowl', price: 14.0 }],
            availabilityWindows: [{ daysOfWeek: [1, 2, 3, 4, 5], startTime: '11:00', endTime: '14:00' }]
          },
          {
            _id: 'item-3',
            name: 'Grilled Salmon',
            description: 'Lemon herb salmon with vegetables.',
            tags: ['gluten-free'],
            isSoldOut: true,
            priceVariants: [{ label: 'Plate', price: 21.0 }]
          }
        ]
      }
    ]
  },
  coastal: {
    tenant: DEMO_TENANTS.coastal,
    cuisine: 'Seafood',
    hours: ['Daily 11:00-22:00'],
    promotions: [],
    seo: { title: 'Coastal Grill', description: 'Ocean-inspired plates and dockside favorites.' },
    categories: []
  }
};
