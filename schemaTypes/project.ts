import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'project',
  title: 'Automation Projects',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Project Title',
      type: 'string',
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
    }),
    defineField({
      name: 'impact',
      title: 'Impact Metrics',
      type: 'object',
      fields: [
        {name: 'timeSaved', type: 'string', title: 'Time Saved (Per Week)'},
        {name: 'moneySaved', type: 'string', title: 'Cost Reduced'},
        {name: 'efficiency', type: 'number', title: 'Efficiency Increase (%)'},
      ],
    }),
    defineField({
      name: 'mainImage',
      title: 'Cover Image',
      type: 'image',
      options: {hotspot: true},
    }),
    defineField({
      name: 'workflowImage',
      title: 'n8n Workflow Screenshot',
      type: 'image',
    }),
    defineField({
      name: 'demoVideoUrl',
      title: 'Demo Video URL',
      type: 'url',
    }),
    defineField({
      name: 'description',
      title: 'Project Details',
      type: 'array',
      of: [{type: 'block'}],
    }),
    defineField({
      name: 'techStack',
      title: 'Tech Stack Used',
      type: 'array',
      of: [{type: 'reference', to: {type: 'tool'}}],
    }),
    defineField({
      name: 'projectLink',
      title: 'Live Project / Github Link',
      type: 'url',
    }),
    
    defineField({
      name: 'isFeatured',
      title: 'Feature in Carousel?',
      type: 'boolean',
      description: 'Toggle this ON to show this project in the Home Page 3D Carousel.',
      initialValue: false,
    }),
  ],
})
