'use server';

import { runResearchAgent } from '@/lib/agents/research';
import { linkedInAgent } from '@/lib/agents/profiles/linkedin';
import { twitterAgent } from '@/lib/agents/profiles/twitter';
import { blogAgent } from '@/lib/agents/profiles/blog';
import { indieSaaSFounder, enterpriseInsurance } from '@/lib/agents/clients/profile-list';
import { executeAgent } from '@/lib/agents/executor';
import { FormData, ResearchOutput } from '@/lib/types';
import { z } from 'zod';
import { LinkedInPostSchema, TwitterThreadSchema, BlogOutlineSchema } from '@/lib/schemas/outputs';

/**
 * Step 1: Perform Deep Research
 */
export async function performResearch(formData: FormData) {
  try {
    console.log('🔍 Running research agent...');
    const research = await runResearchAgent(formData.topic, formData.audience);
    return { success: true, data: research };
  } catch (error) {
    console.error('Research failed:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Research failed'
    };
  }
}

/**
 * Step 2: Generate Content based on Research & Client Profile
 */
export async function generateDrafts(
  formData: FormData,
  research: ResearchOutput,
  clientId: string = 'indie-saas-founder'
) {
  try {
    console.log('✍️ Generating content using Multi-Tenant Engine...');
    console.log(`👤 Active Client Profile: ${clientId}`);

    // Select Client Profile
    const clientProfiles: Record<string, any> = {
      'indie-saas-founder': indieSaaSFounder,
      'enterprise-insurance': enterpriseInsurance,
    };

    const client = clientProfiles[clientId] || indieSaaSFounder;

    // Run Agents in Parallel
    const [linkedinResult, twitterResult, blogResult] = await Promise.all([
      // 1. LinkedIn
      executeAgent<z.infer<typeof LinkedInPostSchema>>({
        agent: linkedInAgent,
        client,
        runContext: {
          topic: formData.topic,
          goal: 'Generate engagement and position as thought leader',
          researchSummary: JSON.stringify(research.keyPoints),
          callToAction: 'What has been your experience?',
        },
        research,
      }),

      // 2. Twitter
      executeAgent<z.infer<typeof TwitterThreadSchema>>({
        agent: twitterAgent,
        client,
        runContext: {
          topic: formData.topic,
          goal: 'Viral engagement and follower growth',
          researchSummary: JSON.stringify(research.keyPoints),
          urgency: 'high',
        },
        research,
      }),

      // 3. Blog
      executeAgent<z.infer<typeof BlogOutlineSchema>>({
        agent: blogAgent,
        client,
        runContext: {
          topic: formData.topic,
          goal: 'SEO traffic and comprehensive education',
          researchSummary: JSON.stringify(research.keyPoints),
        },
        research,
      }),
    ]);

    // Check for failures
    if (!linkedinResult.success) throw new Error(`LinkedIn Agent failed: ${linkedinResult.error}`);
    if (!twitterResult.success) throw new Error(`Twitter Agent failed: ${twitterResult.error}`);
    if (!blogResult.success) throw new Error(`Blog Agent failed: ${blogResult.error}`);

    return {
      success: true,
      data: {
        linkedin: linkedinResult.data.content,
        twitter: twitterResult.data.tweets,
        blog: blogResult.data,
      },
    };
  } catch (error) {
    console.error('Content generation failed:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Content generation failed'
    };
  }
}

/**
 * Full process (legacy support / single-shot)
 */
export async function generateContent(formData: FormData) {
  // Pass default clientId for legacy calls if any
  return await generateContentWithClient(formData, 'indie-saas-founder');
}

export async function generateContentWithClient(formData: FormData, clientId: string) {
   try {
    const researchRes = await performResearch(formData);
    if (!researchRes.success || !researchRes.data) throw new Error(researchRes.error);

    const contentRes = await generateDrafts(formData, researchRes.data, clientId);
    if (!contentRes.success || !contentRes.data) throw new Error(contentRes.error);

    return {
      success: true,
      data: {
        research: researchRes.data,
        ...contentRes.data
      },
    };
  } catch (error) {
    console.error('Full generation failed:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred',
    };
  }
}