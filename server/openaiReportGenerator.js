import OpenAI from "openai";

const openaiClient = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

function extractOutputText(response) {
  if (typeof response.output_text === "string" && response.output_text.trim()) {
    return response.output_text.trim();
  }

  return (response.output || [])
    .filter((item) => item.type === "message")
    .flatMap((item) => item.content || [])
    .filter((content) => content.type === "output_text")
    .map((content) => content.text)
    .join("\n\n")
    .trim();
}

function buildReasoningConfig(model) {
  if (model.startsWith("gpt-5")) {
    return { effort: "low" };
  }

  return undefined;
}

export async function generateOpenAiReport({
  model,
  maxOutputTokens,
  systemPrompt,
  userPrompt,
  useWebSearch,
}) {
  if (!openaiClient) {
    throw new Error("OPENAI_API_KEY is not configured on the server");
  }

  const requestPayload = {
    model,
    instructions: systemPrompt,
    input: userPrompt,
    max_output_tokens: maxOutputTokens,
    reasoning: buildReasoningConfig(model),
    tools: useWebSearch ? [{ type: "web_search" }] : undefined,
  };

  try {
    const response = await openaiClient.responses.create(requestPayload);

    return {
      provider: "openai",
      model,
      report: extractOutputText(response),
      warning: "",
      webSearchUsed: useWebSearch,
      stopReason: response.status === "incomplete"
        ? response.incomplete_details?.reason || "incomplete"
        : response.status || "completed",
    };
  } catch (error) {
    if (!useWebSearch) {
      throw error;
    }

    const fallbackResponse = await openaiClient.responses.create({
      ...requestPayload,
      tools: undefined,
    });

    return {
      provider: "openai",
      model,
      report: extractOutputText(fallbackResponse),
      warning: "OpenAI web search was unavailable, so the request was retried without live web access.",
      webSearchUsed: false,
      stopReason: fallbackResponse.status === "incomplete"
        ? fallbackResponse.incomplete_details?.reason || "incomplete"
        : fallbackResponse.status || "completed",
    };
  }
}
