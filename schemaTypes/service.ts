import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'service',
  title: 'Services',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Service Title', type: 'string' }), // e.g., "n8n Automation"
    defineField({ name: 'description', title: 'Short Description', type: 'text' }),
    defineField({ name: 'icon', title: 'Icon/Image', type: 'image' }),
  ],
})