import { defineCollection } from "astro:content";
import { docsLoader } from "@astrojs/starlight/loaders";
import { docsSchema } from "@astrojs/starlight/schema";
import { z } from "astro/zod";
import { docsVersionsLoader } from "starlight-versions/loader";

export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({
      extend: z.object({
        action_group: z.string().optional(),
        trigger_group: z.string().optional(),
        hide_title: z.boolean().optional(),
      }),
    }),
  }),
  versions: defineCollection({
    loader: docsVersionsLoader(),
  }),
};
