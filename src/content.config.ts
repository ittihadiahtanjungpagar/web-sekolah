import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
export const collections = {
  berita: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/berita' }),
    schema: z.object({ tajuk: z.string(), tarikh: z.coerce.date(), ringkasan: z.string(),
      gambar: z.string().nullish(), keteranganGambar: z.string().nullish(), draf: z.boolean().nullish() }),
  }),
};
