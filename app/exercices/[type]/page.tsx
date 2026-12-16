export const instant = false;

import ExerciceClient from './ExerciceClient';

export default async function ExercicePage({ params }: { params: Promise<{ type: string }> }) {
  const { type } = await params;
  return <ExerciceClient exerciceType={type} />;
}
