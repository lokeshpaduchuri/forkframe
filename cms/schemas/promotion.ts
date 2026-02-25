import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'promotion',
  type: 'document',
  fields: [
    defineField({ name: 'restaurant', type: 'reference', to: [{ type: 'restaurant' }], validation: (Rule) => Rule.required() }),
    defineField({ name: 'title', type: 'string' }),
    defineField({ name: 'body', type: 'text' }),
    defineField({ name: 'activeRange', type: 'object', fields: [defineField({ name: 'startDate', type: 'datetime' }), defineField({ name: 'endDate', type: 'datetime' })] })
  ]
});
