const openAiModelAliases = new Map([
  ["gpt4o-mini", "gpt-4o-mini"],
  ["gpt-4o-mini", "gpt-4o-mini"],
  ["gpt5", "gpt-5"],
  ["gpt-5", "gpt-5"],
  ["gpt5-mini", "gpt-5-mini"],
  ["gpt-5-mini", "gpt-5-mini"],
]);

const providerAliases = new Map([
  ["anthropic", "anthropic"],
  ["claude", "anthropic"],
  ["openai", "openai"],
  ["open-ai", "openai"],
]);

function normalizeProviderId(value) {
  return providerAliases.get(String(value || "").trim().toLowerCase()) || null;
}

function normalizeOpenAiModelId(value) {
  return openAiModelAliases.get(String(value || "").trim().toLowerCase()) || null;
}

export function getProviderCatalog() {
  const anthropicDefaultModel = process.env.ANTHROPIC_MODEL || "claude-sonnet-4-20250514";
  const openAiConfiguredModels = [
    { id: "gpt-4o-mini", label: "GPT-4o mini" },
    { id: "gpt-5", label: "GPT-5" },
    { id: "gpt-5-mini", label: "GPT-5 mini" },
  ];

  const openAiDefaultModel = normalizeOpenAiModelId(process.env.OPENAI_MODEL) || "gpt-4o-mini";

  return {
    anthropic: {
      id: "anthropic",
      label: "Anthropic / Claude",
      configured: Boolean(process.env.ANTHROPIC_API_KEY),
      defaultModel: anthropicDefaultModel,
      maxTokens: Number(process.env.ANTHROPIC_MAX_TOKENS || 12000),
      models: [
        {
          id: anthropicDefaultModel,
          label: "Claude Sonnet",
        },
      ],
    },
    openai: {
      id: "openai",
      label: "OpenAI",
      configured: Boolean(process.env.OPENAI_API_KEY),
      defaultModel: openAiDefaultModel,
      maxTokens: Number(process.env.OPENAI_MAX_OUTPUT_TOKENS || 12000),
      models: openAiConfiguredModels,
    },
  };
}

export function getDefaultProviderId() {
  const requested = normalizeProviderId(process.env.DEFAULT_RESEARCH_PROVIDER);
  const catalog = getProviderCatalog();
  return requested && catalog[requested] ? requested : "openai";
}

export function resolveProviderSelection(requestedProvider, requestedModel) {
  const catalog = getProviderCatalog();
  const providerId = normalizeProviderId(requestedProvider) || getDefaultProviderId();
  const provider = catalog[providerId];

  if (!provider) {
    throw new Error(`Unsupported provider: ${requestedProvider}`);
  }

  if (providerId === "openai") {
    const normalizedModel = normalizeOpenAiModelId(requestedModel);
    const model = provider.models.some((candidate) => candidate.id === normalizedModel)
      ? normalizedModel
      : provider.defaultModel;

    return { providerId, provider, model };
  }

  const model = typeof requestedModel === "string" && requestedModel.trim()
    ? requestedModel.trim()
    : provider.defaultModel;

  return { providerId, provider, model };
}

export function getHealthProviderPayload() {
  const catalog = getProviderCatalog();

  return {
    ok: Object.values(catalog).some((provider) => provider.configured),
    defaultProvider: getDefaultProviderId(),
    providers: Object.fromEntries(
      Object.entries(catalog).map(([id, provider]) => [
        id,
        {
          label: provider.label,
          configured: provider.configured,
          defaultModel: provider.defaultModel,
          models: provider.models,
        },
      ]),
    ),
  };
}
