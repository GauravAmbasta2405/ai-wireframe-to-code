import Constants from "@/data/constant";
import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_AI_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const { model, description, imageUrl } = await req.json();

    const ModelObj = Constants.AiModelList.find((item) => item.name === model);

    const modelName = ModelObj?.modelName || "google/gemini-2.0-flash-exp:free";

    const completion = await openai.chat.completions.create({
      model: modelName,
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: description },
            {
              type: "image_url",
              image_url: { url: imageUrl },
            },
          ],
        },
      ],
    });

    const text = completion.choices[0]?.message?.content || "";

    return NextResponse.json({ result: text });
  } catch (err: any) {
    console.error("AI ERROR:", err);

    // Handle rate limit error (429)
    if (err.status === 429 || err.code === 429) {
      return NextResponse.json(
        {
          error:
            "Rate limit exceeded. You've reached the maximum number of requests allowed. Please try again later or upgrade your plan.",
          errorType: "RATE_LIMIT",
        },
        { status: 429 }
      );
    }

    // Handle other API errors
    if (err.status) {
      return NextResponse.json(
        {
          error: `AI service error: ${
            err.message || "Unable to generate code"
          }`,
          errorType: "API_ERROR",
        },
        { status: err.status }
      );
    }

    // Generic error
    return NextResponse.json(
      {
        error: "Failed to generate code. Please try again.",
        errorType: "UNKNOWN",
      },
      { status: 500 }
    );
  }
}
