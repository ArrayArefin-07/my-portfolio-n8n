import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'profile',
  title: 'Profile & Hero Info',
  type: 'document',
  fields: [
    defineField({ name: 'fullName', title: 'Full Name', type: 'string' }),
    defineField({ name: 'headline', title: 'Hero Headline', type: 'string', description: 'Ex: Automate Boring. Scale Freedom.' }),
    defineField({ name: 'subline', title: 'Hero Subtext', type: 'text' }),
    defineField({ name: 'profileImage', title: 'Profile Image', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'resumeLink', title: 'Resume PDF Link', type: 'url' }),
    defineField({ 
      name: 'socials', 
      title: 'Social Links', 
      type: 'object',
      fields: [
        { name: 'linkedin', type: 'url' },
        { name: 'github', type: 'url' },
        { name: 'twitter', type: 'url' },
        { name: 'email', type: 'string' },
      ]
    }),
  ],
})