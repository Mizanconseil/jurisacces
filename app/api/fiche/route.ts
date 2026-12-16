import Anthropic from '@anthropic-ai/sdk';
import { SYSTEM_PROMPTS } from '@/lib/prompts';

const client = new Anthropic();

export async function POST(request: Request) {
  const { matiere, chapitre, niveau } = await request.json() as {
    matiere: string; chapitre: string; niveau: string;
  };

  try {
    const response = await client.messages.create({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 4096,
      system: SYSTEM_PROMPTS.fiche,
      messages: [{
        role: 'user',
        content: `Matière : ${matiere}\nChapitre : ${chapitre}\nNiveau : ${niveau}\n\nJSON uniquement.`,
      }],
    });

    const raw = response.content[0].type === 'text' ? response.content[0].text : '';
    const jsonMatch = raw.match(/```json\s*([\s\S]*?)\s*```/) ?? raw.match(/\{[\s\S]*\}/);
    const jsonStr = jsonMatch ? jsonMatch[0].replace(/^```json\s*/, '').replace(/\s*```$/, '') : raw;

    try {
      return Response.json(JSON.parse(jsonStr));
    } catch {
      return Response.json({ error: 'Format JSON invalide.' }, { status: 500 });
    }
  } catch (err) {
    console.error('fiche route error:', err);
    return Response.json({ error: 'Erreur de génération.' }, { status: 500 });
  }
}
