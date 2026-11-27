# Harness de engenharia — `D:\apps\harness`

Base de práticas, checklists e templates que **todo app** em `D:\apps\<app>\` herda. Origem: curso **FullCycle 4.0 / Geração Tech — Engenharia de Software e IA** (M1–M4 + 7 aulões), completamente lido e destilado em regras citáveis.

> **Comece por [`PROTOCOLO.md`](PROTOCOLO.md).** Ele define o gate de leitura, os tiers S/A/B, o ciclo de vida de uma mudança, a Definition of Done e as regras para agentes de IA.

> **Clone público:** o GitHub publica só o destilado (`practices/`, `checklists/`, `templates/`, `aprendizado/`, …). Espelhos LMS (`modules/`, `auloes/`, `bibliography/`, `inventory/`) e packs em `metodologias/` ficam **só no disco local** (gitignored) — ver [`SOURCE.md`](SOURCE.md).

## Mapa

| Pasta / arquivo | Conteúdo |
|-----------------|----------|
| [`PROTOCOLO.md`](PROTOCOLO.md) | **Leitura obrigatória**: roteamento, tiers, fases com gates, DoD, protocolo de exceção |
| [`onboarding/`](onboarding/README.md) | **Para quem está começando:** roteiros de `/comecar` (onboarding → PRD), `/proximo-passo` (trilha guiada) e `/preparar-ambiente` (fichas de instalação para leigos), catálogo de projetos e glossário |
| [`skills/`](skills/CATALOGO.md) | **Central de skills curadas** (públicas + referência a terceiros; privadas só no disco local) · `node harness/scripts/skills.mjs instalar --dry-run` |
| [`practices/`](practices/README.md) | 14 práticas com **regras de ID** (`PROC`, `GIT`, `CODE`, `TEST`, `CI`, `ENV`, `SEC`, `OPS`, `OBS`, `ARQ/DOC`, `PERF`, `IA`, **`AUD`**, **`MC`**) |
| [`checklists/`](checklists/) | `novo-app` · `nova-feature` (+bugfix/refator) · `pr-review` · `release` · `incidente` · `sessao-ia` · **`auditoria`** · **`aprendizado`** |
| [`templates/`](templates/) | ADR · PR · README · runbook · postmortem · threat model · SLO · feature flag · prompts de IA · `CLAUDE.md` de app · CI · Docker/Compose · `.env.example` · k6 · OpenAPI · **`licao-aprendida`** · **`revisao-periodica`** · **`auditoria/`** (matriz de acessos, revisão de acessos, registro de mudança, inventário de rotinas, inventário de interfaces, matriz de controles) |
| [`aprendizado/`](aprendizado/README.md) | **Registro de lições** (`licoes/`, uma por falha real) e **lições ativas** para agentes (carregadas em toda sessão) |
| [`CHANGELOG.md`](CHANGELOG.md) | Histórico de versões do harness, cada mudança ligada à lição/decisão que a motivou |
| [`reference/`](reference/) | rastreabilidade curso→regra · **[ponte FullCycle ↔ IA Generativa](reference/ponte-fullcycle-ia-generativa.md)** (apps + padrões P-RAG/MCP/AUTO/AGT) · ressalvas · leituras · projeto de referência · fontes de auditoria/MC |
| `metodologias/` *(local)* | Packs de **outros cursos** (não FullCycle): inventário + transcripts · índice em `metodologias/INDEX.md` *(local)* · ADR-001 |
| [`docs/adr/`](docs/adr/) | ADRs do próprio harness |
| [`adoption/`](adoption/erp-referencia.md) | diagnóstico de adoção no `erp-referencia` (leitura; backlog priorizado) |
| [`glossary.md`](glossary.md) | glossário |
| [`SOURCE.md`](SOURCE.md) | origem e política de uso do conteúdo **FullCycle** |

## Fontes brutas FullCycle (espelho do LMS — não editar)

| Pasta | O que é |
|-------|---------|
| `modules/m1..m4/` | Books do LMS em texto (37) + transcrições dos vídeos de aula (10) |
| `auloes/01..08/` | Transcrições dos aulões ao vivo (+ `meta.md`) |
| `bibliography/` | Fichas e catálogo de leituras |
| `inventory/` | Mapa do curso, catálogo de mídia, status da extração |
| `scripts/` | Pipeline de extração/transcrição do FullCycle |

## Metodologias externas (estudo — não são regras)

| Pasta | O que é |
|-------|---------|
| `metodologias/<slug>/` *(local)* | Pack por curso (SOURCE + MANIFEST + aulas/transcripts). Bancada de **vídeo/motion** continua em `D:\videos\_harness\base\`. |

## Como o harness é aplicado

```
nova tarefa ─► PROTOCOLO §1 (gate de leitura) ─► tier + IDs + critérios de aceite
           ─► practices/ (só o roteado) ─► checklist ─► ciclo §4 ─► DoD §5
           ─► algo falhou? ─► lição (aprendizado/) ─► mecanismo ─► CHANGELOG (prática 14)
```

**Ciclo de melhoria contínua:** detectar → registrar (≤ 1 dia) → analisar sem culpa (4 perguntas do AAR) → agir no maior nível possível (eliminar > automatizar > padronizar > documentar > orientar) → verificar eficácia → padronizar no harness e nas lições ativas → revisões semanal, mensal e trimestral.

Wiring: `D:\apps\CLAUDE.md` (Claude Code), `.cursor/rules/*.mdc` (Cursor), `templates/app-CLAUDE.md` (cada app).

## Enforcement (o que é automático e o que é instrução)

| Mecanismo | O que faz | Onde |
|-----------|-----------|------|
| **Import no `CLAUDE.md`** | Carrega `PROTOCOLO.md` **e** `aprendizado/licoes-ativas.md` no contexto **em toda sessão** iniciada em `D:\apps` ou subpasta | `D:\apps\CLAUDE.md` |
| **Hook `SessionStart`** | Reinjeta o lembrete do gate de leitura, **avisa se o app não declara tier** (`Tier: S\|A\|B` no README) ou não tem `CLAUDE.md`/`AGENTS.md`, e informa o **resumo do registro de lições** (não encerradas, recorrências, **ações vencidas**) | `scripts/session-start.mjs` |
| **Hook `UserPromptSubmit`** ⚠️ *registro pendente* | Quando a sua mensagem indica falha ou correção ("errado", "quebrou", "de novo"…), lembra o agente de **registrar a lição** depois de resolver (não bloqueia). Script pronto e testado; **ativação manual** — ver "Ativar o hook de aprendizado" abaixo | `scripts/prompt-aprendizado.mjs` |
| **Registro de lições** | `licoes.mjs status \| nova \| check` | `scripts/licoes.mjs` |
| **Validação do harness** | IDs de regra, links, cabeçalho das lições, limite das lições ativas | `scripts/check-harness.mjs` |
| **Hook `PreToolUse`** | **Bloqueia** leitura de `.env`/`.env.*` reais (Read, Grep, Glob, Bash, PowerShell). Permite `.env.example`/`.sample`/`.template`, `cp .env.example .env` e `git check-ignore/ls-files/status` | `scripts/guard-env.mjs` |
| Registro dos hooks | `~/.claude/settings.json` (nível usuário). Os scripts **só agem quando a sessão está em `D:\apps`**; fora disso, não fazem nada | — |
| Teste | `node harness/scripts/test-hooks.mjs` | `scripts/test-hooks.mjs` |

**Ativar o hook de aprendizado** (o agente não conseguiu gravar no `~/.claude/settings.json`: o modo automático bloqueou a edição). Abra `/hooks` no Claude Code, ou acrescente dentro de `"hooks"` no `~/.claude/settings.json`:
```json
"UserPromptSubmit": [
  { "hooks": [ { "type": "command", "command": "node \"D:/apps/harness/scripts/prompt-aprendizado.mjs\"", "timeout": 10 } ] }
],
```
Depois, rode `node harness/scripts/test-hooks.mjs` para confirmar.

**Limites (honestidade):**
- O import carrega só o `PROTOCOLO.md`; **cumprir** o gate continua dependendo de o agente seguir a instrução — não há trava técnica que impeça implementar sem declarar tier.
- O guard é **conservador**: um comando que cite `.env` por outro motivo (ex.: `grep "^\.env" .gitignore`) também é barrado. Se isso atrapalhar, rode você mesmo com `! <comando>`.
- O guard cobre ferramentas de arquivo e shell; **não** cobre outros caminhos (ex.: MCPs de terceiros, um script que leia o arquivo por dentro). É uma barreira contra leitura acidental, não um cofre — segredos reais continuam devendo ficar fora do disco do projeto quando possível (SEC-08).
- Para **desativar**: remova o bloco `hooks` do `~/.claude/settings.json` (ou `disableAllHooks`). Para ajustar a lista, edite os `.mjs` e rode o teste.
- O hook de aprendizado detecta palavras ("erro", "bug", "de novo"…), não intenção: pode lembrar sem necessidade (o agente ignora) ou deixar passar uma correção dita de outro jeito. A regra MC-14 vale de qualquer forma.
- O registro de lições funciona se for **alimentado e revisado**: o mecanismo lembra e mede, mas a revisão mensal (MC-16) é humana.

## Cobertura do curso

M1 Docker · Git/SemVer · POO · Clean Code/SOLID/Clean Architecture · IA como assistente ·
M2 Testes (pirâmide, AAA, doubles, TDD, coverage, mutação) · Testes com IA · GitHub Actions · Quality gates ·
M3 DevOps/DORA/CALMS · Trunk-based/flags/deploy · Ambientes/segredos/IaC · Segurança (ameaças, OWASP, supply chain) · Observabilidade/SLO · Incidentes ·
M4 Maturidade/DDD/C4/ADR · Docs vivas/OpenAPI · Performance/cache/filas/DB · Carga/k6/CAP-PACELC ·
Aulões: Ágil/Scrum, KISS/DRY/patterns, anti-patterns de teste, estratégias de deploy, IaC/OIDC, projeto final A/B.
Detalhe em [`reference/rastreabilidade-curso.md`](reference/rastreabilidade-curso.md); limites e adaptações em [`reference/ressalvas.md`](reference/ressalvas.md).

**Fora do curso — Auditoria e governança de TI (ITGC):** os 4 pilares pedidos pelo auditor de sistemas — acessos a programas e dados · gerenciamento de mudanças · rotinas computacionais · interfaces e sistemas — com fontes em [`reference/auditoria-fontes.md`](reference/auditoria-fontes.md) (COBIT 2019, ISA 315/NBC TA 315, ISO 27001, NIST 800-53, LGPD, livros de Davis/Schiller e Imoniana).

## Estado

**Fora do curso — Melhoria contínua:** falhas viram aprendizado por um ciclo baseado em postmortem sem culpa (Google SRE), cultura generativa (Westrum/DORA), After Action Review, PDSA (Deming), ação corretiva com verificação de eficácia (ISO 9001 §10) e "mecanismos > boas intenções" — fontes em [`reference/melhoria-continua-fontes.md`](reference/melhoria-continua-fontes.md).

- Versão do harness: **1.2.10** (2026-11-23) — histórico em [`CHANGELOG.md`](CHANGELOG.md)
- Adotado por: `erp-referencia` (diagnóstico em `adoption/`; nenhuma alteração feita no repo).
- Uso pessoal de aluno matriculado: não republicar o material bruto (`SOURCE.md`).
