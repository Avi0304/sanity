import { defineField, defineType } from "sanity";

export default defineType({
    name: "featuresSection",
    title: "Feature Section",
    type: 'document',
    fields: [
        defineField({
            name: 'tabs',
            title: 'Tabs',
            type: 'array',
            of: [{
                type: 'object',
                name: 'tab',
                fields: [
                    defineField({
                        name: "id",
                        title: 'Tab ID',
                        type: 'string',
                        description: 'Unique identifier like invest, trade, learn'
                    }),
                    defineField({
                        name: 'label',
                        title: 'Tab Label',
                        type: 'string',
                    }),
                    defineField({
                        name: 'title',
                        title: 'Section Title',
                        type: 'string',
                    }),
                    defineField({
                        name: 'description',
                        title: 'Section Description',
                        type: 'text',
                    }),
                    defineField({
                        name: 'image',
                        title: 'Main Image',
                        type: 'image',
                        options: { hotspot: true }
                    }),
                    defineField({
                        name: 'imageAlt',
                        title: 'image Alt Text',
                        type: 'string',
                    }),
                    defineField({
                        name: "imagePosition",
                        title: "Image Position",
                        type: "string",
                        options: {
                            list: [
                                { title: "Left", value: "left" },
                                { title: "Right", value: "right" },
                            ],
                            layout: "radio",
                        },
                    }),
                    defineField({
                        name: 'features',
                        title: 'Features',
                        type: 'array',
                        of: [
                            {
                                type: "object",
                                name: 'features',
                                fields: [
                                    defineField({
                                        name: 'title',
                                        title: 'Feature Title',
                                        type: 'string'
                                    }),
                                    defineField({
                                        name: 'description',
                                        title: 'Feature Description',
                                        type: 'text',
                                    }),
                                    defineField({
                                        name: 'image',
                                        title: 'Feature Image',
                                        type: 'image',
                                        options: {
                                            hotspot: true
                                        }
                                    }),
                                ]
                            }
                        ]
                    })
                ]
            }]
        }),
        defineField({
            name: 'learnSection',
            title: 'Learn Section',
            type: "object",
            fields: [
                defineField({
                    name: 'title',
                    title: 'Learn Title',
                    type: 'string'
                }),
                defineField({
                    name: 'description',
                    title: 'Learn Description',
                    type: 'text'
                }),
                defineField({
                    name: 'items',
                    title: 'learn items',
                    type: 'array',
                    of: [
                        {
                            type: 'object',
                            name: 'learitems',
                            fields: [
                                defineField({
                                    name: 'title',
                                    title:'Item Title',
                                    type: 'string'
                                }),
                                defineField({
                                    name: 'description',
                                    title: 'Item Description',
                                    type: 'text'
                                }),
                                defineField({
                                    name: 'image',
                                    title: 'Item Image',
                                    type: 'image',
                                    options: {hotspot: true},
                                }),
                                defineField({
                                    name:'link',
                                    title: 'Item Link',
                                    type: 'url'
                                })
                            ]
                        }
                    ]
                })
            ]
        })
    ]
})