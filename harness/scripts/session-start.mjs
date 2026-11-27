// SessionStart hook do harness: lembra o gate de leitura e checa se o app tem tier + CLAUDE.md.
// Escopo: só age quando a sessão roda na raiz do repositório (a pasta acima de harness/, ex.: D:\apps) ou
// em qualquer subpasta dela. Fora disso, não faz nada. A raiz vem da localização deste script (ADR-002).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const norm = (p) => p.replace(/\\/g, "/");
const raizLow = norm(RAIZ).toLowerCase().replace(/\/$/, "");

let inp = {};
try { inp = JSON.parse(fs.readFileSync(0, "utf8")); } catch { /* sem stdin: segue com cwd do processo */ }

const cwdRaw = String(inp.cwd ?? process.cwd());
const cwd = norm(cwdRaw);
const low = cwd.toLowerCase();
if (!(low === raizLow || low.startsWith(raizLow + "/"))) process.exit(0);

const rest = cwd.slice(raizLow.length).replace(/^\//, "");
const seg = rest.split("/")[0];
const NOT_APPS = new Set(["", "harness", "_scratch", ".cursor", ".claude", ".git"]);
const lines = [
  `HARNESS ATIVO (${RAIZ}). Antes de qualquer trabalho: ler harness/PROTOCOLO.md e cumprir o gate de leitura (§1): ` +
    `tipo de tarefa → tier S/A/B → IDs de regra → critérios de aceite mensuráveis. Só depois implementar (test-first).`,
  "Auditoria (4 pilares: acessos, mudanças, rotinas, interfaces): ler harness/practices/auditoria-governanca.md e deixar evidência.",
  "Proibido ler .env reais; ações irreversíveis (push, deploy, migração em produção, reset --hard, down -v) só com pedido explícito.",
];
const warnings = [];

if (!NOT_APPS.has(seg.toLowerCase())) {
  const appDir = path.join(RAIZ, seg);
  const hasClaude = fs.existsSync(path.join(appDir, "CLAUDE.md")) || fs.existsSync(path.join(appDir, "AGENTS.md"));
  let tier = null;
  try {
    const readme = fs.readFileSync(path.join(appDir, "README.md"), "utf8");
    const m = readme.match(/tier[^\n]{0,12}?\b([SAB])\b/i);
    if (m) tier = m[1].toUpperCase();
  } catch { /* sem README */ }
  lines.push(`App detectado: ${seg}` + (tier ? ` — tier ${tier} (README).` : "."));
  if (!tier) warnings.push(`App '${seg}' sem TIER declarado no README (formato: "Tier: S|A|B"). Declare/pergunte antes de implementar (PROTOCOLO §3).`);
  if (!hasClaude) warnings.push(`App '${seg}' sem CLAUDE.md/AGENTS.md próprio. Criar a partir de harness/templates/app-CLAUDE.md.`);
} else if (seg === "") {
  lines.push(`Sessão na raiz de ${RAIZ}. Novo por aqui? Digite /comecar (onboarding). Se for trabalhar num app, entre na pasta do app ou informe qual.`);
}

// Aprendizado (MC-13/16/19): resumo do registro de lições
try {
  const { resumo } = await import("./licoes.mjs");
  const r = resumo();
  if (r.total) {
    let s = `Aprendizado: ${r.total} lição(ões) registradas, ${r.abertas.length} não encerradas.` +
      " Lições ativas para agentes: harness/aprendizado/licoes-ativas.md (siga-as)." +
      " Ao começar trabalho numa categoria, consulte lições dela (MC-19): node harness/scripts/licoes.mjs status.";
    if (r.recorrentes.length) s += ` Categorias recorrentes: ${r.recorrentes.map(([c, n]) => `${c}(${n})`).join(", ")}.`;
    lines.push(s);
    if (r.vencidas.length) warnings.push(`${r.vencidas.length} lição(ões) com ação/verificação vencida: ${r.vencidas.map((l) => l.id).join(", ")} (MC-10).`);
  }
} catch { /* registro indisponível: não bloqueia a sessão */ }

const context = [...lines, ...warnings.map((w) => "ATENÇÃO: " + w)].join("\n");
process.stdout.write(JSON.stringify({
  hookSpecificOutput: { hookEventName: "SessionStart", additionalContext: context },
  ...(warnings.length ? { systemMessage: "Harness: " + warnings.join(" | ") } : {}),
}));
process.exit(0);
