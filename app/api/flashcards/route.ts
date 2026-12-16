import Anthropic from '@anthropic-ai/sdk';
import { SYSTEM_PROMPTS } from '@/lib/prompts';

const client = new Anthropic();

export async function POST(request: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return new Response(
      JSON.stringify({ error: 'ANTHROPIC_API_KEY non configurée.' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }

  const { subject, count = 5 } = await request.json() as {
    subject: string;
    count?: number;
  };

  const message = await client.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 2000,
    system: SYSTEM_PROMPTS.flashcards,
    messages: [
      {
        role: 'user',
        content: `Génère ${count} flashcards sur le sujet : ${subject}. Respecte strictement le format JSON demandé. Chaque carte doit avoir une question précise, une réponse complète avec définition et éléments constitutifs, et une source vérifiable.`,
      },
    ],
  });

  const text = message.content[0].type === 'text' ? message.content[0].text : '{}';

  try {
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return new Response(jsonMatch[0], {
        headers: { 'Content-Type': 'application/json' },
      });
    }
  } catch {}

  return new Response(JSON.stringify({ cards: [] }), {
    headers: { 'Content-Type': 'application/json' },
  });
}
