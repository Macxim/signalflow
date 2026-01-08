import OpenAI from 'openai';
import { ResearchOutput } from '../types';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function runLinkedInAgent(
  topic: string,
  audience: string,
  tone: string,
  research: ResearchOutput
) {
  const prompt = `You are a LinkedIn content specialist. Write a high-performing LinkedIn post.

Topic: ${topic}
Audience: ${audience}
Tone: ${tone}

Research Context:
${JSON.stringify(research, null, 2)}

Requirements:
- Start with a strong hook (question, stat, or bold statement)
- Use short paragraphs with line breaks for readability
- Include bullet points or numbered lists where appropriate
- Add strategic emoji (but don't overdo it)
- End with a conversational CTA that encourages engagement
- Keep it under 300 words
- Write in first or second person

Write the post now:`;

  const response = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      {
        role: 'system',
        content: 'You are an expert LinkedIn content writer who creates engaging, professional posts that drive engagement.',
      },
      {
        role: 'user',
        content: prompt,
      },
    ],
    temperature: 0.8,
    max_tokens: 800,
  });

  return response.choices[0].message.content || '';
}