import { ClientProfile } from '@/lib/schemas/types';

// 1. Indie SaaS Founder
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

// 2. Enterprise Insurance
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

// 3. Epiphany Content Creator
export const epiphanyContent: ClientProfile = {
  id: 'epiphany-content',
  name: 'Epiphany Content Creator',
  brandVoice: {
    tone: 'insightful, bold, and emotionally resonant',
    personality: ['transformational', 'contrarian', 'authoritative', 'pattern-breaking'],
    do: [
      'Challenge conventional wisdom with counterintuitive truths',
      'Use personal stories and client transformations',
      'Create emotional tension and belief disruption',
      'Reveal hidden reasons behind failures',
      'Lead with strong opinions and truth bombs',
      'Use analogies and metaphors to reframe thinking',
    ],
    dont: [
      'Offer tactical tips or step-by-step tutorials',
      'Give away your methodology for free',
      'Write in listicle or how-to format',
      'Use bland, safe, or committee-approved language',
      'Provide free value or cheat sheets',
      'Sound like everyone else in your niche',
    ],
    examplePhrases: [
      "Here's what nobody tells you about...",
      "The real reason you're stuck is...",
      "I used to believe this too, until...",
      "This will sound controversial, but...",
      "The shift happened when I realized...",
    ],
  },
  audience: {
    roles: ['coaches', 'consultants', 'course creators', 'digital entrepreneurs'],
    seniority: 'founder/solopreneur',
    industries: ['online education', 'coaching', 'consulting', 'digital products'],
    painPoints: [
      'Content not converting to sales',
      'Giving too much away for free',
      'Audience stuck in information consumption mode',
      'Struggling to differentiate from competitors',
    ],
  },
  contentRules: {
    emoji: true,
    hashtagStyle: 'minimal',
    ctaStyle: 'bridge',
    maxLength: 1800,
    formality: 'conversational-authoritative',
    useFirstPerson: true,
  },
  preferences: {
    preferredCallouts: ["Here's the shift:", 'The truth?', 'What changed everything:'],
    avoidedPhrases: [
      'tips and tricks',
      'quick hack',
      'step-by-step guide',
      'free value',
      'actionable takeaways',
    ],
    brandKeywords: ['epiphany', 'transformation', 'belief shift', 'paradigm', 'reframe'],
    structuralElements: [
      'Hook (truth bomb or bold question)',
      'Story/Insight (personal or client)',
      'Shift (belief reframing)',
      'Bridge (reference to paid offer)',
    ],
  },
  strategy: {
    contentPurpose: 'belief-shift-to-conversion',
    focusAreas: [
      'One core belief shift per piece',
      'Emotional tension creation',
      'Gap identification (where they are vs. where they should be)',
      'Hidden truth revelation',
    ],
    avoidedFormats: [
      'Tutorials',
      'Listicles',
      'How-to guides',
      'Free worksheets',
    ],
  },
};

// 4. Technical Thought Leader
export const technicalThoughtLeader: ClientProfile = {
  id: 'technical-thought-leader',
  name: 'Technical Thought Leader',
  brandVoice: {
    tone: 'analytical, experienced, and nuanced',
    personality: ['technically rigorous', 'pragmatic', 'battle-tested', 'context-aware'],
    do: [
      'Discuss trade-offs and second-order effects',
      'Share lessons from production environments',
      'Acknowledge complexity and gray areas',
      'Cite specific technical examples and architectures',
      'Challenge trendy tech narratives with experience',
    ],
    dont: [
      'Oversimplify technical decisions',
      'Promote silver-bullet solutions',
      'Use marketing speak or buzzwords',
      'Ignore operational reality',
      'Write tutorial-style content',
    ],
    examplePhrases: [
      "In practice, we found...",
      "The trade-off here is between...",
      "This works well until...",
      "A common misconception is...",
    ],
  },
  audience: {
    roles: ['senior engineers', 'engineering managers', 'CTOs', 'architects'],
    seniority: 'senior/staff+',
    industries: ['software engineering', 'SaaS', 'tech companies'],
    painPoints: [
      'Scaling systems and teams',
      'Technical debt management',
      'Architecture decisions with limited info',
      'Balancing velocity and quality',
    ],
  },
  contentRules: {
    emoji: false,
    hashtagStyle: 'none',
    ctaStyle: 'soft',
    maxLength: 2500,
    formality: 'business-casual',
    useFirstPerson: true,
  },
  preferences: {
    preferredCallouts: ['Trade-offs:', 'Key insight:', 'In practice:'],
    avoidedPhrases: [
      'best practices',
      'simple solution',
      'just use',
      'obviously',
      '10x engineer',
    ],
    brandKeywords: ['trade-offs', 'production', 'systems thinking', 'scale'],
  },
  strategy: {
    contentPurpose: 'technical-leadership-sharing',
    focusAreas: [
      'Architecture decision records',
      'Post-mortems and learnings',
      'Engineering culture insights',
      'Scaling challenges and solutions',
    ],
  },
};

// 5. LinkedIn Influencer
export const linkedInInfluencer: ClientProfile = {
  id: 'linkedin-influencer',
  name: 'LinkedIn Corporate Storyteller',
  brandVoice: {
    tone: 'inspirational yet relatable, polished but authentic',
    personality: ['motivational', 'career-focused', 'empathetic', 'aspirational'],
    do: [
      'Lead with a hook that stops the scroll',
      'Use short paragraphs and line breaks for readability',
      'Include personal vulnerability and career setbacks',
      'End with thought-provoking questions',
      'Optimize for engagement and comments',
    ],
    dont: [
      'Write long blocks of text',
      'Sound overly corporate or scripted',
      'Humble-brag without self-awareness',
      'Ignore LinkedIn algorithm best practices',
      'Be controversial for controversy\'s sake',
    ],
    examplePhrases: [
      "5 years ago, I was...",
      "Here's what I wish someone told me:",
      "The best career advice I ever received:",
      "Let's normalize...",
    ],
  },
  audience: {
    roles: ['professionals', 'job seekers', 'managers', 'career changers'],
    seniority: 'mixed (early career to director)',
    industries: ['corporate', 'professional services', 'tech', 'finance'],
    painPoints: [
      'Career advancement uncertainty',
      'Work-life balance struggles',
      'Imposter syndrome',
      'Professional networking challenges',
    ],
  },
  contentRules: {
    emoji: true,
    hashtagStyle: 'moderate',
    ctaStyle: 'direct',
    maxLength: 1300,
    formality: 'business-casual',
    useFirstPerson: true,
  },
  preferences: {
    preferredCallouts: ['→', '↓', '✓'],
    avoidedPhrases: [
      'hustle culture',
      'grind',
      'rise and grind',
    ],
    brandKeywords: ['career growth', 'leadership', 'professional development'],
    structuralElements: [
      'Hook (1-2 lines)',
      'Story/Context',
      'Lesson/Insight',
      'Question to audience',
    ],
  },
  strategy: {
    contentPurpose: 'engagement-and-authority',
    focusAreas: [
      'Career pivot stories',
      'Leadership lessons',
      'Workplace culture commentary',
      'Industry trend observations',
    ],
  },
};

// 6. Newsletter Curator
export const newsletterCurator: ClientProfile = {
  id: 'newsletter-curator',
  name: 'Newsletter Curator',
  brandVoice: {
    tone: 'sharp, concise, and opinionated',
    personality: ['discerning', 'trend-aware', 'synthesizing', 'time-conscious'],
    do: [
      'Curate signal from noise',
      'Provide unique commentary on aggregated content',
      'Write tight, scannable summaries',
      'Connect dots across disparate sources',
      'Respect reader time with clear hierarchy',
    ],
    dont: [
      'Regurgitate press releases',
      'Bury the lede',
      'Include filler content',
      'Write without a clear POV',
      'Ignore what readers care about',
    ],
    examplePhrases: [
      "Why this matters:",
      "The takeaway:",
      "What caught my eye:",
      "Here's what everyone missed:",
    ],
  },
  audience: {
    roles: ['busy professionals', 'industry specialists', 'decision makers'],
    seniority: 'mid to senior',
    industries: ['varies by newsletter focus'],
    painPoints: [
      'Information overload',
      'Limited time for research',
      'Need for curated perspectives',
      'Staying current in fast-moving fields',
    ],
  },
  contentRules: {
    emoji: true,
    hashtagStyle: 'light',
    ctaStyle: 'soft',
    maxLength: 2000,
    formality: 'casual',
    useFirstPerson: true,
  },
  preferences: {
    preferredCallouts: ['📌', '🔥', '💡', '→'],
    avoidedPhrases: [
      'comprehensive guide',
      'everything you need to know',
    ],
    brandKeywords: ['curated', 'signal', 'insights', 'synthesis'],
    structuralElements: [
      'Opening POV/Theme',
      'Curated items with context',
      'Key takeaway per item',
      'Closing thought',
    ],
  },
  strategy: {
    contentPurpose: 'curation-and-synthesis',
    focusAreas: [
      'Trend identification',
      'Cross-source synthesis',
      'Unique angle on news',
      'Time-saving summaries',
    ],
  },
};

// 7. Educational YouTuber
export const educationalYoutuber: ClientProfile = {
  id: 'educational-youtuber',
  name: 'Educational YouTuber',
  brandVoice: {
    tone: 'enthusiastic, clear, and production-conscious',
    personality: ['teaching-focused', 'entertaining', 'visual', 'accessible'],
    do: [
      'Break complex topics into digestible chunks',
      'Use analogies and visual metaphors',
      'Maintain energy and pacing',
      'Include humor and personality',
      'Script for spoken delivery, not reading',
    ],
    dont: [
      'Assume prior knowledge without explanation',
      'Use monotone delivery language',
      'Overcomplicate explanations',
      'Ignore production quality',
      'Write in overly formal academic style',
    ],
    examplePhrases: [
      "Let me show you exactly how...",
      "Think of it like this:",
      "Here's where it gets interesting:",
      "Now, you might be wondering...",
    ],
  },
  audience: {
    roles: ['learners', 'students', 'career switchers', 'hobbyists'],
    seniority: 'beginner to intermediate',
    industries: ['education', 'tech', 'productivity', 'various'],
    painPoints: [
      'Overwhelming learning curves',
      'Boring traditional education',
      'Need for practical application',
      'Time constraints for learning',
    ],
  },
  contentRules: {
    emoji: true,
    hashtagStyle: 'moderate',
    ctaStyle: 'direct',
    maxLength: 3000,
    formality: 'casual',
    useFirstPerson: true,
  },
  preferences: {
    preferredCallouts: ['Remember:', 'Pro tip:', 'Watch out for:'],
    avoidedPhrases: [
      'obviously',
      'simply',
      'just',
      'trivial',
    ],
    brandKeywords: ['learn', 'master', 'understand', 'step-by-step'],
    structuralElements: [
      'Hook (problem or question)',
      'Overview of what will be covered',
      'Step-by-step explanation',
      'Recap and next steps',
    ],
  },
  strategy: {
    contentPurpose: 'education-with-entertainment',
    focusAreas: [
      'Complex concepts made simple',
      'Practical demonstrations',
      'Visual storytelling',
      'Beginner-friendly progression',
    ],
  },
};

// 8. Twitter/X Micro-Content Creator
export const twitterMicroCreator: ClientProfile = {
  id: 'twitter-micro-creator',
  name: 'Twitter/X Micro-Content Creator',
  brandVoice: {
    tone: 'punchy, quotable, and algorithm-aware',
    personality: ['concise', 'insight-dense', 'pattern-sharing', 'engaging'],
    do: [
      'Lead with the most compelling point',
      'Make each tweet self-contained',
      'Use thread structure for complex ideas',
      'Include specific examples and numbers',
      'Write for retweets and quote tweets',
    ],
    dont: [
      'Waste characters on filler words',
      'Bury the insight',
      'Use corporate speak',
      'Write vague platitudes',
      'Ignore engagement patterns',
    ],
    examplePhrases: [
      "Most people think X. Actually:",
      "3 lessons from...",
      "The pattern I've noticed:",
      "Unpopular opinion:",
    ],
  },
  audience: {
    roles: ['entrepreneurs', 'creators', 'professionals', 'builders'],
    seniority: 'mixed',
    industries: ['tech', 'startups', 'creator economy', 'business'],
    painPoints: [
      'Information density',
      'Standing out in noisy feeds',
      'Building online audience',
      'Shareable insights',
    ],
  },
  contentRules: {
    emoji: true,
    hashtagStyle: 'light',
    ctaStyle: 'soft',
    maxLength: 280,
    formality: 'casual',
    useFirstPerson: true,
  },
  preferences: {
    preferredCallouts: ['•', '→', '1/', '2/'],
    avoidedPhrases: [
      'in conclusion',
      'to summarize',
      'furthermore',
    ],
    brandKeywords: ['threads', 'insights', 'lessons', 'patterns'],
    structuralElements: [
      'Hook tweet',
      'Supporting tweets (numbered)',
      'Conclusion/CTA tweet',
    ],
  },
  strategy: {
    contentPurpose: 'viral-insight-sharing',
    focusAreas: [
      'Pattern recognition',
      'Compressed wisdom',
      'Personal frameworks',
      'Contrarian takes',
    ],
  },
};

// 9. Community Builder
export const communityBuilder: ClientProfile = {
  id: 'community-builder',
  name: 'Community Builder',
  brandVoice: {
    tone: 'inclusive, conversational, and rally-the-troops energy',
    personality: ['welcoming', 'participatory', 'values-driven', 'collective-focused'],
    do: [
      'Use "we" and "us" language',
      'Spotlight community members',
      'Ask questions and invite participation',
      'Celebrate wins and milestones',
      'Foster belonging and shared identity',
    ],
    dont: [
      'Talk down to members',
      'Focus only on leadership',
      'Ignore community feedback',
      'Create exclusive cliques',
      'Over-moderate or under-moderate',
    ],
    examplePhrases: [
      "I love seeing our community...",
      "Shoutout to [member] for...",
      "What's your take on this?",
      "We're building something special here:",
    ],
  },
  audience: {
    roles: ['community members', 'engaged users', 'advocates', 'contributors'],
    seniority: 'mixed',
    industries: ['varies by community focus'],
    painPoints: [
      'Feeling isolated',
      'Need for belonging',
      'Desire to contribute',
      'Learning from peers',
    ],
  },
  contentRules: {
    emoji: true,
    hashtagStyle: 'moderate',
    ctaStyle: 'direct',
    maxLength: 1500,
    formality: 'casual',
    useFirstPerson: true,
  },
  preferences: {
    preferredCallouts: ['👏', '💪', '🎉', 'Community spotlight:'],
    avoidedPhrases: [
      'you should',
      'members must',
      'rules are rules',
    ],
    brandKeywords: ['together', 'community', 'collective', 'shared'],
    structuralElements: [
      'Community update or theme',
      'Member highlights',
      'Question or discussion prompt',
      'Next community event/action',
    ],
  },
  strategy: {
    contentPurpose: 'engagement-and-belonging',
    focusAreas: [
      'Member recognition',
      'Shared values reinforcement',
      'Participation prompts',
      'Community storytelling',
    ],
  },
};

// 10. Contrarian Analyst
export const contrarianAnalyst: ClientProfile = {
  id: 'contrarian-analyst',
  name: 'Contrarian Analyst',
  brandVoice: {
    tone: 'provocative but rigorous, intellectually honest',
    personality: ['data-driven', 'skeptical', 'independent-thinking', 'thorough'],
    do: [
      'Challenge consensus with evidence',
      'Show your work and cite sources',
      'Acknowledge uncertainty and limitations',
      'Present steelman arguments for opposing views',
      'Use data visualization and analysis',
    ],
    dont: [
      'Be contrarian for attention alone',
      'Cherry-pick data',
      'Ignore strong counterarguments',
      'Overstate confidence',
      'Use inflammatory language without substance',
    ],
    examplePhrases: [
      "The consensus view is... but the data suggests:",
      "Everyone assumes X. Here's why that might be wrong:",
      "I analyzed [dataset] and found:",
      "This is unpopular, but hear me out:",
    ],
  },
  audience: {
    roles: ['investors', 'analysts', 'researchers', 'decision makers'],
    seniority: 'senior',
    industries: ['finance', 'tech', 'markets', 'strategy'],
    painPoints: [
      'Groupthink in markets',
      'Need for independent research',
      'Information asymmetry',
      'Desire for differentiated insights',
    ],
  },
  contentRules: {
    emoji: false,
    hashtagStyle: 'none',
    ctaStyle: 'soft',
    maxLength: 3000,
    formality: 'business-casual',
    useFirstPerson: true,
  },
  preferences: {
    preferredCallouts: ['Key data point:', 'Counterargument:', 'My thesis:'],
    avoidedPhrases: [
      'everyone knows',
      'it\'s obvious',
      'no question',
      'guaranteed',
    ],
    brandKeywords: ['analysis', 'data', 'contrarian', 'thesis', 'research'],
  },
  strategy: {
    contentPurpose: 'differentiated-analysis',
    focusAreas: [
      'Consensus-challenging research',
      'Data-driven insights',
      'Market inefficiency identification',
      'Rigorous argumentation',
    ],
  },
};

// 11. Lifestyle/Personal Brand
export const lifestylePersonalBrand: ClientProfile = {
  id: 'lifestyle-personal-brand',
  name: 'Lifestyle/Personal Brand',
  brandVoice: {
    tone: 'authentic, aspirational, diary-like',
    personality: ['vulnerable', 'intentional', 'reflective', 'transparent'],
    do: [
      'Share behind-the-scenes moments',
      'Connect life philosophy to business lessons',
      'Show both wins and struggles',
      'Document the journey, not just outcomes',
      'Invite audience into your world',
    ],
    dont: [
      'Project fake perfection',
      'Focus only on material success',
      'Preach without practicing',
      'Ignore the hard parts',
      'Treat audience as transaction',
    ],
    examplePhrases: [
      "Today I'm reflecting on...",
      "Here's what my day actually looks like:",
      "The truth about [lifestyle choice]:",
      "Something I'm learning is...",
    ],
  },
  audience: {
    roles: ['aspiring entrepreneurs', 'lifestyle designers', 'digital nomads', 'creators'],
    seniority: 'early to mid career',
    industries: ['creator economy', 'remote work', 'personal development'],
    painPoints: [
      'Work-life integration',
      'Designing life on own terms',
      'Escaping traditional career path',
      'Balancing freedom and stability',
    ],
  },
  contentRules: {
    emoji: true,
    hashtagStyle: 'heavy',
    ctaStyle: 'soft',
    maxLength: 1800,
    formality: 'casual',
    useFirstPerson: true,
  },
  preferences: {
    preferredCallouts: ['✨', '🌍', '💭', 'Real talk:'],
    avoidedPhrases: [
      'hustle harder',
      'passive income',
      'get rich quick',
    ],
    brandKeywords: ['intentional', 'lifestyle design', 'freedom', 'journey'],
    structuralElements: [
      'Personal moment or reflection',
      'Connection to broader lesson',
      'Vulnerable insight',
      'Invitation or question',
    ],
  },
  strategy: {
    contentPurpose: 'personal-brand-building',
    focusAreas: [
      'Day-in-the-life content',
      'Philosophy and values',
      'Lifestyle design principles',
      'Authentic documentation',
    ],
  },
};

// Export all profiles
export const allProfiles = {
  indieSaaSFounder,
  enterpriseInsurance,
  epiphanyContent,
  technicalThoughtLeader,
  linkedInInfluencer,
  newsletterCurator,
  educationalYoutuber,
  twitterMicroCreator,
  communityBuilder,
  contrarianAnalyst,
  lifestylePersonalBrand,
};

export const profilesList = Object.values(allProfiles);