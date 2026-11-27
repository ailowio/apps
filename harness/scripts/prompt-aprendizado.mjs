// UserPromptSubmit hook do harness (MC-01/MC-14): quando a mensagem do usuário indica falha ou correção,
// lembra o agente de transformar isso em lição depois de resolver. Não bloqueia nada.
// Escopo: só age quando a sessão roda na raiz do repositório (pasta acima de harness/, ex.: D:\apps) ou
// em subpasta dela. A raiz vem da localização deste script (ADR-002).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

let inp = {};
try { inp = JSON.parse(fs.readFileSync(0, "utf8")); } catch { process.exit(0); }

const norm = (p) => String(p ?? "").replace(/\\/g, "/").toLowerCase();
const raiz = norm(path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..")).replace(/\/$/, "");
const cwd = norm(inp.cwd);
if (!(cwd === raiz || cwd.startsWith(raiz + "/"))) process.exit(0);

const prompt = String(inp.prompt ?? "");
const SINAIS = new RegExp(
  "\\b(errad[oa]s?|errou|erro[s]?|bug|quebr(ou|ado|ada|ando)|falh(ou|ando|a)|regress[aã]o|incidente|" +
  "rollback|n[aã]o funcion(a|ou)|n[aã]o (era|é|e) (isso|assim)|de novo|outra vez|esqueceu|" +
  "deu ruim|parou de funcionar|caiu)\\b", "i");

if (SINAIS.test(prompt)) {
  process.stdout.write(JSON.stringify({
    hookSpecificOutput: {
      hookEventName: "UserPromptSubmit",
      additionalContext:
        "HARNESS (MC-01/MC-14): a mensagem pode indicar uma falha ou uma correção ao agente. " +
        "Primeiro resolva. Depois, SE for de fato uma falha/quase-erro/correção: verifique se já existe lição parecida " +
        "(node harness/scripts/licoes.mjs status) — se sim, incremente a recorrência e escale o nível da ação (MC-11); " +
        "se não, registre (node harness/scripts/licoes.mjs nova \"<título>\") seguindo harness/checklists/aprendizado.md " +
        "(análise sem culpa, ação no nível mais alto possível). Se não for falha, ignore este lembrete.",
    },
  }));
}
process.exit(0);
