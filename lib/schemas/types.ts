import { z } from 'zod';

// Agent Profile Schema
export const AgentProfileSchema = z.object({
  id: z.string(),
  name: z.string(),
  channel: z.enum(['linkedin', 'twitter', 'blog']),
  version: z.string().default('1.0.0'),
  baseSystemPrompt: z.string(),
  outputSchema: z.string(),
  guidelines: z.array(z.string()).optional(),
  capabilities: z.array(z.string()).optional(),
  defaultConstraints: z.object({
    maxLength: z.number().optional(),
    minLength: z.number().optional(),
  }).optional(),
});

export type AgentProfile = z.infer<typeof AgentProfileSchema>;

// Client Profile Schema
export const ClientProfileSchema = z.object({
  id: z.string(),
  name: z.string(),
  brandVoice: z.object({
    tone: z.string(),
    personality: z.array(z.string()),
    do: z.array(z.string()),
    dont: z.array(z.string()),
    examplePhrases: z.array(z.string()).optional(),
  }),
  audience: z.object({
    roles: z.array(z.string()),
    seniority: z.string().optional(),
    industries: z.array(z.string()).optional(),
    painPoints: z.array(z.string()).optional(),
  }),
  contentRules: z.object({
    emoji: z.boolean(),
    hashtagStyle: z.enum(['none', 'minimal', 'light', 'moderate', 'heavy']),
    ctaStyle: z.enum(['none', 'soft', 'bridge', 'direct', 'aggressive']),
    maxLength: z.number().optional(),
    formality: z.enum(['casual', 'conversational-authoritative', 'business-casual', 'formal', 'corporate']),
    useFirstPerson: z.boolean().default(true),
  }),
  compliance: z.object({
    regulated: z.boolean(),
    disclaimers: z.array(z.string()).optional(),
    forbiddenTopics: z.array(z.string()).optional(),
    requiredReviewers: z.array(z.string()).optional(),
  }).optional(),
  preferences: z.object({
    preferredCallouts: z.array(z.string()).optional(),
    avoidedPhrases: z.array(z.string()).optional(),
    brandKeywords: z.array(z.string()).optional(),
    structuralElements: z.array(z.string()).optional(),
  }).optional(),
  strategy: z.object({
    contentPurpose: z.string().optional(),
    focusAreas: z.array(z.string()).optional(),
    avoidedFormats: z.array(z.string()).optional(),
  }).optional(),
});

export type ClientProfile = z.infer<typeof ClientProfileSchema>;

// Run Context Schema
export const RunContextSchema = z.object({
  topic: z.string(),
  goal: z.string(),
  researchSummary: z.string(),
  callToAction: z.string().optional(),
  urgency: z.enum(['low', 'medium', 'high']).optional(),
  targetMetrics: z.object({
    engagement: z.boolean().optional(),
    clicks: z.boolean().optional(),
    shares: z.boolean().optional(),
  }).optional(),
});

export type RunContext = z.infer<typeof RunContextSchema>;