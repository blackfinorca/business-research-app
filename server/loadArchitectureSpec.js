import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const templatePath = path.resolve(__dirname, "../business-research-template.jsx");

export async function loadArchitectureSpec() {
  const template = await readFile(templatePath, "utf8");
  const start = template.indexOf("const writingPhilosophy =");
  const end = template.indexOf("/*══════════════════════════════════════════════════════════════════════════════\nRENDERING");

  if (start === -1 || end === -1 || end <= start) {
    throw new Error("Unable to extract research architecture from business-research-template.jsx");
  }

  return template.slice(start, end).trim();
}
