// Central de skills do harness (ADR-002). Uso:
//   node harness/scripts/skills.mjs inventario                     # só lê: compara a central com as pastas de skills do usuário
//   node harness/scripts/skills.mjs instalar [--dry-run] [--forcar] # copia a central para ~/.claude, ~/.cursor e ~/.agents
//   node harness/scripts/skills.mjs importar <pasta> [--privada] [--excluir <subpasta>]...
//   node harness/scripts/skills.mjs catalogo                       # regenera harness/skills/CATALOGO.md
//   node harness/scripts/skills.mjs verificar                      # skills válidas, sem termo privado, catálogo em dia
// Públicas ficam em harness/skills/<nome>/; privadas em harness/skills/_privadas/<nome>/ (gitignored, nunca publicadas).
// Testes: node harness/scripts/test-skills.mjs
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { frontmatter, validarSkill, termosPrivados, padroesPessoais } from "./lib/verificacoes.mjs";

const HARNESS = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CENTRAL = process.env.HARNESS_SKILLS_CENTRAL || path.join(HARNESS, "skills");
const PRIVADAS = path.join(CENTRAL, "_privadas");
const DESTINOS = process.env.HARNESS_SKILLS_DESTINOS
  ? process.env.HARNESS_SKILLS_DESTINOS.split(path.delimiter).filter(Boolean)
  : [".claude", ".cursor", ".agents"].map((d) => path.join(os.homedir(), d, "skills"));
const STUB = "stub: sync_cursor_skills";

const lista = (d) => (fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).filter((e) => e.isDirectory() && !e.name.startsWith("_") && !e.name.startsWith(".")).map((e) => e.name).sort() : []);
const publicas = () => lista(CENTRAL).filter((n) => fs.existsSync(path.join(CENTRAL, n, "SKILL.md")));
const privadas = () => lista(PRIVADAS).filter((n) => fs.existsSync(path.join(PRIVADAS, n, "SKILL.md")));

function termosLocais() {
  const f = path.join(HARNESS, ".termos-privados.txt");
  const base = fs.existsSync(f) ? fs.readFileSync(f, "utf8").split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith("#")) : [];
  const extra = (process.env.HARNESS_TERMOS_PRIVADOS || "").split(",").map((s) => s.trim()).filter(Boolean);
  return [...base, ...extra];
}

function arquivos(dir) {
  const out = [];
  (function w(d) {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) { if (e.name !== "node_modules" && e.name !== "__pycache__") w(p); } else out.push(p);
    }
  })(dir);
  return out.sort();
}

const assinatura = (dir) => (fs.existsSync(dir) ? arquivos(dir).map((f) => path.relative(dir, f).replace(/\\/g, "/") + "\0" + fs.readFileSync(f, "utf8").replace(/\r\n/g, "\n")).join("\n") : null);
const ehStub = (dir) => { const s = path.join(dir, "SKILL.md"); return fs.existsSync(s) && fs.readFileSync(s, "utf8").includes(STUB); };

/** Achados de privacidade em todos os arquivos de texto de uma skill. */
export function achadosPrivados(dir) {
  const termos = termosLocais();
  const achados = [];
  for (const f of arquivos(dir)) {
    if (!/\.(md|txt|json|ya?ml|toml|py|mjs|js|sh|ps1|html)$/i.test(f)) continue;
    const t = fs.readFileSync(f, "utf8");
    for (const a of [...termosPrivados(t, termos), ...padroesPessoais(t)]) achados.push(`${path.relative(dir, f)}: ${a}`);
  }
  return achados;
}

function lerTerceiros() {
  const f = path.join(CENTRAL, "terceiros.json");
  return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : [];
}

const umaLinha = (s) => String(s || "").replace(/\s+/g, " ").trim().replace(/\|/g, "\\|");
const primeiraFrase = (s) => {
  const t = umaLinha(s);
  const m = t.match(/^(.{20,}?[.!?])\s/);
  const f = m ? m[1] : t;
  return f.length <= 200 ? f : f.slice(0, 200).replace(/\s+\S*$/, "") + "…";
};

/** Conteúdo esperado do CATALOGO.md (só públicas e terceiros; privadas nunca aparecem). */
export function catalogoMarkdown() {
  const linhas = [
    "<!-- Gerado por: node harness/scripts/skills.mjs catalogo. Não edite à mão. -->",
    "",
    "# Catálogo de skills do harness",
    "",
    "Skills são manuais de tarefa que o agente de IA lê quando o assunto aparece. Critério de entrada e decisão: [ADR-002](../docs/adr/002-onboarding-multiferramenta-e-central-de-skills.md).",
    "",
    "**Instalar as skills desta pasta** em Claude Code, Cursor e Codex (todas as pastas de usuário): primeiro `node harness/scripts/skills.mjs instalar --dry-run` para ver o que muda, depois `node harness/scripts/skills.mjs instalar`.",
    "",
    "## Skills do harness",
    "",
    "| Skill | Para que serve |",
    "|---|---|",
  ];
  for (const n of publicas()) {
    const fm = frontmatter(fs.readFileSync(path.join(CENTRAL, n, "SKILL.md"), "utf8")) || {};
    linhas.push(`| [\`${n}\`](${n}/SKILL.md) | ${primeiraFrase(fm.description)} |`);
  }
  const terc = lerTerceiros();
  if (terc.length) {
    linhas.push("", "## De terceiros (instale pela origem; não copiamos)", "", "| Skill / plugin | Para que serve | Licença | Como instalar |", "|---|---|---|---|");
    for (const s of terc) linhas.push(`| [${umaLinha(s.nome)}](${s.origem}) | ${umaLinha(s.para_que)} | ${umaLinha(s.licenca)} | ${umaLinha(s.instalar)} |`);
  }
  linhas.push("");
  return linhas.join("\n");
}

function copiar(orig, dest, excluir = []) {
  fs.mkdirSync(dest, { recursive: true });
  for (const e of fs.readdirSync(orig, { withFileTypes: true })) {
    if (excluir.includes(e.name) || e.name === "node_modules" || e.name === "__pycache__") continue;
    const a = path.join(orig, e.name), b = path.join(dest, e.name);
    if (e.isDirectory()) copiar(a, b, []); else fs.copyFileSync(a, b);
  }
}

function instalar({ dry, forcar }) {
  const fontes = [...publicas().map((n) => [n, path.join(CENTRAL, n)]), ...privadas().map((n) => [n, path.join(PRIVADAS, n)])];
  if (!fontes.length) { console.log("Central vazia: nada a instalar."); return 0; }
  const carimbo = new Date().toISOString().replace(/[:.]/g, "-");
  let pulados = 0;
  for (const dest of DESTINOS) {
    console.log(`\n${dest}`);
    for (const [nome, orig] of fontes) {
      const alvo = path.join(dest, nome);
      const atual = assinatura(alvo);
      let acao;
      if (atual === null) acao = "criar";
      else if (atual === assinatura(orig)) acao = "igual";
      else if (ehStub(alvo)) acao = "stub";
      else acao = forcar ? "forcar" : "diferente";
      const rotulo = { criar: "criar     ", igual: "igual     ", stub: "stub      ", forcar: "sobrescr. ", diferente: "diferente " }[acao];
      const nota = { stub: "(substitui o stub pela skill completa)", diferente: "(mantida: use --forcar para sobrescrever)", forcar: "(com backup)" }[acao] || "";
      console.log(`  ${rotulo}${nome} ${nota}`.trimEnd());
      if (acao === "diferente") pulados++;
      if (dry || acao === "igual" || acao === "diferente") continue;
      if (acao === "stub" || acao === "forcar") {
        const bk = path.join(path.dirname(dest), "skills-backup-harness", carimbo, nome);
        copiar(alvo, bk);
        fs.rmSync(alvo, { recursive: true, force: true });
      }
      copiar(orig, alvo);
    }
  }
  console.log(dry ? "\n(dry-run: nada foi gravado)" : "\nInstalação concluída.");
  if (pulados) console.log(`${pulados} skill(s) mantida(s) porque a versão instalada é diferente da central.`);
  return 0;
}

function importar(args) {
  const orig = args.find((a) => !a.startsWith("--") && args[args.indexOf(a) - 1] !== "--excluir" && args[args.indexOf(a) - 1] !== "--nome");
  if (!orig || !fs.existsSync(path.join(orig, "SKILL.md"))) { console.error("Uso: importar <pasta-da-skill> [--privada] [--excluir <subpasta>]... (a pasta precisa ter SKILL.md)"); return 2; }
  const privada = args.includes("--privada");
  const excluir = args.flatMap((a, i) => (a === "--excluir" ? [args[i + 1]] : []));
  const nome = path.basename(path.resolve(orig));
  const problemas = validarSkill(fs.readFileSync(path.join(orig, "SKILL.md"), "utf8"), nome);
  if (problemas.length) { console.error(`SKILL.md inválido: ${problemas.join("; ")}`); return 1; }
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "skill-import-"));
  copiar(orig, path.join(tmp, nome), excluir);
  if (!privada) {
    const achados = achadosPrivados(path.join(tmp, nome));
    if (achados.length) {
      fs.rmSync(tmp, { recursive: true, force: true });
      console.error(`BLOQUEADO: '${nome}' iria para a central PÚBLICA com dado privado:`);
      for (const a of achados) console.error("  - " + a);
      console.error("Anonimize na origem, use --excluir <subpasta> ou importe com --privada.");
      return 1;
    }
  }
  const destino = path.join(privada ? PRIVADAS : CENTRAL, nome);
  if (fs.existsSync(destino)) fs.rmSync(destino, { recursive: true, force: true });
  copiar(path.join(tmp, nome), destino);
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`Importada: ${nome} → ${path.relative(process.cwd(), destino) || destino}${privada ? " (privada, não publicada)" : ""}`);
  if (!privada) console.log("Lembre de rodar: node harness/scripts/skills.mjs catalogo");
  return 0;
}

function verificar() {
  const p = [];
  for (const n of publicas()) {
    for (const x of validarSkill(fs.readFileSync(path.join(CENTRAL, n, "SKILL.md"), "utf8"), n)) p.push(`${n}: ${x}`);
    for (const a of achadosPrivados(path.join(CENTRAL, n))) p.push(`${n}: dado privado em ${a}`);
  }
  for (const n of privadas()) for (const x of validarSkill(fs.readFileSync(path.join(PRIVADAS, n, "SKILL.md"), "utf8"), n)) p.push(`_privadas/${n}: ${x}`);
  const cat = path.join(CENTRAL, "CATALOGO.md");
  if (!fs.existsSync(cat) || fs.readFileSync(cat, "utf8").replace(/\r\n/g, "\n") !== catalogoMarkdown()) p.push("CATALOGO.md desatualizado: rode 'catalogo'");
  if (p.length) { console.log(`${p.length} problema(s):`); for (const x of p) console.log("  - " + x); return 1; }
  console.log(`Central OK: ${publicas().length} pública(s), ${privadas().length} privada(s) local(is), ${lerTerceiros().length} de terceiros.`);
  return 0;
}

function inventario() {
  const central = new Map([...publicas().map((n) => [n, path.join(CENTRAL, n)]), ...privadas().map((n) => [n, path.join(PRIVADAS, n)])]);
  for (const dest of DESTINOS) {
    console.log(`\n${dest}`);
    const nomes = lista(dest).filter((n) => fs.existsSync(path.join(dest, n, "SKILL.md")));
    if (!nomes.length) { console.log("  (vazia)"); continue; }
    for (const n of nomes) {
      const d = path.join(dest, n);
      const st = !central.has(n) ? "fora da central" : assinatura(d) === assinatura(central.get(n)) ? "igual à central" : ehStub(d) ? "stub" : "diferente da central";
      console.log(`  ${n.padEnd(34)} ${st}`);
    }
  }
  return 0;
}

const ehPrincipal = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (ehPrincipal) {
  const [cmd, ...args] = process.argv.slice(2);
  let code;
  if (cmd === "instalar") code = instalar({ dry: args.includes("--dry-run"), forcar: args.includes("--forcar") });
  else if (cmd === "importar") code = importar(args);
  else if (cmd === "catalogo") { fs.mkdirSync(CENTRAL, { recursive: true }); fs.writeFileSync(path.join(CENTRAL, "CATALOGO.md"), catalogoMarkdown()); console.log("CATALOGO.md atualizado."); code = 0; }
  else if (cmd === "verificar") code = verificar();
  else if (cmd === "inventario") code = inventario();
  else { console.log("Comandos: inventario · instalar [--dry-run] [--forcar] · importar <pasta> [--privada] [--excluir <sub>] · catalogo · verificar"); code = cmd ? 2 : 0; }
  process.exit(code);
}
