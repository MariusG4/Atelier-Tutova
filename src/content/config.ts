import { defineCollection, z } from "astro:content";

const jurnal = defineCollection({
    type: "content",
    schema: z.object({
        title: z.string(),
        description: z.string(),
        date: z.coerce.date(),
        updated: z.coerce.date().optional(),
        author: z.string().default("Atelier Tutova"),
        cover: z.string(),
        coverAlt: z.string().default(""),
        tags: z.array(z.string()).default([]),
        readingTime: z.string().optional(),
        draft: z.boolean().default(false),
    }),
});

export const collections = { jurnal };
