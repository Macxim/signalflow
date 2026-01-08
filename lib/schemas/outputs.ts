import { z } from 'zod';

export const LinkedInPostSchema = z.object({
  content: z.string().max(3000),
  hook: z.string().max(150),
  hashtags: z.array(z.string()).max(5).optional(),
  estimatedReadTime: z.string().optional(),
  callToAction: z.string().optional(),
});

export const TwitterThreadSchema = z.object({
  tweets: z.array(z.string().max(280)).min(1).max(15),
  threadHook: z.string().max(280),
});

export const BlogOutlineSchema = z.object({
  title: z.string().max(100),
  metaDescription: z.string().max(160).optional(),
  outline: z.array(z.object({
    section: z.string(),
    points: z.array(z.string()),
    estimatedWords: z.number().optional(),
  })),
  estimatedTotalWords: z.number().optional(),
  seoKeywords: z.array(z.string()).optional(),
});

export const OutputSchemas = {
  linkedin_post_v1: LinkedInPostSchema,
  twitter_thread_v1: TwitterThreadSchema,
  blog_outline_v1: BlogOutlineSchema,
};

export type OutputSchemaType = keyof typeof OutputSchemas;
