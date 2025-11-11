
'use server';

import { generateTelemetryInsights, type TelemetryInsightsInput, type TelemetryInsightsOutput } from '@/ai/flows/telemetry-insights';

export type InsightsResult = {
  insights: string;
  tableData: Record<string, any>[];
  graphData: Record<string, any>[];
  error?: string;
};

export async function getTelemetryInsightsAction(input: TelemetryInsightsInput): Promise<InsightsResult> {
  try {
    const result = await generateTelemetryInsights(input);

    // Defensive parsing of AI output.
    let tableData = [];
    if (result.tableData) {
      try {
        const parsed = JSON.parse(result.tableData);
        if (Array.isArray(parsed)) {
          tableData = parsed;
        }
      } catch (e) {
        console.warn("Failed to parse tableData from AI", e);
      }
    }

    let graphData = [];
    if (result.graphData) {
        try {
            const parsed = JSON.parse(result.graphData);
            if (Array.isArray(parsed)) {
                graphData = parsed;
            }
        } catch (e) {
            console.warn("Failed to parse graphData from AI", e);
        }
    }

    return {
      insights: result.insights,
      tableData,
      graphData,
    };
  } catch (error) {
    console.error("Error generating telemetry insights:", error);
    return {
      insights: "",
      tableData: [],
      graphData: [],
      error: 'An unexpected error occurred while generating insights. Please try again.',
    };
  }
}
