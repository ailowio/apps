// Validação do harness (nasceu da lição L-0004): rode após qualquer mudança em harness/.
//   node harness/scripts/check-harness.mjs
// Verifica: (1) todo ID de regra citado existe em practices/; (2) links relativos de markdown apontam
// para arquivos existentes; (3) cabeçalho das lições está completo e com status válido;
// (4) lições ativas citam lições existentes e respeitam o limite de 25 itens.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { carregar, REQUIRED, STATUS } from "./licoes.mjs";

const HARNESS = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const APPS = path.resolve(HARNESS, "..");
const RAW = new Set(["auloes", "modules", "inventory", "scripts", "_scratch", "bibliography", "exports"]);
const PREFIX = "PROC|GIT|CODE|TEST|CI|ENV|SEC|OPS|OBS|ARQ|DOC|PERF|IA|AUD|MC";
const problemas = [];

const arquivos = [];
(function walk(d, top) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    if (e.name === "node_modules" || e.name === ".auth" || e.name === "_tmp") continue;
    const p = path.join(d, e.name);
    if (e.isDirectory()) { if (!(top && RAW.has(e.name))) walk(p, false); }
    else if (/\.(md|mdc|ya?ml)$/.test(e.name)) arquivos.push(p);
  }
})(HARNESS, true);
for (const f of ["CLAUDE.md", "README.md"]) if (fs.existsSync(path.join(APPS, f))) arquivos.push(path.join(APPS, f));

// (1) IDs definidos
const definidos = new Set();
for (const f of fs.readdirSync(path.join(HARNESS, "practices"))) {
  const t = fs.readFileSync(path.join(HARNESS, "practices", f), "utf8");
  for (const m of t.matchAll(new RegExp(`^\\|\\s*((?:${PREFIX})-\\d\\d)\\s*\\|`, "gm"))) definidos.add(m[1]);
}
const refRe = new RegExp(`\\b(${PREFIX})-(\\d\\d)(?:\\.\\.(\\d\\d))?`, "g");
for (const f of arquivos) {
  const t = fs.readFileSync(f, "utf8");
  const rel = path.relative(APPS, f);
  for (const m of t.matchAll(refRe)) {
    for (const id of [`${m[1]}-${m[2]}`, m[3] && `${m[1]}-${m[3]}`].filter(Boolean)) {
      if (!definidos.has(id)) problemas.push(`regra inexistente ${id} citada em ${rel}`);
    }
  }
  // (2) links relativos
  for (const m of t.matchAll(/\]\((?!https?:|#|mailto:)([^)\s]+)\)/g)) {
    const alvo = m[1].split("#")[0];
    if (alvo && !fs.existsSync(path.resolve(path.dirname(f), alvo))) problemas.push(`link quebrado em ${rel} -> ${alvo}`);
  }
}

// (3) lições
const licoes = carregar();
const ids = new Set();
for (const l of licoes) {
  for (const k of REQUIRED) if (!l[k]) problemas.push(`lição ${l.arquivo}: campo obrigatório vazio "${k}"`);
  if (l.status && !STATUS.includes(l.status)) problemas.push(`lição ${l.arquivo}: status inválido "${l.status}"`);
  if (ids.has(l.id)) problemas.push(`lição ${l.arquivo}: id duplicado ${l.id}`);
  ids.add(l.id);
  if (["aberta", "em-acao"].includes(l.status) && (!l.dono || !l.prazo_acao))
    problemas.push(`lição ${l.id}: aberta sem dono ou prazo_acao (MC-06)`);
}

// (4) lições ativas
const ativasPath = path.join(HARNESS, "aprendizado", "licoes-ativas.md");
if (fs.existsSync(ativasPath)) {
  const t = fs.readFileSync(ativasPath, "utf8");
  const itens = t.split(/\r?\n/).filter((l) => /^\d+\.\s/.test(l));
  if (itens.length > 25) problemas.push(`licoes-ativas.md tem ${itens.length} itens (máx. 25, MC-13)`);
  for (const m of t.matchAll(/\bL-\d{4}\b/g)) if (!ids.has(m[0])) problemas.push(`licoes-ativas.md cita ${m[0]}, que não existe`);
}

console.log(`Regras definidas: ${definidos.size} · arquivos verificados: ${arquivos.length} · lições: ${licoes.length}`);
if (problemas.length) {
  console.log(`\n${problemas.length} problema(s):`);
  for (const p of problemas) console.log("  - " + p);
  process.exit(1);
}
console.log("Harness OK: IDs, links, lições e lições ativas consistentes.");
