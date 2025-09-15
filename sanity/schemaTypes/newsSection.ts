import { defineField, defineType } from "sanity";

export default defineType({
    name: "news",
    title: "News",
    type: "document",
    fields: [
        defineField({
            name: 'heading',
            title: 'Heading',
            type: 'string',
            description: 'main heading of new sections'
        }),
        defineField({
            name: 'subHeading',
            title: 'Sub Heading',
            type: 'string',
            description: 'Sub Heading of news sections',
        }),
        defineField({
            name: 'news',
            title: 'News',
            type: 'array',
            of: [
                {
                    type: 'object',
                    name: 'news',
                    fields: [
                        defineField({
                            name: 'title',
                            title: 'news title',
                            type: 'string'
                        }),
                        defineField({
                            name: 'category',
                            title: 'News Category',
                            type: 'string'
                        }),
                        defineField({
                            name: 'imgSrc',
                            title: 'Image',
                            type: 'image',
                            options: { hotspot: true },
                        }),
                        defineField({
                            name: 'imgAlt',
                            title: 'Image Alt',
                            type: 'string'
                        })
                    ]
                }
            ]
        })
    ]
});
