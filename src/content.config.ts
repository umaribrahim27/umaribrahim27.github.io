import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";

// Walkthroughs live in /content/walkthroughs so all copy sits in one folder.
const walkthroughs = defineCollection({
  loader: glob({ pattern: "*.md", base: "./content/walkthroughs" }),
});

export const collections = { walkthroughs };
