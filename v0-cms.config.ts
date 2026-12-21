import { z } from "zod";
import { defineCollection, defineConfig, fields } from "v0-cms/config";

export default defineConfig({
  collections: {
    flowerOfferings: defineCollection({
      label: "Flower Farm Offerings",
      titleField: "title",
      sortBy: "sortOrder",
      schema: z.object({
        title: z.string().min(1),
        kind: z.enum(["experience", "subscription", "private", "gift"]),
        sortOrder: z.number().default(0),
        eyebrow: fields.textarea(),
        image: fields.image().optional(),
        imageAlt: fields.textarea().optional(),
        note: fields.textarea().optional(),
        price: z.number().optional(),
        status: z.enum(["published", "draft"]).default("published"),
      }),
    }),
    shopProducts: defineCollection({
      label: "Shop Products",
      titleField: "title",
      sortBy: "sortOrder",
      schema: z.object({
        title: z.string().min(1),
        category: z.enum(["subscriptions", "bloom-bucks", "bunches"]),
        sortOrder: z.number().default(0),
        eyebrow: fields.textarea(),
        image: fields.image().optional(),
        imageAlt: fields.textarea().optional(),
        note: fields.textarea().optional(),
        price: z.number().optional(),
        status: z.enum(["published", "draft"]).default("published"),
      }),
    }),
  },
});
