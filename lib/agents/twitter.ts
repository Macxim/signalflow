import OpenAI from 'openai';
import { ResearchOutput } from '../types';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function runTwitterAgent(
  topic: string,
  audience: string,
  tone: string,
  research: ResearchOutput
) {
  const prompt = `You are a Twitter/X content strategist. Create a compelling thread.

Topic: ${topic}
Audience: ${audience}
Tone: ${tone}

Research Context:
${JSON.stringify(research, null, 2)}

Create a thread with 5-7 tweets that:
- Tweet 1: Strong hook that stops the scroll
- Tweets 2-5: Build the narrative with insights, data, or story
- Final tweet: Strong CTA or thought-provoking question
- Each tweet under 280 characters
- No hashtags unless absolutely necessary
- Use thread structure effectively (each tweet should work standalone but connect to the narrative)

Return a JSON object with a 'tweets' key containing an array of strings:
{ "tweets": ["tweet 1", "tweet 2", "tweet 3", ...] }

Only return the valid JSON object.`;

  const response = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      {
        role: 'system',
        content: 'You are an expert Twitter content creator. Return a valid JSON object with a "tweets" array.',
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
  const parsed = JSON.parse(content || '{"tweets": []}');

  return parsed.tweets || [];
}