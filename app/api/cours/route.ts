import Anthropic from '@anthropic-ai/sdk';
import { SYSTEM_PROMPTS } from '@/lib/prompts';

const client = new Anthropic();

export async function POST(request: Request) {
  const { matiere, chapitre, desc, niveau } = await request.json() as {
    matiere: string;
    chapitre: string;
    desc: string;
    niveau: string;
  };

  const userPrompt = `Rédige le cours complet sur : **${chapitre}** (matière : ${matiere})
Sous-titre : ${desc}
Niveau cible : ${niveau}

Rédige un cours exhaustif, au niveau des meilleurs manuels universitaires français (Dalloz Précis, LGDJ Traités, Themis PUF). Cite les articles de loi avec leur numéro exact, les arrêts de référence avec leur date et leur portée. N'invente aucune source.`;

  const stream = client.messages.stream({
    model: 'claude-haiku-4-5-20251001',
    max_tokens: 4096,
    system: SYSTEM_PROMPTS.cours,
    messages: [{ role: 'user', content: userPrompt }],
  });

  const readableStream = new ReadableStream({
    async start(controller) {
      try {
        for await (const chunk of stream) {
          if (
            chunk.type === 'content_block_delta' &&
            chunk.delta.type === 'text_delta'
          ) {
            controller.enqueue(new TextEncoder().encode(chunk.delta.text));
          }
        }
        controller.close();
      } catch (err) {
        controller.error(err);
      }
    },
  });

  return new Response(readableStream, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-cache',
    },
  });
}
