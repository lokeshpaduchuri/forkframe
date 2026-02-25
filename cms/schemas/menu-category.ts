import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'menuCategory',
  type: 'document',
  fields: [
    defineField({ name: 'restaurant', type: 'reference', to: [{ type: 'restaurant' }], validation: (Rule) => Rule.required() }),
    defineField({ name: 'title', type: 'string', validation: (Rule) => Rule.required() }),
    defineField({ name: 'sortOrder', type: 'number', initialValue: 100 }),
    defineField({
      name: 'availabilityWindows',
      type: 'array',
      of: [{ type: 'object', fields: [defineField({ name: 'daysOfWeek', type: 'array', of: [{ type: 'number' }] }), defineField({ name: 'startTime', type: 'string' }), defineField({ name: 'endTime', type: 'string' })] }]
    })
  ]
});
