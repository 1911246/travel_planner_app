import OpenAI from "openai";
import { NextResponse } from "next/server";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const response = await client.responses.create({
      model: "gpt-4.1-mini",
      input: `You are a travel planning assistant.

Create a ${body.days}-day travel itinerary for ${body.destination} with a budget of $${body.budget} per person.

Return ONLY valid JSON.
Do not include markdown, explanations, or text outside of the JSON.

Follow this structure:

{
  "destination": "example destination name",
  "budget": 5000,
  "summary": "short overview of the trip",
  "days": [
    {
      "day": 1,
      "theme": "theme of the day",
      "activities": [
        {
          "time": "Morning",
          "name": "activity name",
          "description": "activity description",
          "estimatedCost": 25
        }
      ],
      "restaurants": [
        {
          "name": "restaurant name",
          "meal": "Lunch",
          "estimatedCost": 20
        }
      ]
    }
  ]
}
`,
    });

    return NextResponse.json({
      itinerary: response.output_text,
    });
  } catch (error) {
    console.error("OpenAI Error:", error);

    return NextResponse.json(
      {
        error: String(error),
      },
      { status: 500 }
    );
  }
}

