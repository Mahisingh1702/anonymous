import {
  streamText,
  UIMessage,
  convertToModelMessages,
  createUIMessageStreamResponse,
  toUIMessageStream,
  APICallError,
} from "ai";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const prompt = ""
    const { messages }: { messages: UIMessage[] } = await req.json();

    const result = streamText({
      model: "anthropic/claude-sonnet-5.5",
      messages: await convertToModelMessages(messages),
    });

    return createUIMessageStreamResponse({
      stream: toUIMessageStream({ stream: result.stream }),
    });
  } catch (error) {
    if (error instanceof APICallError) {
      const { name, statusCode, responseHeaders, message } = error;
      return NextResponse.json(
        {
          name,
          statusCode,
          responseHeaders,
          message,
        },
        {},
      );
    } else {
      console.error("An unexpected error occurred", error);
      throw error;
    }
  }
}
