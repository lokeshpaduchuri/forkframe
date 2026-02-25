import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'restaurant',
  title: 'Restaurant',
  type: 'document',
  fields: [
    defineField({ name: 'name', type: 'string', validation: (Rule) => Rule.required() }),
    defineField({ name: 'tenantKey', type: 'string', validation: (Rule) => Rule.required().regex(/^[a-z0-9-]+$/) }),
    defineField({ name: 'domains', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'branding', type: 'text' }),
    defineField({
      name: 'theme',
      type: 'object',
      fields: [
        defineField({ name: 'primary', type: 'string' }),
        defineField({ name: 'secondary', type: 'string' }),
        defineField({ name: 'background', type: 'string' }),
        defineField({ name: 'text', type: 'string' })
      ]
    }),
    defineField({ name: 'hours', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'cuisine', type: 'string' }),
    defineField({ name: 'orderingEnabled', type: 'boolean', initialValue: false }),
    defineField({ name: 'seoDefaults', type: 'text' })
  ]
});
