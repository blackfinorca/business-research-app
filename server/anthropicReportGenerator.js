import Anthropic from "@anthropic-ai/sdk";

const anthropicClient = process.env.ANTHROPIC_API_KEY
  ? new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })
  : null;

export async function generateAnthropicReport({
  model,
  maxTokens,
  systemPrompt,
  userPrompt,
  useWebSearch,
  webSearchMaxUses,
}) {
  if (!anthropicClient) {
    throw new Error("ANTHROPIC_API_KEY is not configured on the server");
  }

  const messages = [
    {
      role: "user",
      content: userPrompt,
    },
  ];

  try {
    const response = await anthropicClient.messages.create({
      model,
      max_tokens: maxTokens,
      system: systemPrompt,
      messages,
      tools: useWebSearch
        ? [
            {
              type: "web_search_20250305",
              name: "web_search",
              max_uses: webSearchMaxUses,
            },
          ]
        : undefined,
    });

    const report = response.content
      .filter((block) => block.type === "text")
      .map((block) => block.text)
      .join("\n\n")
      .trim();

    return {
      provider: "anthropic",
      model,
      report,
      warning: "",
      webSearchUsed: useWebSearch,
      stopReason: response.stop_reason,
    };
  } catch (error) {
    if (!useWebSearch) {
      throw error;
    }

    const fallbackResponse = await anthropicClient.messages.create({
      model,
      max_tokens: maxTokens,
      system: systemPrompt,
      messages,
    });

    const report = fallbackResponse.content
      .filter((block) => block.type === "text")
      .map((block) => block.text)
      .join("\n\n")
      .trim();

    return {
      provider: "anthropic",
      model,
      report,
      warning: "Claude web search was unavailable, so the request was retried without live web access.",
      webSearchUsed: false,
      stopReason: fallbackResponse.stop_reason,
    };
  }
}
