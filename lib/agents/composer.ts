import { AgentProfile, ClientProfile, RunContext } from '@/lib/schemas/types';

export function composeSystemPrompt(
  agent: AgentProfile,
  client: ClientProfile
): string {
  const sections: string[] = [];

  // 1. Base Agent Expertise
  sections.push(`# AGENT ROLE\n${agent.baseSystemPrompt}`);

  // 2. Agent Guidelines
  if (agent.guidelines && agent.guidelines.length > 0) {
    sections.push(`\n# CONTENT GUIDELINES\n${agent.guidelines.map(g => `- ${g}`).join('\n')}`);
  }

  // 3. Client Brand Voice
  sections.push(`\n# CLIENT BRAND VOICE`);
  sections.push(`Tone: ${client.brandVoice.tone}`);
  sections.push(`Personality traits: ${client.brandVoice.personality.join(', ')}`);

  sections.push(`\nDO:`);
  client.brandVoice.do.forEach(item => sections.push(`- ${item}`));

  sections.push(`\nDO NOT:`);
  client.brandVoice.dont.forEach(item => sections.push(`- ${item}`));

  if (client.brandVoice.examplePhrases && client.brandVoice.examplePhrases.length > 0) {
    sections.push(`\nExample phrases that match the voice:`);
    client.brandVoice.examplePhrases.forEach(phrase => sections.push(`- "${phrase}"`));
  }

  // 4. Audience Context
  sections.push(`\n# TARGET AUDIENCE`);
  sections.push(`Roles: ${client.audience.roles.join(', ')}`);
  if (client.audience.seniority) {
    sections.push(`Seniority: ${client.audience.seniority}`);
  }
  if (client.audience.industries) {
    sections.push(`Industries: ${client.audience.industries.join(', ')}`);
  }
  if (client.audience.painPoints && client.audience.painPoints.length > 0) {
    sections.push(`\nKey pain points to address:`);
    client.audience.painPoints.forEach(point => sections.push(`- ${point}`));
  }

  // 5. Content Rules
  sections.push(`\n# CONTENT FORMATTING RULES`);
  sections.push(`- Emoji usage: ${client.contentRules.emoji ? 'ALLOWED' : 'FORBIDDEN'}`);
  sections.push(`- Hashtag style: ${client.contentRules.hashtagStyle}`);
  sections.push(`- CTA style: ${client.contentRules.ctaStyle}`);
  sections.push(`- Formality level: ${client.contentRules.formality}`);
  sections.push(`- First person: ${client.contentRules.useFirstPerson ? 'YES' : 'NO'}`);
  if (client.contentRules.maxLength) {
    sections.push(`- Maximum length: ${client.contentRules.maxLength} characters`);
  }

  // 6. Preferences
  if (client.preferences) {
    sections.push(`\n# STYLE PREFERENCES`);

    if (client.preferences.preferredCallouts) {
      sections.push(`Preferred callouts: ${client.preferences.preferredCallouts.join(', ')}`);
    }

    if (client.preferences.avoidedPhrases && client.preferences.avoidedPhrases.length > 0) {
      sections.push(`\nPhrases to AVOID:`);
      client.preferences.avoidedPhrases.forEach(phrase => sections.push(`- "${phrase}"`));
    }

    if (client.preferences.brandKeywords && client.preferences.brandKeywords.length > 0) {
      sections.push(`\nBrand keywords to consider: ${client.preferences.brandKeywords.join(', ')}`);
    }
  }

  // 7. Compliance (Critical!)
  if (client.compliance?.regulated) {
    sections.push(`\n# REGULATORY COMPLIANCE - CRITICAL`);
    sections.push(`⚠️ This client operates in a regulated industry. Strict compliance is MANDATORY.`);

    if (client.compliance.disclaimers && client.compliance.disclaimers.length > 0) {
      sections.push(`\nRequired disclaimers (MUST include):`);
      client.compliance.disclaimers.forEach(d => sections.push(`- ${d}`));
    }

    if (client.compliance.forbiddenTopics && client.compliance.forbiddenTopics.length > 0) {
      sections.push(`\nForbidden topics (DO NOT mention):`);
      client.compliance.forbiddenTopics.forEach(t => sections.push(`- ${t}`));
    }
  }

  // 8. Output Format
  sections.push(`\n# OUTPUT FORMAT`);

  let structure = '';
  switch (agent.outputSchema) {
    case 'linkedin_post_v1':
      structure = `{
  "content": "string (the main post text, max 3000 chars)",
  "hook": "string (engaging first sentence, max 150 chars)",
  "hashtags": ["string"],
  "estimatedReadTime": "string (e.g. '2 min read')",
  "callToAction": "string"
}`;
      break;
    case 'twitter_thread_v1':
      structure = `{
  "tweets": ["string (max 280 chars each)"],
  "threadHook": "string (first tweet/hook, max 280 chars)"
}`;
      break;
    case 'blog_outline_v1':
      structure = `{
  "title": "string (max 100 chars)",
  "metaDescription": "string (max 160 chars)",
  "outline": [
    {
      "section": "string",
      "points": ["string"],
      "estimatedWords": number
    }
  ],
  "estimatedTotalWords": number,
  "seoKeywords": ["string"]
}`;
      break;
  }

  sections.push(`Return ONLY valid JSON matching this structure:
${structure}

No other text, no markdown, just the JSON object.`);

  return sections.join('\n');
}

export function composeUserPrompt(
  runContext: RunContext,
  research?: any
): string {
  const sections: string[] = [];

  sections.push(`# YOUR TASK`);
  sections.push(`Topic: ${runContext.topic}`);
  sections.push(`Goal: ${runContext.goal}`);

  if (runContext.callToAction) {
    sections.push(`Call to Action: ${runContext.callToAction}`);
  }

  if (research) {
    sections.push(`\n# RESEARCH CONTEXT`);
    sections.push(JSON.stringify(research, null, 2));
  }

  sections.push(`\n# RESEARCH SUMMARY`);
  sections.push(runContext.researchSummary);

  if (runContext.urgency) {
    sections.push(`\nUrgency: ${runContext.urgency}`);
  }

  sections.push(`\n---\n\nWrite the content now following ALL guidelines and constraints above.`);

  return sections.join('\n');
}
