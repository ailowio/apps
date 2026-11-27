// PreToolUse guard do harness: impede que o agente LEIA arquivos .env reais.
// Escopo: só age quando a sessão roda na raiz do repositório (pasta acima de harness/, ex.: D:\apps) ou
// em subpasta dela. Fora disso, não faz nada. A raiz vem da localização deste script (ADR-002).
// Permite: .env.example / .env.sample / .env.template e a cópia `cp .env.example .env`.
// Entrada: JSON do hook no stdin. Saída: JSON com permissionDecision=deny, ou nada (permite).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

let inp = {};
try { inp = JSON.parse(fs.readFileSync(0, "utf8")); } catch { process.exit(0); }

const norm = (p) => String(p ?? "").replace(/\\/g, "/").toLowerCase();
const raiz = norm(path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..")).replace(/\/$/, "");
const cwd = norm(inp.cwd);
if (!(cwd === raiz || cwd.startsWith(raiz + "/"))) process.exit(0);

const SAFE_SUFFIX = /\.(example|sample|template)$/i;
const isSecretEnvName = (name) => /^\.env(\..+)?$/i.test(name) && !SAFE_SUFFIX.test(name);
const isSecretEnvPath = (p) => {
  const base = String(p ?? "").replace(/\\/g, "/").split("/").pop() ?? "";
  return isSecretEnvName(base);
};

const tool = inp.tool_name;
const ti = inp.tool_input ?? {};
let blocked = false;

if (["Read", "Grep", "Glob", "NotebookEdit"].includes(tool)) {
  blocked = [ti.file_path, ti.path, ti.pattern, ti.glob, ti.notebook_path].some(isSecretEnvPath);
} else if (tool === "Bash" || tool === "PowerShell") {
  const cmd = String(ti.command ?? "");
  // exceção legítima do setup: copiar o exemplo para criar o .env (sem ler o conteúdo)
  const isCopyOfExample = /^\s*(cp|copy|Copy-Item)\s+\S*\.env\.(example|sample|template)\s+\S*\.env\s*$/i.test(cmd);
  // git que só consulta o índice/ignore (não imprime conteúdo do arquivo)
  const isGitIndexQuery = /^\s*git\s+(check-ignore|ls-files|status)\b/i.test(cmd);
  if (!isCopyOfExample && !isGitIndexQuery) {
    const re = /(?:^|[\s"'`=\/\\(])(\.env(?:\.[\w.-]+)?)(?=$|[\s"'`;|&)<>])/gi;
    for (const m of cmd.matchAll(re)) {
      if (isSecretEnvName(m[1])) { blocked = true; break; }
    }
  }
}

if (blocked) {
  process.stdout.write(JSON.stringify({
    hookSpecificOutput: {
      hookEventName: "PreToolUse",
      permissionDecision: "deny",
      permissionDecisionReason:
        "Harness (SEC-01/IA-04): arquivos .env reais não podem ser lidos pelo agente. " +
        "Use .env.example (só nomes de variáveis). Se precisar de um valor, peça ao usuário para conferi-lo ou para definir a variável.",
    },
  }));
}
process.exit(0);
