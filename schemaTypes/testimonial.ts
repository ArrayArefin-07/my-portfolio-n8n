import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'testimonial',
  title: 'Testimonials',
  type: 'document',
  fields: [
    defineField({ name: 'clientName', title: 'Client Name', type: 'string' }),
    defineField({ name: 'company', title: 'Company/Position', type: 'string' }),
    defineField({ name: 'photo', title: 'Client Photo', type: 'image' }),
    defineField({ name: 'quote', title: 'Feedback Quote', type: 'text' }),
  ],
})