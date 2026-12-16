import Anthropic from '@anthropic-ai/sdk';
import { SYSTEM_PROMPTS } from '@/lib/prompts';

const client = new Anthropic();

export async function POST(request: Request) {
  const { matiere, chapitre, niveau } = await request.json() as {
    matiere: string;
    chapitre: string;
    niveau: string;
  };

  const userPrompt = `Génère le lexique de jurisprudence pour :
Matière : ${matiere}
Chapitre : ${chapitre}
Niveau : ${niveau}

JSON uniquement, aucun texte autour.`;

  try {
    const response = await client.messages.create({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 4096,
      system: SYSTEM_PROMPTS.jurisprudence,
      messages: [{ role: 'user', content: userPrompt }],
    });

    const raw = response.content[0].type === 'text' ? response.content[0].text : '';
    const jsonMatch = raw.match(/```json\s*([\s\S]*?)\s*```/) ?? raw.match(/\{[\s\S]*\}/);
    const jsonStr = jsonMatch ? jsonMatch[0].replace(/^```json\s*/, '').replace(/\s*```$/, '') : raw;

    try {
      const data = JSON.parse(jsonStr);
      return Response.json(data);
    } catch {
      return Response.json({ error: 'Format JSON invalide.' }, { status: 500 });
    }
  } catch (err) {
    console.error('jurisprudence route error:', err);
    return Response.json({ error: 'Erreur de génération.' }, { status: 500 });
  }
}
