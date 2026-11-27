// Testes do skills.mjs (rode: node harness/scripts/test-skills.mjs). Tudo em pastas temporárias:
// a central e os destinos vêm de HARNESS_SKILLS_CENTRAL e HARNESS_SKILLS_DESTINOS.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const SCRIPT = path.join(path.dirname(fileURLToPath(import.meta.url)), "skills.mjs");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "skills-test-"));
const central = path.join(tmp, "central");
const d1 = path.join(tmp, "dest1", "skills");
const d2 = path.join(tmp, "dest2", "skills");
const env = { ...process.env, HARNESS_SKILLS_CENTRAL: central, HARNESS_SKILLS_DESTINOS: [d1, d2].join(path.delimiter), HARNESS_TERMOS_PRIVADOS: "acme-secreta" };
const run = (...args) => spawnSync("node", [SCRIPT, ...args], { env, encoding: "utf8" });
const escreve = (p, t) => { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, t); };
const skill = (nome, corpo = "corpo") => `---\nname: ${nome}\ndescription: Faz ${nome}.\n---\n${corpo}\n`;
const hashDir = (d) => {
  if (!fs.existsSync(d)) return "vazio";
  const partes = [];
  (function w(x) { for (const e of fs.readdirSync(x, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    const p = path.join(x, e.name); if (e.isDirectory()) w(p); else partes.push(path.relative(d, p) + ":" + fs.readFileSync(p, "utf8"));
  } })(d);
  return partes.join("|");
};

let fail = 0;
const t = (nome, ok, extra = "") => { if (!ok) fail++; console.log(`${ok ? "OK  " : "FAIL"} ${nome}${ok ? "" : "  " + extra}`); };

// central: 1 pública, 1 privada, terceiros.json
escreve(path.join(central, "alfa", "SKILL.md"), skill("alfa"));
escreve(path.join(central, "alfa", "ref", "x.md"), "apoio");
escreve(path.join(central, "_privadas", "beta", "SKILL.md"), skill("beta", "cliente acme-secreta"));
escreve(path.join(central, "terceiros.json"), JSON.stringify([{ nome: "superpowers", para_que: "fluxo", origem: "https://github.com/obra/superpowers", licenca: "MIT", instalar: "/plugin install superpowers@claude-plugins-official" }]));
// destino 2 já tem 'alfa' diferente (feita à mão) e 'beta' como stub
escreve(path.join(d2, "alfa", "SKILL.md"), skill("alfa", "versão local editada"));
escreve(path.join(d2, "beta", "SKILL.md"), skill("beta", "<!-- stub: sync_cursor_skills -->"));

console.log("— instalar --dry-run não grava nada —");
const antes = hashDir(path.join(tmp, "dest1")) + hashDir(path.join(tmp, "dest2"));
const dry = run("instalar", "--dry-run");
t("dry-run sai com 0", dry.status === 0, dry.stderr);
t("dry-run não muda os destinos", antes === hashDir(path.join(tmp, "dest1")) + hashDir(path.join(tmp, "dest2")));
t("dry-run anuncia criar alfa em dest1", /criar\s+alfa/.test(dry.stdout), dry.stdout);
t("dry-run marca alfa diferente em dest2", /diferente\s+alfa/.test(dry.stdout), dry.stdout);
t("dry-run marca stub de beta para substituir", /stub\s+beta/.test(dry.stdout), dry.stdout);

console.log("— instalar —");
const ins = run("instalar");
t("instalar sai com 0", ins.status === 0, ins.stderr);
t("cria alfa (com subpasta) em dest1", fs.existsSync(path.join(d1, "alfa", "ref", "x.md")));
t("cria a privada beta em dest1", fs.existsSync(path.join(d1, "beta", "SKILL.md")));
t("NÃO sobrescreve alfa diferente sem --forcar", fs.readFileSync(path.join(d2, "alfa", "SKILL.md"), "utf8").includes("versão local editada"));
t("substitui o stub de beta", fs.readFileSync(path.join(d2, "beta", "SKILL.md"), "utf8").includes("acme-secreta"));
t("faz backup do stub substituído", fs.existsSync(path.join(tmp, "dest2", "skills-backup-harness")));
const ins2 = run("instalar", "--forcar");
t("--forcar sobrescreve alfa diferente", !fs.readFileSync(path.join(d2, "alfa", "SKILL.md"), "utf8").includes("versão local editada"), ins2.stdout);
t("segunda instalação fica 'igual'", /igual\s+alfa/.test(run("instalar", "--dry-run").stdout));

console.log("— importar —");
const orig = path.join(tmp, "origem");
escreve(path.join(orig, "gama", "SKILL.md"), skill("gama", "fala com a acme-secreta"));
const imp = run("importar", path.join(orig, "gama"));
t("importar pública com termo privado é BLOQUEADO", imp.status !== 0 && !fs.existsSync(path.join(central, "gama")), imp.stdout + imp.stderr);
const impP = run("importar", path.join(orig, "gama"), "--privada");
t("importar como privada é permitido", impP.status === 0 && fs.existsSync(path.join(central, "_privadas", "gama", "SKILL.md")), impP.stderr);
escreve(path.join(orig, "delta", "SKILL.md"), skill("delta"));
escreve(path.join(orig, "delta", "historico", "p.md"), "acme-secreta");
const impX = run("importar", path.join(orig, "delta"), "--excluir", "historico");
t("importar com --excluir deixa a pasta de fora", impX.status === 0 && !fs.existsSync(path.join(central, "delta", "historico")), impX.stdout + impX.stderr);

console.log("— catalogo e verificar —");
const cat = run("catalogo");
const md = fs.existsSync(path.join(central, "CATALOGO.md")) ? fs.readFileSync(path.join(central, "CATALOGO.md"), "utf8") : "";
t("catalogo lista pública e terceiros", cat.status === 0 && md.includes("alfa") && md.includes("superpowers"), cat.stderr);
t("catalogo NÃO cita privadas", !md.includes("beta") && !md.includes("gama"));
t("verificar passa com catálogo em dia", run("verificar").status === 0);
escreve(path.join(central, "alfa", "SKILL.md"), skill("alfa", "agora cita acme-secreta"));
t("verificar reprova pública com termo privado", run("verificar").status !== 0);

fs.rmSync(tmp, { recursive: true, force: true });
console.log(fail ? `\n${fail} FALHA(S)` : "\nTodos os testes passaram.");
process.exit(fail ? 1 : 0);
