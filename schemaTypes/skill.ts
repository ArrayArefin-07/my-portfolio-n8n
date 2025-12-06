import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'skill',
  title: 'Skills',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Skill Name', type: 'string' }), // e.g., "Python"
    defineField({ name: 'icon', title: 'Logo', type: 'image' }),
    defineField({ 
      name: 'category', 
      title: 'Category', 
      type: 'string', 
      options: {
        list: [
          { title: 'Frontend', value: 'frontend' },
          { title: 'Backend', value: 'backend' },
          { title: 'Automation', value: 'automation' },
          { title: 'Tools', value: 'tools' },
        ]
      }
    }),
    defineField({ name: 'proficiency', title: 'Proficiency (%)', type: 'number' }),
  ],
})