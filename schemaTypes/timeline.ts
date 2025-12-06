import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'timeline',
  title: 'Experience & Education',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Job Title / Degree', type: 'string' }),
    defineField({ name: 'company', title: 'Company / Institute', type: 'string' }),
    defineField({ name: 'startDate', title: 'Start Date', type: 'date' }),
    defineField({ name: 'endDate', title: 'End Date', type: 'date', description: 'Leave empty for "Present"' }),
    defineField({ name: 'isEducation', title: 'Is this Education?', type: 'boolean', initialValue: false }),
    defineField({ name: 'description', title: 'Description', type: 'text' }),
  ],
})