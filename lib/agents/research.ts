import OpenAI from 'openai';
import { tavily } from '@tavily/core';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const tavilyClient = tavily({ apiKey: process.env.TAVILY_API_KEY });

export async function runResearchAgent(topic: string, audience: string) {
  console.log(`🔍 Searching the web for: ${topic}`);

  // Step 1: Multi-angle Web Search
  let searchContext = "";
  let allResults: any[] = [];

  try {
    const [statsResults, trendsResults, generalResults] = await Promise.all([
      tavilyClient.search(`${topic} statistics data 2024 2025`, {
        maxResults: 3,
        searchDepth: 'advanced',
        includeAnswer: true
      }),
      tavilyClient.search(`${topic} emerging trends 2025`, {
        maxResults: 3,
        searchDepth: 'advanced'
      }),
      tavilyClient.search(`${topic} analysis for ${audience}`, {
        maxResults: 3,
        searchDepth: 'advanced'
      }),
    ]);

    allResults = [
      ...statsResults.results,
      ...trendsResults.results,
      ...generalResults.results
    ];

    // Deduplicate results by URL
    const uniqueUrls = new Set();
    allResults = allResults.filter(result => {
      if (uniqueUrls.has(result.url)) return false;
      uniqueUrls.add(result.url);
      return true;
    });

    // Format context for GPT
    searchContext = allResults
      .slice(0, 10) // Limit to top 10 unique results to avoid token limits
      .map((result: any, i: number) => {
        return `[Source ${i + 1}]: ${result.title}
URL: ${result.url}
Snippet: ${result.content}
---`;
      })
      .join('\n\n');

  } catch (err) {
    console.error("Tavily search failed:", err);
  }

  // Step 2: Ask GPT to analyze the search results
  const prompt = `You are a specialized research analyst. I have gathered multi-angle search results about "${topic}" specifically for an audience of ${audience}.

Here are the aggregated search results:

${searchContext}

Your task is to synthesize this information into a high-value briefing.

Return a valid JSON object with this exact structure:
{
  "keyPoints": [
    "5-7 deep insights derived from the search results (not generic)"
  ],
  "trends": [
    "3 emerging trends with a brief explanation of why they matter"
  ],
  "statistics": [
    "3-4 concrete statistics with numbers, percentages, and their original source mentioned in the text"
  ],
  "sources": [
    "List the 3 most authoritative sources from the provided context (Title + URL)"
  ],
  "lastUpdated": "${new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}"
}

Requirements:
- PRIORITIZE hard data and specific examples over generalities.
- If the search results contain 2024/2025 predictions, highlight them.
- Ensure the 'statistics' array contains actual numbers found in the text.
- Strictly adhere to the JSON format.`;

  const response = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      {
        role: 'system',
        content: 'You are a senior research analyst. Return ONLY valid JSON data.',
      },
      {
        role: 'user',
        content: prompt,
      },
    ],
    temperature: 0.2,
    response_format: { type: 'json_object' },
  });

  const content = response.choices[0].message.content;
  const research = JSON.parse(content || '{}');

  // Add raw search results for UI reference (top 5 most relevant)
  research.rawSources = allResults.slice(0, 5).map((r: any) => ({
    title: r.title,
    url: r.url,
    snippet: r.content.substring(0, 150) + '...',
  }));

  return research;
}