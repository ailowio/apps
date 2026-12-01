// Teste dos hooks do harness (rode: node harness/scripts/test-hooks.mjs).
// Os payloads são montados aqui, com JSON.stringify, exatamente como o Claude Code os envia.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dir = path.dirname(fileURLToPath(import.meta.url));
const run = (script, payload) =>
  spawnSync("node", [path.join(dir, script)], { input: JSON.stringify(payload), encoding: "utf8" });

const B = "\\";
const ENV = "." + "env"; // evita o literal no fonte
// Raiz do repositório = onde este script está (D:\apps na máquina do usuário master; qualquer pasta num clone). ADR-002.
const A = path.resolve(dir, "..", "..");
const AF = A.replace(/\\/g, "/");
let fail = 0;
const guard = (name, cwd, tool, key, val, expectDeny) => {
  const r = run("guard-env.mjs", { cwd, tool_name: tool, tool_input: { [key]: val } });
  const denied = r.stdout.includes('"permissionDecision":"deny"');
  const ok = r.status === 0 && denied === expectDeny;
  if (!ok) fail++;
  console.log(`${ok ? "OK  " : "FAIL"} guard  ${name.padEnd(46)} ${denied ? "bloqueado" : "permitido"}`);
};

console.log("— guard-env (PreToolUse) —");
guard("Read D:\\apps\\.env", A, "Read", "file_path", `${A}${B}${ENV}`, true);
guard("Read x\\.env.local", `${A}${B}x`, "Read", "file_path", `${A}${B}x${B}${ENV}.local`, true);
guard("Read .env.production (forward slash)", AF, "Read", "file_path", `${AF}/${ENV}.production`, true);
guard("Grep path = .env", A, "Grep", "path", `${A}${B}${ENV}`, true);
guard("Bash: cat .env", A, "Bash", "command", `cat ${ENV}`, true);
guard("Bash: cat /d/apps/.env | head", A, "Bash", "command", `cat /d/apps/${ENV} | head`, true);
guard("Bash: source .env.production", A, "Bash", "command", `source ${ENV}.production`, true);
guard("PowerShell: Get-Content .\\.env", A, "PowerShell", "command", `Get-Content .${B}${ENV}`, true);
guard("PowerShell: type D:\\apps\\.env", A, "PowerShell", "command", `type ${A}${B}${ENV}`, true);
guard("Bash: grep \"^\\.env\" .gitignore (leitura de .gitignore)", A, "Bash", "command", `grep -n "^${B}${ENV}" .gitignore`, true); // conservador: bloqueia
guard("Read .env.example", A, "Read", "file_path", `${A}${B}${ENV}.example`, false);
guard("Read README.md", A, "Read", "file_path", `${A}${B}README.md`, false);
guard("Bash: cat .env.example", A, "Bash", "command", `cat ${ENV}.example`, false);
guard("Bash: cp .env.example .env (setup)", A, "Bash", "command", `cp ${ENV}.example ${ENV}`, false);
guard("Bash: git check-ignore -v .env", A, "Bash", "command", `git check-ignore -v ${ENV}`, false);
guard("Bash: git status", A, "Bash", "command", "git status --short", false);
guard("Bash: git diff .env (imprimiria conteúdo)", A, "Bash", "command", `git diff ${ENV}`, true);
guard("Bash: npm run envcheck && echo dotenv", A, "Bash", "command", "npm run envcheck && echo dotenv", false);
guard("FORA de D:\\apps: Read .env", `C:${B}Users${B}usuario`, "Read", "file_path", `C:${B}x${B}${ENV}`, false);

// Raiz de mentira, com os hooks copiados e um registro de lições controlado: o aviso do session-start
// depende do registro e da data de hoje, então esses casos não podem ler o registro real.
const raizes = [];
const raizTemporaria = (prazos = []) => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "harness-clone-"));
  raizes.push(raiz);
  const sd = path.join(raiz, "harness", "scripts");
  const ld = path.join(raiz, "harness", "aprendizado", "licoes");
  fs.mkdirSync(sd, { recursive: true });
  fs.mkdirSync(ld, { recursive: true });
  for (const f of ["session-start.mjs", "guard-env.mjs", "prompt-aprendizado.mjs", "licoes.mjs"]) fs.copyFileSync(path.join(dir, f), path.join(sd, f));
  prazos.forEach((prazo, i) => fs.writeFileSync(path.join(ld, `L-${i + 1}.md`),
    `---\nid: L-000${i + 1}\nstatus: aberta\ncategoria: testes\nprazo_acao: ${prazo}\n---\n`));
  const runC = (script, payload) => spawnSync("node", [path.join(sd, script)], { input: JSON.stringify(payload), encoding: "utf8" });
  return { raiz, runC };
};
const emDia = raizTemporaria(["2999-01-01"]);
const vencida = raizTemporaria(["2000-01-01"]);

console.log("— session-start (SessionStart) —");
const ss = (name, ambiente, cwd, expect, trecho = "") => {
  const r = ambiente.runC("session-start.mjs", { cwd });
  let ok = r.status === 0;
  if (expect === "silent") ok = ok && r.stdout === "";
  if (expect === "context") ok = ok && r.stdout.includes("HARNESS ATIVO") && !r.stdout.includes("systemMessage");
  if (expect === "warn") ok = ok && r.stdout.includes("systemMessage") && r.stdout.includes(trecho);
  if (!ok) fail++;
  console.log(`${ok ? "OK  " : "FAIL"} start  ${name.padEnd(46)} ${expect}`);
};
ss("raiz do repositório, lições em dia", emDia, emDia.raiz, "context");
ss("pasta harness, lições em dia", emDia, path.join(emDia.raiz, "harness"), "context");
ss("app sem tier/CLAUDE.md", emDia, path.join(emDia.raiz, "_nao_existe"), "warn", "sem TIER");
ss("raiz com lição vencida", vencida, vencida.raiz, "warn", "L-0001");
ss("cwd fora do repositório", emDia, `C:${B}Users${B}usuario`, "silent");

console.log("— session-start: resumo do registro de lições —");
{
  const r = run("session-start.mjs", { cwd: A });
  const ok = r.stdout.includes("Aprendizado:") && r.stdout.includes("licoes-ativas.md");
  if (!ok) fail++;
  console.log(`${ok ? "OK  " : "FAIL"} start  ${"contexto inclui resumo de lições".padEnd(46)}`);
}

console.log("— prompt-aprendizado (UserPromptSubmit) —");
const pa = (name, cwd, prompt, expectRemind) => {
  const r = run("prompt-aprendizado.mjs", { cwd, prompt });
  const reminded = r.stdout.includes("MC-01/MC-14");
  const ok = r.status === 0 && reminded === expectRemind;
  if (!ok) fail++;
  console.log(`${ok ? "OK  " : "FAIL"} prompt ${name.padEnd(46)} ${reminded ? "lembrou" : "silencioso"}`);
};
pa("\"isso está errado, quebrou o build\"", A, "isso está errado, quebrou o build", true);
pa("\"não era isso que eu pedi\"", A, "não era isso que eu pedi", true);
pa("\"deu erro de novo no deploy\"", A, "deu erro de novo no deploy", true);
pa("\"crie a tela de cadastro\" (neutro)", A, "crie a tela de cadastro de clientes", false);
pa("\"gere o pdf\" (neutro)", A, "gere o pdf para whatsapp", false);
pa("falha fora de D:\\apps", `C:${B}Users${B}usuario`, "quebrou tudo", false);

console.log("— clone em outra pasta (ADR-002): a raiz vem da localização do script —");
{
  const { raiz, runC } = raizTemporaria();
  const casos = [
    ["start  clone: contexto do harness", runC("session-start.mjs", { cwd: raiz }).stdout.includes("HARNESS ATIVO")],
    ["guard  clone: bloqueia Read .env", runC("guard-env.mjs", { cwd: raiz, tool_name: "Read", tool_input: { file_path: path.join(raiz, ENV) } }).stdout.includes('"permissionDecision":"deny"')],
    ["prompt clone: lembra a lição", runC("prompt-aprendizado.mjs", { cwd: raiz, prompt: "isso está errado, quebrou o build" }).stdout.includes("MC-01/MC-14")],
    ["start  clone: fora do clone fica calado", runC("session-start.mjs", { cwd: os.tmpdir() }).stdout === ""],
  ];
  for (const [n, ok] of casos) { if (!ok) fail++; console.log(`${ok ? "OK  " : "FAIL"} ${n}`); }
}
for (const r of raizes) fs.rmSync(r, { recursive: true, force: true });

console.log("— licoes.mjs —");
{
  const { resumo, parseFrontmatter } = await import("./licoes.mjs");
  const fm = parseFrontmatter("---\nid: L-9\nstatus: aberta   # comentário\n---\n");
  const ok1 = fm?.id === "L-9" && fm?.status === "aberta";
  const r = resumo([
    { id: "L-1", status: "aberta", prazo_acao: "2000-01-01", categoria: "x", recorrencia: 1 },
    { id: "L-2", status: "verificar", verificar_em: "2999-01-01", categoria: "x", recorrencia: 2, nivel_acao: "automatizar" },
    { id: "L-3", status: "encerrada", categoria: "y", recorrencia: 1, nivel_acao: "documentar" },
  ], "2026-11-10");
  const ok2 = r.vencidas.length === 1 && r.vencidas[0].id === "L-1" && r.abertas.length === 2 &&
    r.recorrentes[0][0] === "x" && r.recorrentes[0][1] === 3 && r.pctMecanismo === 50;
  for (const [n, ok] of [["parseFrontmatter remove comentário", ok1], ["resumo: vencidas, abertas, recorrência, % mecanismo", ok2]]) {
    if (!ok) fail++;
    console.log(`${ok ? "OK  " : "FAIL"} licoes ${n}`);
  }
}

console.log(fail ? `\n${fail} FALHA(S)` : "\nTodos os testes passaram.");
process.exit(fail ? 1 : 0);
