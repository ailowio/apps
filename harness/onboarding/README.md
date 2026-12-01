# Onboarding do harness

Porta de entrada para quem baixou este repositório e quer aprender a construir software com um agente de IA, do jeito que um time profissional trabalha. Decisão de desenho: [ADR-002](../docs/adr/002-onboarding-multiferramenta-e-central-de-skills.md) · spec: [`../docs/specs/2026-11-26-onboarding-e-central-de-skills-design.md`](../docs/specs/2026-11-26-onboarding-e-central-de-skills-design.md).

## Como usar (para a pessoa)
1. Baixe o repositório: `git clone https://github.com/ailowio/apps.git` (ou *Code → Download ZIP* no GitHub, se ainda não tiver Git).
2. Entre na pasta: `cd apps`.
3. Abra a sua ferramenta de IA **dentro da pasta** e digite o comando:

| Ferramenta | Abrir | Comando |
|---|---|---|
| Claude Code | `claude` | `/comecar` (ou `/start`) |
| Codex | `codex` | `$comecar` (ou `/skills` → `comecar`) |
| Cursor | abrir a pasta no Cursor, chat do agente | `/comecar` |
| Gemini CLI / Antigravity | `gemini` | `/comecar` (ou `/start`) |
| Qualquer outra | — | escreva **começar** |

Depois do onboarding: `/proximo-passo` (aberto na mesma pasta raiz, onde fica o `harness/`) acha o seu app e conduz cada etapa. Para instalar ferramentas a qualquer momento: `/preparar-ambiente`.

## Como funciona (para quem mantém)
Fonte única: os roteiros desta pasta. Os arquivos de cada ferramenta só mandam ler e seguir o roteiro.

| Roteiro | Comando | Arquivos por ferramenta |
|---|---|---|
| [`comecar.md`](comecar.md) | `comecar`, `start` | `.claude/skills/{comecar,start}/` · `.agents/skills/comecar/` · `.gemini/commands/{comecar,start}.toml` |
| [`preparar-ambiente.md`](preparar-ambiente.md) | `preparar-ambiente` | `.claude/skills/preparar-ambiente/` · `.agents/skills/preparar-ambiente/` · `.gemini/commands/preparar-ambiente.toml` |
| [`proximo-passo.md`](proximo-passo.md) | `proximo-passo` | `.claude/skills/proximo-passo/` · `.agents/skills/proximo-passo/` · `.gemini/commands/proximo-passo.toml` |

Apoio: [`catalogo-de-projetos.md`](catalogo-de-projetos.md) · [`glossario-iniciante.md`](glossario-iniciante.md) · fichas de instalação em [`ambiente/`](ambiente/) · modelos [`../templates/prd.md`](../templates/prd.md) e [`../templates/progresso.md`](../templates/progresso.md).

Gatilho de reserva (qualquer ferramenta): `AGENTS.md` na raiz. O `check-harness.mjs` §7 confere que todo comando aponta para um roteiro que existe, que o nome é ASCII e que as fichas têm as 5 seções.
