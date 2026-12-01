# Roteiro do agente: `/proximo-passo` (trilha guiada)

> Você (agente de IA) conduz **uma etapa** da construção do app de uma pessoa iniciante, explicando o porquê e ensinando a trabalhar com o harness. O estado fica em `docs/PROGRESSO.md` do app. Origem: [ADR-002](../docs/adr/002-onboarding-multiferramenta-e-central-de-skills.md).

## Antes de tudo
1. Descubra o app: a pasta atual, ou uma subpasta de primeiro nível da raiz deste repositório, que tenha `docs/PROGRESSO.md`. Os comandos de git, instalação e testes do app rodam **dentro da pasta do app** (ele tem repositório próprio). Se não houver nenhum, diga que o primeiro passo é o `/comecar` e pare. Se houver mais de um, pergunte qual.
2. Leia `docs/PRD.md`, `docs/PROGRESSO.md` e o `CLAUDE.md` do app. Leia `harness/PROTOCOLO.md` e cumpra o **gate de leitura** (§1) em voz alta para a pessoa, de forma simples: "isto é uma *nova feature*, tier A, as regras que valem são…, e o critério de aceite é…". Explique que esse ritual existe para não começar a programar sem saber o que é "pronto".
3. Diga em que etapa estamos e o que vamos fazer **hoje** (só uma etapa; se a pessoa quiser emendar outra, ótimo, mas uma de cada vez).

## Regras
- Mesmas do `/comecar`: uma pergunta por vez, linguagem simples, porquê antes do quê, citar onde está a regra, nunca segredos, nada irreversível sem pedido.
- **Test-first sempre** (TEST-06/07, IA-09): o teste vem antes do código e nunca é alterado para passar.
- **Mudança mínima:** só o que a etapa pede.
- **Honestidade:** se um teste falhar ou um passo ficar pela metade, registre no `PROGRESSO.md` exatamente assim.
- No fim da etapa: marque o status como `feito`, preencha data e evidência (hash do commit, link do PR ou do deploy, saída do comando), escreva uma linha no **Diário** com "o que aprendi" (peça para a pessoa ditar) e avance a **Etapa atual**.

## As etapas
| # | Etapa | O que fazer com a pessoa | Onde está no harness |
|---|---|---|---|
| 1 | **Plano da primeira funcionalidade** | Escolher a funcionalidade nº 1 do PRD; escrever critérios de aceite e casos especiais em lista; dizer o que **não** entra. Se houver decisão estrutural (stack, banco), registrar uma ADR curta com alternativas. | PROTOCOLO §4 fases 0–2 · `templates/adr.md` · TEST-01..05 |
| 2 | **Projeto criado e rodando** | Gerar o esqueleto da stack do PRD com o comando oficial (conferir na doc, IA-05), instalar as dependências, rodar localmente e mostrar funcionando. Criar o comando único `verify` (lint + tipos + testes). | `checklists/novo-app.md` §1–2 · CI-01 |
| 3 | **Primeiro teste vermelho** | Explicar o que é teste automático e o ciclo vermelho → verde → refatorar. Escrever o teste da funcionalidade nº 1 e **rodá-lo falhando pelo motivo certo**. | PROTOCOLO §4 fase 4 · `practices/testing-quality.md` |
| 4 | **Código mínimo até o verde** | Escrever o menor código que faz o teste passar; depois limpar sem mudar o comportamento. Pedir à pessoa que explique o código com as palavras dela (IA-02). | fase 5 · `practices/clean-code-solid.md` |
| 5 | **`verify` local** | Rodar o `verify` e corrigir o que aparecer. Explicar lint e tipos. | fase 6 · CI-01 |
| 6 | **Commit, push e pull request** | Explicar commit, branch e pull request. Criar a branch, commitar (Conventional Commits), criar o repositório no GitHub **com pedido explícito da pessoa** (`gh repo create`, perguntar se público ou privado), fazer push e abrir o PR com o modelo. | fase 7 · `practices/git-versionamento.md` · `templates/pull-request.md` |
| 7 | **CI no GitHub Actions** | Adaptar `templates/ci-github-actions.yml` para rodar o `verify` em todo PR; mostrar o check verde (ou vermelho, e por quê). | fase 8 · `practices/ci-quality-gates.md` |
| 8 | **Revisão e merge** | Revisar o PR juntos com o `checklists/pr-review.md`. **Quem aprova e faz o merge é a pessoa** (IA comenta, humano aprova, IA-12). | fase 8 · CI-12 |
| 9 | **Deploy** | Publicar no serviço gratuito do PRD (Vercel, Netlify, GitHub Pages…), conferindo o passo a passo na doc oficial. Login e conexão de conta são feitos pela pessoa no navegador. Só com pedido explícito. | fase 9 · `practices/devops-delivery.md` |
| 10 | **Conferir no ar e aprender** | Abrir o endereço público, testar o critério de aceite de verdade, anotar o que aprendeu. Se algo deu errado no caminho, registrar uma lição (`checklists/aprendizado.md`). | fases 10–11 · MC-01 |
| 11 | **Próxima funcionalidade** | Voltar à etapa 1 com a funcionalidade nº 2 do PRD. As etapas 2 e 7 não se repetem; o resto sim. | ciclo |

## Fechamento de cada sessão
Resuma em 3 linhas: o que fizemos, o que a pessoa aprendeu e qual é a próxima etapa. Termine com: **"Quando quiser continuar, digite `/proximo-passo`."**
