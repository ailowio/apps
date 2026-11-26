// Registro de lições aprendidas do harness (MC-02/10/16/17).
// Uso:
//   node harness/scripts/licoes.mjs status            painel: abertas, vencidas, recorrências
//   node harness/scripts/licoes.mjs nova "<título>"   cria nova lição a partir do template
//   node harness/scripts/licoes.mjs check             sai com código 1 se houver ação/verificação vencida
// Também é importado por session-start.mjs (funções exportadas).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
export const HARNESS = path.resolve(HERE, "..");
export const DIR = path.join(HARNESS, "aprendizado", "licoes");
const TEMPLATE = path.join(HARNESS, "templates", "licao-aprendida.md");

export const STATUS = ["aberta", "em-acao", "verificar", "encerrada", "sem-acao"];
export const REQUIRED = ["id", "titulo", "data", "tipo", "severidade", "escopo", "categoria", "status"];

export function hoje() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

export function parseFrontmatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return null;
  const fm = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([a-z_]+):\s*(.*)$/i);
    if (!kv) continue;
    fm[kv[1]] = kv[2].replace(/\s+#.*$/, "").trim();
  }
  return fm;
}

export function carregar() {
  if (!fs.existsSync(DIR)) return [];
  return fs.readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .sort()
    .map((f) => {
      const fm = parseFrontmatter(fs.readFileSync(path.join(DIR, f), "utf8")) ?? {};
      return { arquivo: f, ...fm, recorrencia: Number(fm.recorrencia || 1) };
    });
}

const ativa = (l) => ["aberta", "em-acao"].includes(l.status);

export function resumo(licoes = carregar(), dia = hoje()) {
  const abertas = licoes.filter((l) => !["encerrada", "sem-acao"].includes(l.status));
  const vencidas = licoes.filter((l) =>
    (ativa(l) && l.prazo_acao && l.prazo_acao < dia) ||
    (l.status === "verificar" && l.verificar_em && l.verificar_em < dia));
  const porCategoria = {};
  for (const l of licoes) {
    const c = l.categoria || "(sem categoria)";
    porCategoria[c] = (porCategoria[c] || 0) + l.recorrencia;
  }
  const recorrentes = Object.entries(porCategoria).filter(([, n]) => n >= 2).sort((a, b) => b[1] - a[1]);
  const comAcao = licoes.filter((l) => l.nivel_acao);
  const altas = comAcao.filter((l) => ["eliminar", "automatizar"].includes(l.nivel_acao));
  return {
    total: licoes.length,
    abertas,
    vencidas,
    recorrentes,
    pctMecanismo: comAcao.length ? Math.round((100 * altas.length) / comAcao.length) : null,
  };
}

function slugify(s) {
  return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 50) || "licao";
}

export function nova(titulo) {
  if (!titulo) throw new Error('Informe o título: node harness/scripts/licoes.mjs nova "<título>"');
  fs.mkdirSync(DIR, { recursive: true });
  const nums = carregar().map((l) => Number(String(l.id || "").replace(/\D/g, ""))).filter(Boolean);
  const id = "L-" + String((nums.length ? Math.max(...nums) : 0) + 1).padStart(4, "0");
  const dia = hoje();
  const tpl = fs.readFileSync(TEMPLATE, "utf8")
    .replaceAll("{{ID}}", id).replaceAll("{{DATA}}", dia).replaceAll("{{TITULO}}", titulo.replace(/\r?\n/g, " "));
  const arquivo = path.join(DIR, `${dia}-${id}-${slugify(titulo)}.md`);
  fs.writeFileSync(arquivo, tpl, "utf8");
  return { id, arquivo };
}

function imprimirStatus() {
  const lic = carregar();
  const r = resumo(lic);
  console.log(`Lições: ${r.total} no total · ${r.abertas.length} não encerradas · ${r.vencidas.length} vencidas` +
    (r.pctMecanismo !== null ? ` · ${r.pctMecanismo}% das ações em nível eliminar/automatizar` : ""));
  if (r.abertas.length) {
    console.log("\nNão encerradas:");
    for (const l of r.abertas) {
      const venc = r.vencidas.includes(l) ? "  ⚠ VENCIDA" : "";
      console.log(`  ${l.id}  [${l.status}] ${l.severidade || ""} ${l.categoria || ""} — ${l.titulo}` +
        `  (dono: ${l.dono || "?"}, prazo: ${l.prazo_acao || "?"}, verificar: ${l.verificar_em || "?"})${venc}`);
    }
  }
  if (r.recorrentes.length) {
    console.log("\nCategorias com recorrência (MC-11 — escalar o nível da ação):");
    for (const [c, n] of r.recorrentes) console.log(`  ${c}: ${n}`);
  }
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;
if (isMain) {
  const [cmd, ...rest] = process.argv.slice(2);
  try {
    if (cmd === "nova") {
      const { id, arquivo } = nova(rest.join(" "));
      console.log(`${id} criada: ${arquivo}`);
      console.log("Preencha cabeçalho (tipo, gatilho, severidade, categoria, dono, prazo_acao, verificar_em) e a pergunta 2.");
    } else if (cmd === "check") {
      const r = resumo();
      if (r.vencidas.length) {
        console.error(`${r.vencidas.length} lição(ões) com ação/verificação vencida: ${r.vencidas.map((l) => l.id).join(", ")}`);
        process.exit(1);
      }
      console.log("Nenhuma ação ou verificação vencida.");
    } else {
      imprimirStatus();
    }
  } catch (e) {
    console.error(e.message);
    process.exit(2);
  }
}
