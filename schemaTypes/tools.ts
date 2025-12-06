import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'tool',
  title: 'Tools & Technologies',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Tool Name',
      type: 'string',
      description: 'Example: n8n, OpenAI, Google Sheets',
    }),
    defineField({
      name: 'logo',
      title: 'Tool Logo',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
  ],
})
