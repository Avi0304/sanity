import { defineField, defineType } from "sanity";

export default defineType({
  name: "choiceSection",
  title: "Choice Section",
  type: "document",
  fields: [
    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
      description: "Main heading of the section",
    }),
    defineField({
      name: "subHeading",
      title: "Sub Heading",
      type: "string",
      description: "Sub heading of the section",
    }),
    defineField({
      name: "buttonText",
      title: "Button Text",
      type: "string",
      initialValue: "Start investing",
    }),
    defineField({
      name: "buttonLink",
      title: "Button Link",
      type: "string", 
      description: "Relative or absolute link for the button (e.g. /pricing or https://example.com)",
    }),
    defineField({
      name: "products",
      title: "Products",
      type: "array",
      of: [
        {
          type: "object",
          name: "product",
          fields: [
            defineField({
              name: "title",
              title: "Title",
              type: "string",
            }),
            defineField({
              name: "href",
              title: "Link",
              type: "string", 
              description: "Relative or absolute link for this product",
            }),
            defineField({
              name: "img",
              title: "Image",
              type: "image",
              options: { hotspot: true },
            }),
            defineField({
              name: "imgAlt",
              title: "Alt Text",
              type: "string",
            }),
          ],
        },
      ],
    }),
  ],
});
