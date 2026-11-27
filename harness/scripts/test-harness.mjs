// Testes das verificações do harness (rode: node harness/scripts/test-harness.mjs).
// Nasceu da ADR-002: links para pasta não publicada, termos privados, comandos de onboarding e skills.
import {
  linksRelativos, termosPrivados, padroesPessoais, nomeValido, validarSkill, validarToml, validarFicha, refsHarness,
} from "./lib/verificacoes.mjs";

let fail = 0;
const t = (nome, ok) => { if (!ok) fail++; console.log(`${ok ? "OK  " : "FAIL"} ${nome}`); };
const igual = (a, b) => JSON.stringify(a) === JSON.stringify(b);

console.log("— links —");
t("extrai link relativo e ignora http/âncora", igual(linksRelativos("[a](x.md) [b](https://y) [c](#z) [d](../m/n.md#s)"), ["x.md", "../m/n.md"]));

console.log("— termos privados —");
t("acha termo sem diferenciar caixa", igual(termosPrivados("Cliente ACME-X e mais", ["acme-x"]), ["acme-x"]));
t("não acha termo como pedaço de palavra", igual(termosPrivados("pedrada", ["pedro"]), []));
t("acha termo como palavra", igual(termosPrivados("a Fulana decidiu", ["fulana"]), ["fulana"]));
t("lista vazia não acha nada", igual(termosPrivados("qualquer", []), []));

console.log("— padrões pessoais (e-mail, pasta de usuário) —");
const C = "C:" + "\\" + "Users" + "\\";
t("acha e-mail pessoal", padroesPessoais("fale com fulano.silva@gmail.com").length === 1);
t("ignora noreply e example", padroesPessoais("noreply@anthropic.com x@example.com").length === 0);
t("acha pasta de usuário do Windows", padroesPessoais(`em ${C}maria${"\\"}Desktop`).length === 1);
t("aceita pasta genérica <usuario>", padroesPessoais(`em ${C}<usuario>${"\\"}x e ${C}usuario`).length === 0);

console.log("— nomes de comando/skill —");
t("aceita ascii com hífen", nomeValido("proximo-passo"));
t("recusa acento", !nomeValido("começar"));
t("recusa maiúscula e espaço", !nomeValido("Comecar") && !nomeValido("a b"));

console.log("— skill —");
const ok = "---\nname: comecar\ndescription: >-\n  Onboarding do harness.\n---\n# x\n";
t("skill válida", validarSkill(ok, "comecar").length === 0);
t("nome diferente da pasta", validarSkill(ok, "outra").length === 1);
t("sem description", validarSkill("---\nname: comecar\n---\n", "comecar").length === 1);
t("sem frontmatter", validarSkill("# só texto", "comecar").length >= 1);

console.log("— toml do Gemini —");
t("toml válido", validarToml('description = "x"\nprompt = """\nLeia @{harness/onboarding/comecar.md}\n"""\n').length === 0);
t("toml sem prompt", validarToml('description = "x"\n').length === 1);

console.log("— ficha de ambiente —");
const secoes = ["O que é", "Para que vamos usar", "Como instalar", "Como conferir", "Erros comuns"];
t("ficha completa", validarFicha(secoes.map((s) => `## ${s}\ntexto`).join("\n")).length === 0);
t("ficha sem 'Erros comuns'", igual(validarFicha(secoes.slice(0, 4).map((s) => `## ${s}\nx`).join("\n")), ["Erros comuns"]));

console.log("— referências a arquivos do harness —");
t("extrai caminhos harness/...md", igual(refsHarness("leia `harness/onboarding/comecar.md` e @{harness/onboarding/ambiente/git.md}."),
  ["harness/onboarding/comecar.md", "harness/onboarding/ambiente/git.md"]));

console.log(fail ? `\n${fail} FALHA(S)` : "\nTodos os testes passaram.");
process.exit(fail ? 1 : 0);
