import OpenAI from 'openai';
import { AgentProfile, ClientProfile, RunContext } from '@/lib/schemas/types';
import { OutputSchemas } from '@/lib/schemas/outputs';
import { composeSystemPrompt, composeUserPrompt } from './composer';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function executeAgent<T>({
  agent,
  client,
  runContext,
  research,
}: {
  agent: AgentProfile;
  client: ClientProfile;
  runContext: RunContext;
  research?: any;
}): Promise<{ success: true; data: T } | { success: false; error: string }> {
  let content: string | null = null;
  try {
    const systemPrompt = composeSystemPrompt(agent, client);
    const userPrompt = composeUserPrompt(runContext, research);

    console.log('🤖 Executing agent:', agent.id);
    console.log('👤 Client profile:', client.id);

    // Log the prompt for debugging
    // console.log('--- SYSTEM PROMPT ---\n', systemPrompt);

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      temperature: 0.7,
      response_format: { type: 'json_object' },
    });

    content = response.choices[0].message.content;
    if (!content) {
      return { success: false, error: 'Empty response from AI' };
    }

    const parsed = JSON.parse(content);

    // Validate against schema
    const schema = OutputSchemas[agent.outputSchema as keyof typeof OutputSchemas];
    if (!schema) {
      return { success: false, error: `Schema ${agent.outputSchema} not found` };
    }

    const validated = schema.parse(parsed);

    return { success: true, data: validated as T };
  } catch (error) {
    console.error('Agent execution error:', error);
    if (error instanceof Error && error.name === 'ZodError') {
      console.log('❌ Validation failed for content:', content);
    }
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}
