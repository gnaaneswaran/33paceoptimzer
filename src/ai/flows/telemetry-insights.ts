'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating Formula 1 telemetry insights.
 *
 * The flow takes telemetry data as input and uses generative AI to provide insights, 
 * which are then presented in a user-friendly format. This includes potential display
 * in graphs and tables.
 *
 * - `generateTelemetryInsights` - An async function that takes telemetry data as input and returns insights.
 * - `TelemetryInsightsInput` - The input type for the `generateTelemetryInsights` function.
 * - `TelemetryInsightsOutput` - The return type for the `generateTelemetryInsights` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TelemetryInsightsInputSchema = z.object({
  trackName: z.string().describe('The name of the Formula 1 track.'),
  raceData: z.string().describe('Telemetry data from a Formula 1 race.'),
});
export type TelemetryInsightsInput = z.infer<typeof TelemetryInsightsInputSchema>;

const TelemetryInsightsOutputSchema = z.object({
  insights: z.string().describe('Generated insights based on the telemetry data.'),
  tableData: z.string().optional().describe('Data formatted for tabular display, if applicable.'),
  graphData: z.string().optional().describe('Data suitable for graph visualization, if applicable.'),
});
export type TelemetryInsightsOutput = z.infer<typeof TelemetryInsightsOutputSchema>;

export async function generateTelemetryInsights(input: TelemetryInsightsInput): Promise<TelemetryInsightsOutput> {
  return telemetryInsightsFlow(input);
}

const telemetryInsightsPrompt = ai.definePrompt({
  name: 'telemetryInsightsPrompt',
  input: {schema: TelemetryInsightsInputSchema},
  output: {schema: TelemetryInsightsOutputSchema},
  prompt: `You are an expert Formula 1 race engineer. Analyze the provided telemetry data from the {{{trackName}}} race and provide key insights.

Telemetry Data:
{{raceData}}

Present your analysis in a concise manner, highlighting key performance metrics and actionable recommendations.  If possible also generate data for display in a table and a graph.`,
});

const telemetryInsightsFlow = ai.defineFlow(
  {
    name: 'telemetryInsightsFlow',
    inputSchema: TelemetryInsightsInputSchema,
    outputSchema: TelemetryInsightsOutputSchema,
  },
  async input => {
    const {output} = await telemetryInsightsPrompt(input);
    return output!;
  }
);
