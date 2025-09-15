import { defineField, defineType } from "sanity";

export default defineType({
    name: "testimonial",
    title: 'Testimonial',
    type: 'document',
    fields: [
        defineField({
            name: 'heading',
            title: "Heading",
            type: 'string',
        }),
        defineField({
            name: 'feedback',
            title: 'FeedBack',
            type: 'array',
            of: [
                {
                    type: 'object',
                    name: 'feed',
                    fields: [
                        defineField({
                            name: 'author',
                            type: 'string',
                            title: 'Author'
                        }),
                        defineField({
                            name: 'message',
                            title: 'Message',
                            type: 'text'
                        })
                    ]
                }
            ]
        })
    ]
})