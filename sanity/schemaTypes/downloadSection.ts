import { defineField, defineType } from "sanity";

export default defineType({
    name: 'downloadSection',
    title: 'Download Section',
    type: 'document',
    fields: [
        defineField({
            name: 'heading',
            title: 'Heading',
            type: 'string'
        }),
        defineField({
            name: 'imgSrc1',
            title: 'Logo 1',
            type: 'image',
            options: { hotspot: true },
        }),
        defineField({
            name: 'imgAlt1',
            title: 'Logo 1',
            type: 'string',
        }),
        defineField({
            name: 'imgSrc2',
            title: 'Logo 2',
            type: 'image',
            options: { hotspot: true },
        }),
        defineField({
            name: 'imgAlt2',
            title: 'Logo 2',
            type: 'string',
        }),
        defineField({
            name: 'imgSrc3',
            title: 'Image',
            type: 'image',
            options: { hotspot: true }
        }),
        defineField({
            name: 'imgAlt3',
            title: 'Logo 3',
            type: 'string',
        }),
    ]
})