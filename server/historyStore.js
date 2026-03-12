import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const storageDir = path.resolve(__dirname, "../storage");
const historyFilePath = path.join(storageDir, "report-history.json");
const maxHistoryEntries = 100;

let writeQueue = Promise.resolve();

function buildPreview(report) {
  return (report || "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 220);
}

function summarizeHistoryEntry(entry) {
  return {
    id: entry.id,
    companyName: entry.companyName,
    provider: entry.provider || entry.requestPayload?.provider || "anthropic",
    generatedAt: entry.generatedAt,
    model: entry.model,
    warning: entry.warning,
    webSearchUsed: entry.webSearchUsed,
    preview: entry.preview,
    stopReason: entry.stopReason,
  };
}

async function ensureHistoryStore() {
  await mkdir(storageDir, { recursive: true });
}

async function readHistoryEntries() {
  await ensureHistoryStore();

  try {
    const raw = await readFile(historyFilePath, "utf8");
    const data = JSON.parse(raw);
    return Array.isArray(data) ? data : [];
  } catch (error) {
    if (error && typeof error === "object" && "code" in error && error.code === "ENOENT") {
      return [];
    }

    throw error;
  }
}

async function writeHistoryEntries(entries) {
  await ensureHistoryStore();
  await writeFile(historyFilePath, JSON.stringify(entries.slice(0, maxHistoryEntries), null, 2));
}

function withWriteLock(operation) {
  writeQueue = writeQueue.then(operation, operation);
  return writeQueue;
}

export async function listReportHistory() {
  const entries = await readHistoryEntries();
  return entries
    .slice()
    .sort((a, b) => new Date(b.generatedAt).getTime() - new Date(a.generatedAt).getTime())
    .map(summarizeHistoryEntry);
}

export async function getReportHistoryEntry(id) {
  const entries = await readHistoryEntries();
  return entries.find((entry) => entry.id === id) || null;
}

export async function saveReportHistoryEntry({
  companyName,
  provider,
  requestPayload,
  report,
  model,
  generatedAt,
  stopReason,
  warning,
  webSearchUsed,
}) {
  return withWriteLock(async () => {
    const entries = await readHistoryEntries();
    const entry = {
      id: randomUUID(),
      companyName,
      provider,
      requestPayload,
      report,
      model,
      generatedAt,
      stopReason,
      warning,
      webSearchUsed,
      preview: buildPreview(report),
      createdAt: new Date().toISOString(),
    };

    const nextEntries = [entry, ...entries].slice(0, maxHistoryEntries);
    await writeHistoryEntries(nextEntries);

    return entry;
  });
}
