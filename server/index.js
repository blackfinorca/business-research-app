import "dotenv/config";
import cors from "cors";
import express from "express";
import { generateAnthropicReport } from "./anthropicReportGenerator.js";
import { exportReportToDocx } from "./docxExporter.js";
import { generateOpenAiReport } from "./openaiReportGenerator.js";
import { getHealthProviderPayload, resolveProviderSelection } from "./providerCatalog.js";
import {
  getReportHistoryEntry,
  listReportHistory,
  saveReportHistoryEntry,
} from "./historyStore.js";
import { buildSystemPrompt, buildUserPrompt } from "./prompt.js";
import { loadArchitectureSpec } from "./loadArchitectureSpec.js";

const app = express();
const port = Number(process.env.PORT || 3001);
const webSearchMaxUses = Number(process.env.ANTHROPIC_WEB_SEARCH_MAX_USES || 6);

app.use(cors());
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (_request, response) => {
  response.json(getHealthProviderPayload());
});

app.get("/api/research/history", async (_request, response) => {
  try {
    const reports = await listReportHistory();
    response.json({ reports });
  } catch (error) {
    response.status(500).json({
      error: error instanceof Error ? error.message : "Unexpected history error",
    });
  }
});

app.get("/api/research/history/:id", async (request, response) => {
  try {
    const report = await getReportHistoryEntry(request.params.id);

    if (!report) {
      response.status(404).json({ error: "Report not found" });
      return;
    }

    response.json(report);
  } catch (error) {
    response.status(500).json({
      error: error instanceof Error ? error.message : "Unexpected history error",
    });
  }
});

app.post("/api/research/generate", async (request, response) => {
  const companyName = typeof request.body.companyName === "string" ? request.body.companyName.trim() : "";

  if (!companyName) {
    response.status(400).json({ error: "companyName is required" });
    return;
  }

  const requestPayload = {
    provider: typeof request.body.provider === "string" ? request.body.provider.trim() : "",
    model: typeof request.body.model === "string" ? request.body.model.trim() : "",
    companyName,
    industry: typeof request.body.industry === "string" ? request.body.industry.trim() : "",
    notes: typeof request.body.notes === "string" ? request.body.notes.trim() : "",
  };

  const shouldUseWebSearch = Boolean(request.body.useWebSearch);

  try {
    const { providerId, provider, model } = resolveProviderSelection(requestPayload.provider, requestPayload.model);

    if (!provider.configured) {
      response.status(500).json({ error: `${provider.label} is not configured on the server` });
      return;
    }

    const architectureSpec = await loadArchitectureSpec();
    const systemPrompt = buildSystemPrompt(architectureSpec);
    const userPrompt = buildUserPrompt({
      ...requestPayload,
      provider: providerId,
      model,
    });

    const generation = providerId === "openai"
      ? await generateOpenAiReport({
          model,
          maxOutputTokens: provider.maxTokens,
          systemPrompt,
          userPrompt,
          useWebSearch: shouldUseWebSearch,
        })
      : await generateAnthropicReport({
          model,
          maxTokens: provider.maxTokens,
          systemPrompt,
          userPrompt,
          useWebSearch: shouldUseWebSearch,
          webSearchMaxUses,
        });

    const generatedAt = new Date().toISOString();
    const historyEntry = await saveReportHistoryEntry({
      companyName,
      provider: providerId,
      requestPayload: {
        ...requestPayload,
        provider: providerId,
        model,
        useWebSearch: shouldUseWebSearch,
      },
      report: generation.report,
      model,
      generatedAt,
      stopReason: generation.stopReason,
      warning: generation.warning,
      webSearchUsed: generation.webSearchUsed,
    });

    response.json({
      id: historyEntry.id,
      provider: providerId,
      report: generation.report,
      model,
      generatedAt,
      stopReason: generation.stopReason,
      warning: generation.warning,
      webSearchUsed: generation.webSearchUsed,
    });
  } catch (error) {
    response.status(500).json({
      error: error instanceof Error ? error.message : "Unexpected generation error",
    });
  }
});

app.post("/api/research/export-docx", async (request, response) => {
  const companyName = typeof request.body.companyName === "string" ? request.body.companyName.trim() : "";
  const report = typeof request.body.report === "string" ? request.body.report : "";
  const generatedAt = typeof request.body.generatedAt === "string" ? request.body.generatedAt : new Date().toISOString();

  if (!companyName) {
    response.status(400).json({ error: "companyName is required" });
    return;
  }

  if (!report.trim()) {
    response.status(400).json({ error: "report is required" });
    return;
  }

  try {
    const { buffer, fileName } = await exportReportToDocx({
      companyName,
      report,
      generatedAt,
    });

    response.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    );
    response.setHeader("Content-Disposition", `attachment; filename=\"${fileName}\"`);
    response.send(buffer);
  } catch (error) {
    response.status(500).json({
      error: error instanceof Error ? error.message : "Unexpected export error",
    });
  }
});

app.get("/api/research/history/:id/export-docx", async (request, response) => {
  try {
    const entry = await getReportHistoryEntry(request.params.id);

    if (!entry) {
      response.status(404).json({ error: "Report not found" });
      return;
    }

    const { buffer, fileName } = await exportReportToDocx({
      companyName: entry.companyName,
      report: entry.report,
      generatedAt: entry.generatedAt,
    });

    response.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    );
    response.setHeader("Content-Disposition", `attachment; filename=\"${fileName}\"`);
    response.send(buffer);
  } catch (error) {
    response.status(500).json({
      error: error instanceof Error ? error.message : "Unexpected export error",
    });
  }
});

app.listen(port, () => {
  console.log(`AI research server listening on http://localhost:${port}`);
});
