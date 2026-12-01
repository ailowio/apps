# apps: harness de engenharia para construir software com IA

Um **manual de engenharia que o seu agente de IA segue**: protocolo, práticas com nome (`TEST-06`, `SEC-01`…), checklists, modelos e lições de falhas reais. Serve para quem está começando aprender a construir apps do jeito que um time profissional trabalha (planejar → testar → codar → revisar → CI → deploy) e para quem já programa manter a qualidade com IA. Mantido pela [Ailow](https://ailow.com.br).

## Comece aqui (5 minutos)
1. Baixe: `git clone https://github.com/ailowio/apps.git` e entre na pasta: `cd apps`.
2. Abra a sua ferramenta de IA **dentro da pasta**: Claude Code (`claude`), Codex (`codex`), Cursor ou Gemini/Antigravity.
3. Digite **`/comecar`** (no Codex: `$comecar`). Se o comando não aparecer, escreva **começar**.

O agente explica o que é o harness, prepara o seu computador (Git, GitHub, Node, Python), mostra o que dá para construir (site, app web, app de celular, automação, bot de IA, API, dashboard, script), conduz as perguntas certas e termina com um **PRD** (o documento do seu app) e a pasta do app criada. Depois, **`/proximo-passo`** conduz cada etapa até o app estar no ar. Detalhes: [`harness/onboarding/`](harness/onboarding/README.md).

## Layout
```text
apps/
  AGENTS.md, CLAUDE.md, GEMINI.md   # instruções para cada agente de IA (mesmas regras)
  .claude/ .agents/ .gemini/        # comandos /comecar, /proximo-passo, /preparar-ambiente
  harness/
    PROTOCOLO.md                    # porta de entrada: gate de leitura, tiers S/A/B, ciclo de vida
    onboarding/                     # roteiros do onboarding, fichas de instalação, catálogo de projetos
    practices/ checklists/ templates/
    skills/                         # central de skills curadas (instalar: node harness/scripts/skills.mjs instalar)
    aprendizado/                    # lições de falhas reais (melhoria contínua)
  <seu-app>/                        # cada app nasce aqui, com repositório Git próprio
```

## Para quem já programa
- Protocolo: [`harness/PROTOCOLO.md`](harness/PROTOCOLO.md) · app novo: [`harness/checklists/novo-app.md`](harness/checklists/novo-app.md) · feature: [`harness/checklists/nova-feature.md`](harness/checklists/nova-feature.md).
- Validação do próprio harness: `node harness/scripts/check-harness.mjs` e `node harness/scripts/test-harness.mjs`.

## Origem e limites
As práticas foram destiladas do curso FullCycle 4.0 / Geração Tech e de pesquisa própria (ver [`harness/SOURCE.md`](harness/SOURCE.md)). O material do curso é de uso pessoal e **não** é republicado aqui: links para `modules/`, `auloes/` e `metodologias/` existem só no computador de quem tem a matrícula.

[link quebrado de proposito](harness/nao-existe.md)
