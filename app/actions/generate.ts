'use server';

import { runResearchAgent } from '@/lib/agents/research';
import { runLinkedInAgent } from '@/lib/agents/linkedin';
import { runTwitterAgent } from '@/lib/agents/twitter';
import { runBlogAgent } from '@/lib/agents/blog';
import { FormData, ResearchOutput } from '@/lib/types';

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
 * Step 2: Generate Content based on Research
 */
export async function generateDrafts(formData: FormData, research: ResearchOutput) {
  try {
    console.log('✍️ Generating content across platforms...');
    const [linkedin, twitter, blog] = await Promise.all([
      runLinkedInAgent(formData.topic, formData.audience, formData.tone, research),
      runTwitterAgent(formData.topic, formData.audience, formData.tone, research),
      runBlogAgent(formData.topic, formData.audience, formData.tone, research),
    ]);

    return {
      success: true,
      data: {
        linkedin,
        twitter,
        blog,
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
  try {
    const researchRes = await performResearch(formData);
    if (!researchRes.success || !researchRes.data) throw new Error(researchRes.error);

    const contentRes = await generateDrafts(formData, researchRes.data);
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