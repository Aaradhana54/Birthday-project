'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating cinematic-style narrative summaries and fresh perspectives for episode cards.
 *
 * - generateCinematicEpisodeSummary - A function that handles the generation of episode summaries.
 * - GenerateCinematicEpisodeSummaryInput - The input type for the generateCinematicEpisodeSummary function.
 * - GenerateCinematicEpisodeSummaryOutput - The return type for the generateCinematicEpisodeSummary function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateCinematicEpisodeSummaryInputSchema = z.object({
  memoryDescription: z
    .string()
    .describe('A brief description of a memory or event to be turned into an episode summary.'),
});
export type GenerateCinematicEpisodeSummaryInput = z.infer<
  typeof GenerateCinematicEpisodeSummaryInputSchema
>;

const GenerateCinematicEpisodeSummaryOutputSchema = z.object({
  narrativeSummary: z
    .string()
    .describe('A cinematic-style narrative summary for an episode card.'),
  freshPerspectives: z
    .array(z.string())
    .describe(
      'A list of fresh, engaging perspectives or taglines related to the episode content.'
    ),
});
export type GenerateCinematicEpisodeSummaryOutput = z.infer<
  typeof GenerateCinematicEpisodeSummaryOutputSchema
>;

export async function generateCinematicEpisodeSummary(
  input: GenerateCinematicEpisodeSummaryInput
): Promise<GenerateCinematicEpisodeSummaryOutput> {
  return generateCinematicEpisodeSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'cinematicEpisodeSummaryPrompt',
  input: { schema: GenerateCinematicEpisodeSummaryInputSchema },
  output: { schema: GenerateCinematicEpisodeSummaryOutputSchema },
  prompt: `You are a creative showrunner and cinematic writer tasked with generating engaging content for a "Netflix-style" web series titled "Chetna: The Series."
Your goal is to transform a simple memory description into a compelling narrative summary for an episode card and provide several fresh, intriguing perspectives or taglines.

The tone should be emotional, fun, and cinematic, reflecting a tribute to friendship.

Memory Description: "{{{memoryDescription}}}"

Please provide:
1. A narrative summary (narrativeSummary) for an episode card, capturing the essence of the memory in a dramatic, engaging way.
2. A list of 2-3 fresh perspectives or taglines (freshPerspectives) that highlight different angles or insights from the memory, suitable for a cinematic series.`,
});

const generateCinematicEpisodeSummaryFlow = ai.defineFlow(
  {
    name: 'generateCinematicEpisodeSummaryFlow',
    inputSchema: GenerateCinematicEpisodeSummaryInputSchema,
    outputSchema: GenerateCinematicEpisodeSummaryOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
