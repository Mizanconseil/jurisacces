import Anthropic from '@anthropic-ai/sdk';
import { SYSTEM_PROMPTS } from '@/lib/prompts';

const client = new Anthropic();

type ExerciceType = 'cas-pratique' | 'qcm' | 'commentaire-arret' | 'dissertation' | 'note-synthese';
type Action = 'generate' | 'correct';

function getSystemPrompt(type: ExerciceType): string {
  switch (type) {
    case 'cas-pratique': return SYSTEM_PROMPTS.casPratique;
    case 'commentaire-arret': return SYSTEM_PROMPTS.commentaireArret;
    case 'dissertation': return SYSTEM_PROMPTS.dissertation;
    case 'note-synthese': return SYSTEM_PROMPTS.noteSynthese;
    case 'qcm': return SYSTEM_PROMPTS.qcm;
    default: return SYSTEM_PROMPTS.casPratique;
  }
}

function getGeneratePrompt(type: ExerciceType, subject?: string): string {
  const subjectStr = subject ? ` sur le thème : ${subject}` : '';
  switch (type) {
    case 'cas-pratique':
      return `Génère un cas pratique de niveau Master 1${subjectStr}. L'énoncé doit contenir des faits précis, identifier les parties, et poser 2-3 questions juridiques claires. Inclus la ou les matière(s) applicable(s).`;
    case 'qcm':
      return `Génère un QCM de 5 questions de niveau L3/M1${subjectStr}. Respecte le format JSON demandé avec les 4 options, la bonne réponse, l'explication et la source.`;
    case 'commentaire-arret':
      return `Fournis un arrêt à commenter${subjectStr}. Donne la référence, les faits, la procédure, les moyens du demandeur et le dispositif de la décision. L'arrêt doit présenter un problème de droit intéressant.`;
    case 'dissertation':
      return `Propose un sujet de dissertation juridique${subjectStr} avec : l'intitulé du sujet, les enjeux principaux, les axes de réflexion possibles, et les notions-clés à définir.`;
    case 'note-synthese':
      return `Crée un dossier documentaire de 3 documents (un extrait législatif, un article de doctrine synthétique, un extrait de jurisprudence)${subjectStr}. Donne ensuite la consigne de note de synthèse.`;
    default:
      return `Génère un exercice de droit${subjectStr}.`;
  }
}

function getCorrectionPrompt(type: ExerciceType, enonce: string, reponse: string): string {
  return `ÉNONCÉ :
${enonce}

RÉPONSE DE L'ÉTUDIANT :
${reponse}

Évalue cette réponse selon les critères de ta grille d'évaluation. Pour chaque critère, donne :
- La note obtenue / la note maximale
- Un commentaire précis (ce qui est juste, ce qui manque, les erreurs)
- Les références manquantes avec les sources exactes

Termine par la note totale /20 et un commentaire de synthèse avec les 3 axes de progression prioritaires.`;
}

export async function POST(request: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return new Response(
      JSON.stringify({ error: 'ANTHROPIC_API_KEY non configurée.' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }

  const body = await request.json() as {
    type: ExerciceType;
    action: Action;
    content?: string;
    enonce?: string;
    subject?: string;
  };

  const { type, action, content, enonce, subject } = body;
  const systemPrompt = getSystemPrompt(type);

  let userMessage: string;
  if (action === 'generate') {
    userMessage = getGeneratePrompt(type, subject);
  } else {
    userMessage = getCorrectionPrompt(type, enonce || '', content || '');
  }

  const message = await client.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 3000,
    system: systemPrompt,
    messages: [{ role: 'user', content: userMessage }],
  });

  const text = message.content[0].type === 'text' ? message.content[0].text : '';

  if (type === 'qcm' && action === 'generate') {
    try {
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return new Response(jsonMatch[0], {
          headers: { 'Content-Type': 'application/json' },
        });
      }
    } catch {}
  }

  return new Response(JSON.stringify({ content: text }), {
    headers: { 'Content-Type': 'application/json' },
  });
}
