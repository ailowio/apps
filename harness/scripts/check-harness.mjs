// Validação do harness (nasceu da lição L-0004): rode após qualquer mudança em harness/.
//   node harness/scripts/check-harness.mjs
// Verifica: (1) todo ID de regra citado existe em practices/; (2) links relativos de markdown apontam
// para arquivos existentes; (3) cabeçalho das lições está completo e com status válido;
// (4) lições ativas citam lições existentes e respeitam o limite de 25 itens;
// (5) nada publicado aponta para pasta que o git ignora (o link quebraria no clone público);
// (6) nada publicado tem termo privado (lista local harness/.termos-privados.txt) nem e-mail/pasta pessoal;
// (7) comandos de onboarding (Claude/Codex/Cursor/Gemini) e fichas de ambiente estão íntegros;
// (8) skills da central harness/skills/ são válidas e o CATALOGO.md está em dia (ADR-002).
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { carregar, REQUIRED, STATUS } from "./licoes.mjs";
import {
  linksRelativos, termosPrivados, padroesPessoais, nomeValido, validarSkill, validarToml, validarFicha, refsHarness,
} from "./lib/verificacoes.mjs";

const HARNESS = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const APPS = path.resolve(HARNESS, "..");
const RAW = new Set(["auloes", "modules", "inventory", "scripts", "_scratch", "bibliography", "exports"]);
const PREFIX = "PROC|GIT|CODE|TEST|CI|ENV|SEC|OPS|OBS|ARQ|DOC|PERF|IA|AUD|MC";
const problemas = [];

const arquivos = [];
(function walk(d, top) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    if (e.name === "node_modules" || e.name === ".auth" || e.name === "_tmp" || e.name === "_privadas") continue;
    const p = path.join(d, e.name);
    if (e.isDirectory()) { if (!(top && RAW.has(e.name))) walk(p, false); }
    else if (/\.(md|mdc|ya?ml)$/.test(e.name)) arquivos.push(p);
  }
})(HARNESS, true);
for (const f of ["CLAUDE.md", "README.md", "AGENTS.md", "GEMINI.md"]) if (fs.existsSync(path.join(APPS, f))) arquivos.push(path.join(APPS, f));

// Conjunto publicável = o que o git versionaria (rastreado + não rastreado e não ignorado).
const git = (args, input) => spawnSync("git", ["-C", APPS, ...args], { encoding: "utf8", input });
const lsr = git(["ls-files", "-co", "--exclude-standard"]);
const temGit = lsr.status === 0;
const publicaveis = new Set(temGit ? lsr.stdout.split(/\r?\n/).filter(Boolean) : []);
const relApps = (p) => path.relative(APPS, p).replace(/\\/g, "/");
const ignorados = (rels) => {
  if (!temGit || !rels.length) return new Set();
  const r = git(["check-ignore", "--no-index", "--stdin"], rels.join("\n") + "\n");
  return new Set(r.stdout.split(/\r?\n/).filter(Boolean));
};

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
  for (const alvo of linksRelativos(t)) {
    if (!fs.existsSync(path.resolve(path.dirname(f), alvo))) problemas.push(`link quebrado em ${rel} -> ${alvo}`);
  }
}

// (5) links de arquivos publicados para caminhos ignorados (existem no disco do autor, não no clone)
{
  const pares = [];
  for (const f of arquivos) {
    const rf = relApps(f);
    if (!publicaveis.has(rf)) continue;
    for (const alvo of linksRelativos(fs.readFileSync(f, "utf8"))) {
      const abs = path.resolve(path.dirname(f), alvo);
      const ra = relApps(abs);
      if (!ra.startsWith("..")) pares.push([rf, alvo, ra]);
    }
  }
  const ign = ignorados([...new Set(pares.map((p) => p[2]))]);
  for (const [rf, alvo, ra] of pares) if (ign.has(ra)) problemas.push(`link para pasta não publicada em ${rf} -> ${alvo} (gitignored)`);
}

// (6) privacidade do que é publicado
{
  const listaPath = path.join(HARNESS, ".termos-privados.txt");
  const termos = fs.existsSync(listaPath)
    ? fs.readFileSync(listaPath, "utf8").split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith("#"))
    : [];
  const TEXTO = /\.(md|mdc|mjs|js|json|toml|ya?ml|txt|ps1|py|sh|example)$|^\.gitignore$|\/\.gitignore$/;
  for (const rf of publicaveis) {
    if (!TEXTO.test(rf) || /^harness\/scripts\/test-[\w-]+\.mjs$/.test(rf)) continue;
    const abs = path.join(APPS, rf);
    if (!fs.existsSync(abs)) continue;
    const t = fs.readFileSync(abs, "utf8");
    const achados = [...termosPrivados(t, termos), ...padroesPessoais(t)];
    if (achados.length) problemas.push(`dado privado em ${rf}: ${[...new Set(achados)].join(", ")}`);
  }
}

// (7) onboarding: comandos por ferramenta e fichas de ambiente
{
  const confereRefs = (rel, t) => {
    for (const r of refsHarness(t)) if (!fs.existsSync(path.join(APPS, r))) problemas.push(`${rel} aponta para ${r}, que não existe`);
  };
  for (const base of [".claude/skills", ".agents/skills"]) {
    const d = path.join(APPS, base);
    if (!fs.existsSync(d)) continue;
    for (const nome of fs.readdirSync(d)) {
      const sk = path.join(d, nome, "SKILL.md");
      if (!fs.existsSync(sk)) { problemas.push(`${base}/${nome} sem SKILL.md`); continue; }
      const t = fs.readFileSync(sk, "utf8");
      for (const p of validarSkill(t, nome)) problemas.push(`${base}/${nome}/SKILL.md: ${p}`);
      confereRefs(`${base}/${nome}/SKILL.md`, t);
    }
  }
  const gd = path.join(APPS, ".gemini", "commands");
  if (fs.existsSync(gd)) {
    for (const f of fs.readdirSync(gd).filter((x) => x.endsWith(".toml"))) {
      const t = fs.readFileSync(path.join(gd, f), "utf8");
      if (!nomeValido(f.replace(/\.toml$/, ""))) problemas.push(`.gemini/commands/${f}: nome inválido (minúsculas ASCII e hífen)`);
      for (const p of validarToml(t)) problemas.push(`.gemini/commands/${f}: ${p}`);
      confereRefs(`.gemini/commands/${f}`, t);
    }
  }
  const fd = path.join(HARNESS, "onboarding", "ambiente");
  if (fs.existsSync(fd)) {
    for (const f of fs.readdirSync(fd).filter((x) => x.endsWith(".md") && x !== "README.md")) {
      const faltam = validarFicha(fs.readFileSync(path.join(fd, f), "utf8"));
      if (faltam.length) problemas.push(`ficha onboarding/ambiente/${f} sem seção: ${faltam.join(", ")}`);
    }
  }
}

// (8) central de skills
{
  const sd = path.join(HARNESS, "skills");
  if (fs.existsSync(sd)) {
    for (const nome of fs.readdirSync(sd, { withFileTypes: true }).filter((e) => e.isDirectory() && !e.name.startsWith("_")).map((e) => e.name)) {
      const sk = path.join(sd, nome, "SKILL.md");
      if (!fs.existsSync(sk)) { problemas.push(`skills/${nome} sem SKILL.md`); continue; }
      for (const p of validarSkill(fs.readFileSync(sk, "utf8"), nome)) problemas.push(`skills/${nome}/SKILL.md: ${p}`);
    }
    const { catalogoMarkdown } = await import("./skills.mjs");
    const cat = path.join(sd, "CATALOGO.md");
    const atual = fs.existsSync(cat) ? fs.readFileSync(cat, "utf8").replace(/\r\n/g, "\n") : "";
    if (atual !== catalogoMarkdown()) problemas.push("skills/CATALOGO.md desatualizado: rode node harness/scripts/skills.mjs catalogo");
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
