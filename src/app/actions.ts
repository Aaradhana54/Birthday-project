'use server';

import {
  generateCinematicEpisodeSummary,
  type GenerateCinematicEpisodeSummaryOutput,
} from '@/ai/flows/generate-cinematic-episode-summary-flow';

export interface AiSummaryState {
  data: GenerateCinematicEpisodeSummaryOutput | null;
  error: string | null;
  timestamp: number;
}

export async function getAiSummary(
  prevState: AiSummaryState,
  formData: FormData
): Promise<AiSummaryState> {
  const memoryDescription = formData.get('description') as string;
  if (!memoryDescription) {
    return { data: null, error: 'No description provided.', timestamp: Date.now() };
  }
  try {
    const summary = await generateCinematicEpisodeSummary({ memoryDescription });
    return { data: summary, error: null, timestamp: Date.now() };
  } catch (e) {
    console.error(e);
    const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
    return { data: null, error: `Failed to generate summary: ${errorMessage}`, timestamp: Date.now() };
  }
}
