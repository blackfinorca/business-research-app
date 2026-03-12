import { useEffect, useMemo, useState } from "react";
import ArchitectureView from "../business-research-template.jsx";

const initialForm = {
  provider: "openai",
  model: "gpt-4o-mini",
  companyName: "",
  industry: "",
  notes: "",
  useWebSearch: true,
};

function StatusPill({ label, tone = "neutral" }) {
  return <span className={`status-pill status-pill-${tone}`}>{label}</span>;
}

function getProviderLabel(health, providerId) {
  return health?.providers?.[providerId]?.label || providerId || "Unknown provider";
}

function GeneratorView() {
  const [form, setForm] = useState(initialForm);
  const [health, setHealth] = useState({ status: "checking" });
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [historyStatus, setHistoryStatus] = useState("loading");
  const [selectedHistoryId, setSelectedHistoryId] = useState(null);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const providerEntries = useMemo(
    () => Object.entries(health.providers || {}),
    [health.providers],
  );
  const selectedProvider = health.providers?.[form.provider];
  const selectedProviderModels = selectedProvider?.models || [];
  const selectedProviderReady = Boolean(selectedProvider?.configured);

  useEffect(() => {
    let cancelled = false;

    async function loadHistory() {
      try {
        const response = await fetch("/api/research/history");
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Unable to load history");
        }

        if (!cancelled) {
          setHistory(data.reports || []);
          setHistoryStatus("ready");
        }
      } catch {
        if (!cancelled) {
          setHistoryStatus("error");
        }
      }
    }

    async function loadHealth() {
      try {
        const response = await fetch("/api/health");
        const data = await response.json();

        if (!cancelled) {
          setHealth({ status: "ready", ...data });
          setForm((current) => {
            const nextProvider = data.providers?.[current.provider]
              ? current.provider
              : data.defaultProvider || "openai";
            const nextProviderConfig = data.providers?.[nextProvider];
            const modelExists = nextProviderConfig?.models?.some((model) => model.id === current.model);

            return {
              ...current,
              provider: nextProvider,
              model: modelExists ? current.model : nextProviderConfig?.defaultModel || current.model,
            };
          });
        }
      } catch (healthError) {
        if (!cancelled) {
          setHealth({
            status: "error",
            error: healthError instanceof Error ? healthError.message : "Unable to reach backend",
          });
        }
      }
    }

    loadHealth();
    loadHistory();

    return () => {
      cancelled = true;
    };
  }, []);

  function updateField(key, value) {
    setForm((current) => ({
      ...current,
      [key]: value,
    }));
  }

  function handleProviderChange(providerId) {
    setForm((current) => ({
      ...current,
      provider: providerId,
      model: health.providers?.[providerId]?.defaultModel || current.model,
    }));
  }

  function applyHistoryEntry(entry) {
    setSelectedHistoryId(entry.id || null);
    setForm({
      provider: entry.requestPayload?.provider || entry.provider || "anthropic",
      model: entry.requestPayload?.model || entry.model || "",
      companyName: entry.requestPayload?.companyName || entry.companyName || "",
      industry: entry.requestPayload?.industry || "",
      notes: entry.requestPayload?.notes || "",
      useWebSearch: Boolean(entry.requestPayload?.useWebSearch),
    });
    setResult({
      id: entry.id,
      provider: entry.provider || entry.requestPayload?.provider || "anthropic",
      report: entry.report,
      model: entry.model,
      generatedAt: entry.generatedAt,
      stopReason: entry.stopReason,
      warning: entry.warning,
      webSearchUsed: entry.webSearchUsed,
    });
  }

  async function refreshHistory() {
    const response = await fetch("/api/research/history");
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Unable to refresh history");
    }

    setHistory(data.reports || []);
    setHistoryStatus("ready");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitting(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch("/api/research/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Generation failed");
      }

      setResult(data);
      setSelectedHistoryId(data.id || null);
      await refreshHistory();
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Generation failed");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function downloadDocxFromEndpoint(url, fallbackFileName) {
    const response = await fetch(url);

    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error || "Word export failed");
    }

    const blob = await response.blob();
    const objectUrl = window.URL.createObjectURL(blob);
    const disposition = response.headers.get("Content-Disposition") || "";
    const fileNameMatch = disposition.match(/filename="?([^"]+)"?/i);
    const fileName = fileNameMatch?.[1] || fallbackFileName;

    const link = document.createElement("a");
    link.href = objectUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(objectUrl);
  }

  async function handleExportCurrentDocx() {
    if (!result?.report) {
      return;
    }

    setIsExporting(true);
    setError("");

    try {
      const response = await fetch("/api/research/export-docx", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          companyName: form.companyName || "company",
          report: result.report,
          generatedAt: result.generatedAt,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Word export failed");
      }

      const blob = await response.blob();
      const objectUrl = window.URL.createObjectURL(blob);
      const disposition = response.headers.get("Content-Disposition") || "";
      const fileNameMatch = disposition.match(/filename="?([^"]+)"?/i);
      const fileName = fileNameMatch?.[1] || `${form.companyName || "company"}-research-report.docx`;

      const link = document.createElement("a");
      link.href = objectUrl;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(objectUrl);
    } catch (exportError) {
      setError(exportError instanceof Error ? exportError.message : "Word export failed");
    } finally {
      setIsExporting(false);
    }
  }

  async function handleOpenHistory(id) {
    setError("");

    try {
      const response = await fetch(`/api/research/history/${id}`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to load report");
      }

      applyHistoryEntry(data);
    } catch (historyError) {
      setError(historyError instanceof Error ? historyError.message : "Unable to load report");
    }
  }

  async function handleExportHistoryDocx(id, companyName) {
    setIsExporting(true);
    setError("");

    try {
      await downloadDocxFromEndpoint(
        `/api/research/history/${id}/export-docx`,
        `${companyName || "company"}-research-report.docx`,
      );
    } catch (historyError) {
      setError(historyError instanceof Error ? historyError.message : "Word export failed");
    } finally {
      setIsExporting(false);
    }
  }

  return (
    <div className="app-shell">
      <section className="hero-card">
        <div className="hero-header">
          <div>
            <div className="eyebrow">Multi-Model Research Generator</div>
            <h1>Generate company research with OpenAI or Claude.</h1>
          </div>
          <div className="hero-status">
            {health.status === "checking" && <StatusPill label="Backend: checking" />}
            {health.status === "error" && <StatusPill label="Backend: offline" tone="danger" />}
            {health.status === "ready" && (
              <>
                <StatusPill label={`Backend: ${health.ok ? "ready" : "error"}`} tone={health.ok ? "success" : "danger"} />
                {providerEntries.map(([providerId, provider]) => (
                  <StatusPill
                    key={providerId}
                    label={`${provider.label}: ${provider.configured ? "ready" : "missing key"}`}
                    tone={provider.configured ? "success" : "danger"}
                  />
                ))}
              </>
            )}
          </div>
        </div>

        <p className="hero-copy">
          The backend reads the architecture spec from the JSX template, builds a provider-specific prompt from it,
          and asks the selected model to generate a board-style research report with a source registry.
        </p>
      </section>

      <div className="generator-grid">
        <div className="sidebar-stack">
          <section className="panel-card">
            <div className="panel-header">
              <h2>Research Request</h2>
              <p>Submit a target company and optional context for the selected model.</p>
            </div>

            <form className="research-form" onSubmit={handleSubmit}>
              <div className="field-grid">
                <label>
                  Provider
                  <select value={form.provider} onChange={(event) => handleProviderChange(event.target.value)}>
                    {providerEntries.map(([providerId, provider]) => (
                      <option key={providerId} value={providerId}>
                        {provider.label}
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  Model
                  <select value={form.model} onChange={(event) => updateField("model", event.target.value)}>
                    {selectedProviderModels.map((modelOption) => (
                      <option key={modelOption.id} value={modelOption.id}>
                        {modelOption.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label>
                Company name
                <input
                  value={form.companyName}
                  onChange={(event) => updateField("companyName", event.target.value)}
                  placeholder="Nvidia"
                  required
                />
              </label>

              <label>
                Industry
                <input
                  value={form.industry}
                  onChange={(event) => updateField("industry", event.target.value)}
                  placeholder="Semiconductors"
                />
              </label>

              <label>
                Notes and must-haves
                <textarea
                  value={form.notes}
                  onChange={(event) => updateField("notes", event.target.value)}
                  placeholder="Focus on AI exposure, supply chain, leadership, and where we could help."
                  rows={7}
                />
              </label>

              <label className="checkbox-row">
                <input
                  type="checkbox"
                  checked={form.useWebSearch}
                  onChange={(event) => updateField("useWebSearch", event.target.checked)}
                />
                Use built-in web search when available
              </label>

              <button
                className="primary-button"
                type="submit"
                disabled={isSubmitting || health.status !== "ready" || !selectedProviderReady}
              >
                {isSubmitting ? "Generating..." : "Generate Research"}
              </button>
            </form>
          </section>

          <section className="panel-card">
            <div className="panel-header">
              <h2>Report History</h2>
              <p>Open prior reports or download them again as Word documents.</p>
            </div>

            {historyStatus === "loading" && <div className="empty-state">Loading report history...</div>}
            {historyStatus === "error" && <div className="error-banner">Could not load saved reports.</div>}
            {historyStatus === "ready" && history.length === 0 && (
              <div className="empty-state">No reports yet. Generated reports will appear here automatically.</div>
            )}

            {historyStatus === "ready" && history.length > 0 && (
              <div className="history-list">
                {history.map((entry) => (
                  <div
                    key={entry.id}
                    className={selectedHistoryId === entry.id ? "history-item history-item-active" : "history-item"}
                  >
                    <div className="history-item-head">
                      <strong>{entry.companyName}</strong>
                      <span>{new Date(entry.generatedAt).toLocaleString()}</span>
                    </div>
                    <div className="history-subline">
                      {getProviderLabel(health, entry.provider)} · {entry.model}
                    </div>
                    <p>{entry.preview || "No preview available."}</p>
                    <div className="history-actions">
                      <button className="secondary-button" type="button" onClick={() => handleOpenHistory(entry.id)}>
                        Open
                      </button>
                      <button
                        className="secondary-button"
                        type="button"
                        onClick={() => handleExportHistoryDocx(entry.id, entry.companyName)}
                        disabled={isExporting}
                      >
                        Word
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        <section className="panel-card report-card">
          <div className="panel-header">
            <h2>Report</h2>
            <p>The selected model returns markdown-shaped text using the architecture rules in your template.</p>
          </div>

          {error && <div className="error-banner">{error}</div>}

          {!error && !result && (
            <div className="empty-state">
              Submit a company to generate the first report.
            </div>
          )}

          {result && (
            <div className="report-output">
              <div className="report-meta">
                <StatusPill label={`Provider: ${getProviderLabel(health, result.provider)}`} />
                <StatusPill label={`Model: ${result.model}`} />
                <StatusPill
                  label={result.webSearchUsed ? "Web search used" : "No web search"}
                  tone={result.webSearchUsed ? "success" : "neutral"}
                />
                <StatusPill label={`Generated: ${new Date(result.generatedAt).toLocaleString()}`} />
                <button className="secondary-button" type="button" onClick={handleExportCurrentDocx} disabled={isExporting}>
                  {isExporting ? "Preparing Word..." : "Export to Word"}
                </button>
              </div>

              {result.warning && <div className="warning-banner">{result.warning}</div>}

              <pre>{result.report}</pre>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default function App() {
  const [view, setView] = useState("generator");

  return (
    <div>
      <nav className="top-nav">
        <button
          className={view === "generator" ? "nav-button nav-button-active" : "nav-button"}
          onClick={() => setView("generator")}
          type="button"
        >
          Generator
        </button>
        <button
          className={view === "architecture" ? "nav-button nav-button-active" : "nav-button"}
          onClick={() => setView("architecture")}
          type="button"
        >
          Architecture
        </button>
      </nav>

      {view === "generator" ? <GeneratorView /> : <ArchitectureView />}
    </div>
  );
}
