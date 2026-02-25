import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'menuItem',
  type: 'document',
  fields: [
    defineField({ name: 'restaurant', type: 'reference', to: [{ type: 'restaurant' }], validation: (Rule) => Rule.required() }),
    defineField({ name: 'category', type: 'reference', to: [{ type: 'menuCategory' }], validation: (Rule) => Rule.required() }),
    defineField({ name: 'name', type: 'string', validation: (Rule) => Rule.required() }),
    defineField({ name: 'description', type: 'text' }),
    defineField({ name: 'priceVariants', type: 'array', of: [{ type: 'object', fields: [defineField({ name: 'label', type: 'string' }), defineField({ name: 'price', type: 'number' })] }] }),
    defineField({ name: 'tags', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'spiceLevel', type: 'string', options: { list: ['mild', 'medium', 'hot'] } }),
    defineField({ name: 'images', type: 'array', of: [{ type: 'image' }] }),
    defineField({ name: 'isSoldOut', type: 'boolean', initialValue: false }),
    defineField({ name: 'availabilityWindows', type: 'array', of: [{ type: 'object', fields: [defineField({ name: 'daysOfWeek', type: 'array', of: [{ type: 'number' }] }), defineField({ name: 'startTime', type: 'string' }), defineField({ name: 'endTime', type: 'string' })] }] }),
    defineField({ name: 'limitedTimeRange', type: 'object', fields: [defineField({ name: 'startDate', type: 'datetime' }), defineField({ name: 'endDate', type: 'datetime' })] })
  ]
});
