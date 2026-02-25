import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'siteSeo',
  type: 'document',
  fields: [
    defineField({ name: 'restaurant', type: 'reference', to: [{ type: 'restaurant' }], validation: (Rule) => Rule.required() }),
    defineField({ name: 'title', type: 'string' }),
    defineField({ name: 'description', type: 'text' }),
    defineField({ name: 'ogImage', type: 'image' })
  ]
});
