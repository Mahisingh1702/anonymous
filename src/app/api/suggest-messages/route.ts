import { generateText } from "ai";
import { google } from "@ai-sdk/google";

export async function POST() {
  const prompt =
    "Create a list of three open-ended and engaging questions formatted as a single string. Each question should be separated by '||'. these questions are for an anonymous social messaging platform, like Qooh.me, and should be suitable for a diverse audience. Avoid personal or sensitive topics, focusing instead on universal themes that encourage friendly interaction. For example, your output should be structured like this: 'What's a hobby you've recently started?||If you could have dinner with any historical figure, who would it be?||What's a simple thing that makes you happy?'. Ensure the questions are intriguing, foster curiosity, and contribute to a positive and welcoming conversational environment. ";

  try {
    const { text } = await generateText({
      model: google("gemini-3.5-flash-lite"),
      prompt,
      maxOutputTokens: 200,
    });

    return Response.json(
      {
        success: true,
        suggestions: text,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("AI suggestion error:", error);

    return Response.json(
      {
        success: false,
        message: "Failed to generate suggestions",
      },
      { status: 500 },
    );
  }
}
