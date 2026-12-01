<!-- Gerado por: node harness/scripts/skills.mjs catalogo. Não edite à mão. -->

# Catálogo de skills do harness

Skills são manuais de tarefa que o agente de IA lê quando o assunto aparece. Critério de entrada e decisão: [ADR-002](../docs/adr/002-onboarding-multiferramenta-e-central-de-skills.md).

**Instalar as skills desta pasta** em Claude Code, Cursor e Codex (todas as pastas de usuário): primeiro `node harness/scripts/skills.mjs instalar --dry-run` para ver o que muda, depois `node harness/scripts/skills.mjs instalar`.

## Skills do harness

| Skill | Para que serve |
|---|---|
| [`execucao-em-sessoes`](execucao-em-sessoes/SKILL.md) | Divide um planejamento grande em sessões numeradas encadeadas e executa cada sessão com escopo fechado, diário de acompanhamento e prompt de handoff para a próxima, gastando o mínimo de contexto para… |
| [`prompt-structuring`](prompt-structuring/SKILL.md) | Use esta skill quando o usuário colar uma transcrição bruta de áudio — Telegram voice note, WhatsApp áudio, Whisper ou qualquer voz-para-texto — e quiser transformá-la num prompt estruturado pronto… |
| [`retomar-pendencias`](retomar-pendencias/SKILL.md) | Retoma trabalho interrompido no repositório atual varrendo chats recentes do Cursor (agent-transcripts) e do Claude Code (~/.claude/projects), monta uma lista de sessões provavelmente incompletas e,… |

## De terceiros (instale pela origem; não copiamos)

| Skill / plugin | Para que serve | Licença | Como instalar |
|---|---|---|---|
| [superpowers (plugin)](https://github.com/obra/superpowers) | O fluxo de trabalho do harness em skills: brainstorming → plano → TDD → depuração sistemática → verificação antes de dizer pronto. É a skill mais usada aqui. | MIT | Claude Code: `/plugin install superpowers@claude-plugins-official` · Codex, Cursor e outros: ver o README da origem |
| [andrej-karpathy-skills (plugin)](https://github.com/multica-ai/andrej-karpathy-skills) | Regras de comportamento contra erros comuns de IA ao programar: mudança cirúrgica, explicitar suposições, critério de sucesso verificável. | MIT | Claude Code: `/plugin marketplace add multica-ai/andrej-karpathy-skills` e depois `/plugin install andrej-karpathy-skills@karpathy-skills` |
| [frontend-design (plugin oficial)](https://github.com/anthropics/claude-plugins-official) | Direção visual para telas e sites que não parecem genéricos: tipografia, cor, layout. | Apache-2.0 | Claude Code: `/plugin install frontend-design@claude-plugins-official` |
| [skill-creator (plugin oficial)](https://github.com/anthropics/claude-plugins-official) | Criar, testar e melhorar as suas próprias skills. | Apache-2.0 | Claude Code: `/plugin install skill-creator@claude-plugins-official` |
| [playwright-skill (plugin)](https://github.com/lackeyjb/playwright-skill) | Automatizar o navegador para testar sites de verdade (cliques, formulários, screenshots): base dos testes E2E. | MIT | Claude Code: `/plugin marketplace add lackeyjb/playwright-skill` e depois `/plugin install playwright-skill@playwright-skill` |
| [dx (plugin, handoff)](https://github.com/ykdojo/claude-code-tips) | Escrever um documento de passagem (handoff) para a próxima sessão continuar o trabalho sem perder contexto. | todos os direitos reservados (só instalar da origem, não copiar) | Claude Code: `/plugin marketplace add ykdojo/claude-code-tips` e depois `/plugin install dx@ykdojo` |
