import { defineField, defineType } from 'sanity'

export const heroSection = defineType({
  name: 'heroSection',
  title: 'Hero Section',
  type: 'document',
  fields: [
    defineField({
      name: 'mainHeading',
      title: 'Main Heading',
      type: 'string',
      description: 'The large heading text, e.g., "1.3 Cr+ Indians"',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'subHeading',
      title: 'Sub Heading',
      type: 'string',
      description: 'The smaller text below the main heading, e.g., "are investing in their dreams."',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'backgroundImage',
      title: 'Background Image',
      type: 'image',
      description: 'The hero section background image (currently /home.webp)',
    }),
    defineField({
      name: 'carouselImages',
      title: 'Carousel Images',
      type: 'array',
      of: [{ type: 'image' }],
      description: 'Images that appear in the carousel slider (currently /img1.webp, /img2.webp, /img3.webp)',
    }),
    defineField({
      name: 'logoImage',
      title: 'Logo Image',
      type: 'image',
      description: 'The image at bottom right (currently /independence-logo.webp)',
    }),
  ],
})
