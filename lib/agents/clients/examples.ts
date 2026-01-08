import { ClientProfile } from '@/lib/schemas/types';

export const indieSaaSFounder: ClientProfile = {
  id: 'indie-saas-founder',
  name: 'Indie SaaS Founder',

  brandVoice: {
    tone: 'casual, direct, and slightly opinionated',
    personality: ['honest', 'builder-focused', 'practical', 'no-BS'],
    do: [
      'Use first person (I, we)',
      'Share personal learnings and failures',
      'Be specific with numbers and outcomes',
      'Challenge conventional wisdom when warranted',
      'Keep it conversational',
    ],
    dont: [
      'Use corporate buzzwords',
      'Overpromise or hype',
      'Write in third person',
      'Sound like a press release',
      'Use academic or formal language',
    ],
    examplePhrases: [
      "Here's what I learned...",
      "This caught me off guard:",
      "The data showed something unexpected:",
      "I was wrong about...",
    ],
  },

  audience: {
    roles: ['founders', 'indie hackers', 'early-stage builders'],
    seniority: 'founder/senior',
    industries: ['SaaS', 'tech startups', 'bootstrapped companies'],
    painPoints: [
      'Limited resources',
      'Wearing many hats',
      'Need for quick wins',
      'Skeptical of enterprise advice',
    ],
  },

  contentRules: {
    emoji: true,
    hashtagStyle: 'light',
    ctaStyle: 'soft',
    maxLength: 1500,
    formality: 'casual',
    useFirstPerson: true,
  },

  preferences: {
    preferredCallouts: ['→', '•', 'Key insight:'],
    avoidedPhrases: [
      'synergy',
      'leverage',
      'disruptive',
      'game-changer',
      'next-level',
    ],
    brandKeywords: ['builders', 'indie', 'bootstrapped', 'real talk'],
  },
};

export const enterpriseInsurance: ClientProfile = {
  id: 'enterprise-insurance',
  name: 'Enterprise Insurance Company',

  brandVoice: {
    tone: 'professional, reassuring, and authoritative',
    personality: ['trustworthy', 'clear', 'educational', 'risk-aware'],
    do: [
      'Use precise, unambiguous language',
      'Cite data and sources',
      'Explain complex topics simply',
      'Acknowledge limitations and caveats',
      'Sound like an expert, not a salesperson',
    ],
    dont: [
      'Use emojis',
      'Make absolute claims',
      'Use humor or sarcasm',
      'Speculate without data',
      'Oversimplify regulatory topics',
    ],
    examplePhrases: [
      'According to our analysis...',
      'Industry data shows...',
      'It is important to note...',
      'We recommend...',
    ],
  },

  audience: {
    roles: ['risk managers', 'CFOs', 'insurance buyers', 'partners'],
    seniority: 'senior/executive',
    industries: ['insurance', 'financial services', 'enterprise'],
    painPoints: [
      'Regulatory compliance',
      'Risk assessment',
      'Cost optimization',
      'Claims complexity',
    ],
  },

  contentRules: {
    emoji: false,
    hashtagStyle: 'none',
    ctaStyle: 'direct',
    maxLength: 2000,
    formality: 'formal',
    useFirstPerson: false,
  },

  compliance: {
    regulated: true,
    disclaimers: [
      'This content is for informational purposes only.',
      'Consult with a licensed insurance professional.',
    ],
    forbiddenTopics: [
      'Specific policy recommendations',
      'Guaranteed outcomes',
      'Medical advice',
    ],
    requiredReviewers: ['compliance', 'legal'],
  },

  preferences: {
    preferredCallouts: ['Key Considerations:', 'Important:'],
    avoidedPhrases: [
      'guaranteed',
      'always',
      'never',
      'risk-free',
    ],
    brandKeywords: ['data-driven', 'compliance', 'risk management'],
  },
};
