import { defineField, defineType } from "sanity";

export default defineType({
  name: "pricingSection",
  title: "Pricing Section",
  type: "document",
  fields: [
    defineField({
      name: "heading",
      title: "Heading",
      type: "text",
      description: "Main heading of the section (supports line breaks)",
    }),
    defineField({
      name: "buttonText",
      title: "Button Text",
      type: "string",
      initialValue: "View Pricing",
    }),
    defineField({
      name: "buttonLink",
      title: "Button Link",
      type: "string",
      description: "Relative or absolute link for the button",
    }),
    defineField({
      name: "note",
      title: "Note",
      type: "string",
      description: "Disclaimer text (e.g., *ZERO AMC...)",
    }),
    defineField({
      name: "pricings",
      title: "Pricing Items",
      type: "array",
      of: [
        {
          type: "object",
          name: "pricing",
          fields: [
            defineField({
              name: "amount",
              title: "Amount",
              type: "string",
            }),
            defineField({
              name: "title",
              title: "Title",
              type: "string",
            }),
            defineField({
              name: "description",
              title: "Description",
              type: "string",
            }),
          ],
        },
      ],
    }),
    defineField({
      name: "calculators",
      title: "Calculator Buttons",
      type: "array",
      of: [
        {
          type: "object",
          name: "calculator",
          fields: [
            defineField({
              name: "title",
              title: "Title",
              type: "string",
            }),
            defineField({
              name: "link",
              title: "Link",
              type: "string",
              description: "Relative or absolute link for this calculator",
            }),
          ],
        },
      ],
    }),
    defineField({
      name: "exploreLink",
      title: "Explore All Calculators Link",
      type: "string",
      description: "Relative or absolute link for 'Explore All Calculators'",
    }),
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      options: { hotspot: true },
      description: "Optional calculator illustration on the right",
    }),
    defineField({
      name: "imageAlt",
      title: "Image Alt Text",
      type: "string",
    }),
  ],
});
