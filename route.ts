import OpenAI from "openai";
import { NextResponse } from "next/server";

console.log(
  "GROQ KEY EXISTS:",
  !!process.env.GROQ_API_KEY
);

const client = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

export async function POST(request: Request) {
  try {
    const body = await request.json();

const response = await client.chat.completions.create({
  model: "openai/gpt-oss-20b",

  messages: [
    {
      role: "system",
      content: `You are a travel planning assistant.

You MUST return ONLY valid JSON.

The JSON MUST contain these exact top-level properties:

- destination
- budget
- summary
- days

The "days" property MUST be an array.

Each object in "days" MUST contain:

- day
- theme
- activities
- restaurants

"activities" MUST be an array.

"restaurants" MUST be an array.

Do NOT rename any of these properties.
Do NOT use "itinerary" as a property name.

Return exactly this structure:

{
  "destination": "Paris",
  "budget": 1000,
  "summary": "Short overview",
  "days": [
    {
      "day": 1,
      "theme": "Exploring the city",
      "activities": [
        {
          "time": "Morning",
          "name": "Activity name",
          "description": "Activity description",
          "estimatedCost": 25
        }
      ],
      "restaurants": [
        {
          "name": "Restaurant name",
          "meal": "Lunch",
          "estimatedCost": 20
        }
      ]
    }
  ]
}`,
    },
    {
      role: "user",
      content: `Create a ${body.days}-day travel itinerary for ${body.destination} with a budget of $${body.budget} per person.`,
    },
  ],

  response_format: {
    type: "json_object",
  },
});

    const itinerary = response.choices[0].message.content;

return NextResponse.json({
  itinerary: itinerary,
});
  } catch (error) {
    console.error("Groq Error:", error);

    return NextResponse.json(
      {
        error: String(error),
      },
      { status: 500 }
    );
  }
}