import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

/**
 * Report chapters — HLM-style component map of materials.
 * See EDITORIAL.md and UPGRADE_PLAN.md Phase 0.
 */
const chapters = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/chapters" }),
  schema: z.object({
    /** Stable chapter key (file slug is separate) */
    chapterId: z.string(),
    title: z.string(),
    /** One dense skimmable paragraph — required editorial form */
    takeaways: z.string(),
    /** Sort order in the report (00, 01, …) */
    order: z.number().int().nonnegative(),
    /** Visual stage id for the sticky right panel */
    visual: z.enum([
      "intro",
      "why",
      "definition",
      "structure",
      "defects",
      "process",
      "testing",
      "scale",
      "explorer",
      "family",
      "metals",
      "ceramics",
      "polymers",
      "composites",
      "electronic",
      "energy",
      "extreme",
      "soft",
      "informatics",
      "costs",
      "supply",
      "landscape",
      "sources",
      "placeholder",
    ]),
    status: z.enum(["draft", "review", "published"]).default("draft"),
    /** Short TOC label; defaults to title */
    tocLabel: z.string().optional(),
    summary: z.string().optional(),
    /** Optional figure slots (Phase 3+) — paths under /public */
    figures: z
      .array(
        z.object({
          src: z.string(),
          caption: z.string(),
          license: z.string().optional(),
          credit: z.string().optional(),
        }),
      )
      .optional(),
  }),
});

export const collections = { chapters };
