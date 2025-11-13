'use server';

// IMPORTANT: You must have a .env file in the root of your project
// and add your OpenWeatherMap API key to it.
// OPENWEATHERMAP_API_KEY=your_api_key_here

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const WeatherInputSchema = z.object({
  lat: z.number(),
  lon: z.number(),
});

// Define a schema for the parts of the weather data we care about
const WeatherOutputSchema = z.object({
  temp: z.number(),
  condition: z.string(),
  windSpeed: z.number(),
  windDeg: z.number(),
  humidity: z.number(),
  icon: z.string(),
  timezone: z.number(),
  name: z.string(),
});

export type WeatherData = z.infer<typeof WeatherOutputSchema>;

// This is a Genkit flow that acts as a server-side proxy
// to the OpenWeatherMap API. This keeps the API key secure.
export const getWeatherFlow = ai.defineFlow(
  {
    name: 'getWeatherFlow',
    inputSchema: WeatherInputSchema,
    outputSchema: z.union([WeatherOutputSchema, z.object({ error: z.string() })]),
  },
  async ({ lat, lon }) => {
    const apiKey = process.env.OPENWEATHERMAP_API_KEY;
    if (!apiKey) {
      console.error('OpenWeatherMap API key is not configured.');
      return { error: 'Weather service is not configured.' };
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

    try {
      const response = await fetch(url);
      if (!response.ok) {
        const errorText = await response.text();
        console.error(`Failed to fetch weather data: ${response.statusText} - ${errorText}`);
        return { error: `Could not fetch weather. Status: ${response.statusText}` };
      }
      const data = await response.json();

      // Transform the API response to our desired output schema
      return {
        temp: data.main.temp,
        condition: data.weather[0]?.description || 'Unknown',
        windSpeed: data.wind.speed,
        windDeg: data.wind.deg,
        humidity: data.main.humidity,
        icon: `https://openweathermap.org/img/wn/${data.weather[0]?.icon}@2x.png`,
        timezone: data.timezone,
        name: data.name,
      };
    } catch (error) {
      console.error('Error fetching weather data:', error);
       if (error instanceof Error) {
        return { error: error.message };
      }
      return { error: 'An unknown error occurred while fetching weather.' };
    }
  }
);
