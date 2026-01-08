'use server';

import { runResearchAgent } from '@/lib/agents/research';
import { runLinkedInAgent } from '@/lib/agents/linkedin';
import { runTwitterAgent } from '@/lib/agents/twitter';
import { runBlogAgent } from '@/lib/agents/blog';
import { FormData } from '@/lib/types';

export async function generateContent(formData: FormData) {
  try {
    // Step 1: Research
    console.log('🔍 Running research agent...');
    const research = await runResearchAgent(formData.topic, formData.audience);

    // Step 2: Generate content in parallel for speed
    console.log('✍️ Generating content across platforms...');
    const [linkedin, twitter, blog] = await Promise.all([
      runLinkedInAgent(formData.topic, formData.audience, formData.tone, research),
      runTwitterAgent(formData.topic, formData.audience, formData.tone, research),
      runBlogAgent(formData.topic, formData.audience, formData.tone, research),
    ]);

    return {
      success: true,
      data: {
        research,
        linkedin,
        twitter,
        blog,
      },
    };
  } catch (error) {
    console.error('Error generating content:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred',
    };
  }
}