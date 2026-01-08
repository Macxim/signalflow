import OpenAI from 'openai';
import { ResearchOutput } from '../types';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function runBlogAgent(
  topic: string,
  audience: string,
  tone: string,
  research: ResearchOutput
) {
  const prompt = `You are a blog content strategist. Create a comprehensive blog outline.

Topic: ${topic}
Audience: ${audience}
Tone: ${tone}

Research Context:
${JSON.stringify(research, null, 2)}

Create a blog post outline with:
- Compelling title optimized for SEO and clicks
- 5-7 main sections
- Each section should have 3-4 key points to cover
- Logical flow that takes reader on a journey
- Mix of education, insights, and actionable takeaways

Return as JSON with this structure:
{
  "title": "The title",
  "outline": [
    {
      "section": "Section name",
      "points": ["point1", "point2", "point3"]
    }
  ]
}

Only return the JSON, no other text.`;

  const response = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      {
        role: 'system',
        content: 'You are an expert blog content strategist. Return only valid JSON.',
      },
      {
        role: 'user',
        content: prompt,
      },
    ],
    temperature: 0.7,
    response_format: { type: 'json_object' },
  });

  const content = response.choices[0].message.content;
  return JSON.parse(content || '{}');
}