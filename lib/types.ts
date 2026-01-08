export interface FormData {
  topic: string;
  audience: string;
  tone: 'professional' | 'casual' | 'authoritative' | 'conversational';
}

export interface ResearchOutput {
  keyPoints: string[];
  trends: string[];
  statistics: string[];
  sources: string[];
  angles: string[];
  lastUpdated?: string;
  rawSources?: {
    title: string;
    url: string;
    snippet: string;
  }[];
}

export interface ContentBrief {
  coreMessage: string;
  hookOptions: string[];
  cta: string;
  toneGuidelines: string;
}

export interface GeneratedContent {
  research: ResearchOutput;
  linkedin: string;
  twitter: string[];
  blog: {
    title: string;
    outline: {
      section: string;
      points: string[];
    }[];
  };
}