# Spec — Onboarding `/comecar` e central de skills do harness público

- **Status:** proposto (aguardando revisão do usuário master)
- **Data:** 2026-11-26
- **Decisão estrutural:** [ADR-002](../adr/002-onboarding-multiferramenta-e-central-de-skills.md)
- **Repo afetado:** `ailowio/apps` (público desde 2026-11-26, commits `092004a` e `c230d26`)

## 1. Problema

O harness foi publicado para ser compartilhado com quem está começando em tecnologia, mas hoje só serve a quem já o conhece. Quem clona o repositório e abre Claude Code, Codex, Gemini/Antigravity ou Cursor não recebe orientação: não há comando de entrada, o Codex e o Gemini não leem o protocolo, há links para pastas que ficaram só no disco do autor, e os textos falam com o autor pelo primeiro nome.

**Usuário afetado:** iniciante total (nunca programou ou programou pouco) que recebe o link do repositório. Exemplo âncora: um amigo do usuário master que quer aprender.

**Resultado esperado:** a pessoa clona, abre a CLI de IA, digita `/comecar` e sai com ambiente pronto, um PRD do que quer construir e uma trilha (`/proximo-passo`) que a conduz pelo ciclo planejar → testar → codar → revisar → CI → deploy, entendendo o porquê de cada etapa.

**Restrição dura:** nada do que funciona hoje para o usuário master muda de comportamento. Tudo é camada nova, aditiva.

## 2. Gate de leitura (PROTOCOLO §1)

- **Tipo de trabalho:** documentação/instruções de agente + mecanismo de harness (scripts, checagens). Roteamento: 10 arquitetura+docs, 12 IA, 14 melhoria contínua, 07 segurança (Fase 0 e central de skills).
- **Tier:** **A**. O harness é de uso real e agora público, mas falha aqui gera incômodo, não dano a dados ou dinheiro.
- **Regras aplicáveis:**
  - ARQ-08, ARQ-09: ADR-002 com alternativas.
  - DOC-01, DOC-02, DOC-07, DOC-08, DOC-09, DOC-10: docs como código, afirmações verificáveis, onboarding, CHANGELOG.
  - IA-05: comandos de cada ferramenta conferidos na doc oficial. IA-06: `AGENTS.md`/`CLAUDE.md` versionados. IA-16: licença de skills de terceiros.
  - SEC-01, SEC-06, SEC-16, MC-20: nada de segredo ou dado privado no repo público; vazamento é tratado como comprometido.
  - MC-07: mecanismo antes de regra escrita (checagens no `check-harness.mjs`). MC-12: mudança no harness com entrada no CHANGELOG.
- **Checklists:** `checklists/sessao-ia.md`, `checklists/pr-review.md`, `checklists/aprendizado.md` (se algo falhar).

## 3. Fatos verificados que sustentam o desenho

Fonte: documentação oficial lida em 2026-11-26. O que não foi confirmado está marcado.

| Ferramenta | Comando de projeto (versionado no repo) | Invocação | Arquivo de instruções |
|---|---|---|---|
| Claude Code | `.claude/skills/<nome>/SKILL.md` (`.claude/commands/` ainda funciona) | `/nome` | `CLAUDE.md`; aceita `@AGENTS.md` como import |
| Codex CLI | `.agents/skills/<nome>/SKILL.md` (custom prompts são só de usuário e estão descontinuados) | `$nome` ou `/skills` | `AGENTS.md` |
| Cursor | carrega skills de `.agents/skills/`, `.cursor/skills/` e `.claude/skills/` | `/nome` | **não verificado** (página de rules deu 404) |
| Gemini CLI | `.gemini/commands/<nome>.toml`, com `prompt` e `@{arquivo}` | `/nome` | `GEMINI.md` (`context.fileName` pode listar `AGENTS.md`) |

- O site do Gemini CLI avisa que ele **foi substituído pelo Antigravity CLI em 18/06/2026** para camada gratuita e Google One. **Não verificado:** como o Antigravity CLI carrega comandos de projeto. Isso precisa ser conferido na Fase 2.
- **Nenhuma doc confirma nome de comando com caractere não-ASCII.** Decisão: `comecar`, com apelido `start`. `//começar` fica só como gatilho em linguagem natural no `AGENTS.md`.
- **Hooks atuais** (aviso "HARNESS ATIVO", guarda do `.env`) estão na configuração **de usuário** do autor, não no repositório: `D:\apps\.claude\` não existe.

## 4. Fases e critérios de aceite

Ordem: 0 → 1 → 2 → 3 → 4. A Fase 4 é independente e pode ser antecipada. Cada fase é uma sessão com handoff (skill `execucao-em-sessoes`).

### Fase 0 — Deixar o repo público apresentável

1. **Varredura de privacidade:** listar, arquivo por arquivo, o que cita clientes, infraestrutura, tenants, apps privados, caminhos locais ou e-mails. A lista inicial já identificou cerca de 25 lições, `adoption/` (diagnóstico do ERP de referência, agora `erp-referencia.md`), `practices/seguranca.md`, `practices/ux-mobile.md`, `reference/ponte-fullcycle-ia-generativa.md`, `reference/rastreabilidade-curso.md`, `PROTOCOLO.md`, `CHANGELOG.md` e `licoes-ativas.md`. **O usuário master decide** em cada item se generaliza, remove ou mantém.
2. **Links quebrados no clone público:** corrigir os links para pastas gitignored (`modules/`, `auloes/`, `metodologias/`, `bibliography/`, `inventory/`, `exports/`). Ocorrem em `PROTOCOLO.md`, `README.md`, `SOURCE.md`, `practices/README.md`, `reference/ponte-…` e `reference/rastreabilidade-…`. Viram texto com a nota "material local, não publicado".
3. **Texto dirigido ao autor:** o primeiro nome do autor vira "o usuário" / "o usuário master" nos textos públicos. `CLAUDE.md` deixa de dizer "monorepo pessoal" de forma que confunda quem clona.
4. **Mecanismo (MC-07):** o `check-harness.mjs` passa a reprovar link markdown cujo destino é caminho ignorado pelo git (`git check-ignore`).
5. **Histórico:** o conteúdo já está no commit `092004a`, que é público. Removê-lo do histórico exige reescrita + force push: é **irreversível** e só acontece com pedido explícito (PROTOCOLO §6.7). Se a varredura achar **segredo** real, ele é tratado como comprometido e precisa ser revogado (SEC-06), independentemente do histórico.

**Aceite da Fase 0:**
- [ ] Lista de privacidade entregue e cada item com decisão registrada.
- [ ] Canário: um link proposital para `modules/x.md` faz o `check-harness.mjs` reprovar; sem o canário, ele passa (L-0006).
- [ ] O `check-harness.mjs` §6 (lista local `harness/.termos-privados.txt`) não acha termo privado nos arquivos publicáveis.
- [ ] Nenhum push sem pedido explícito.

### Fase 1 — `/preparar-ambiente`

Comando próprio, também chamado pelo `/comecar` quando falta alguma ferramenta.

- **Fichas** em `harness/onboarding/ambiente/<ferramenta>.md`, uma por ferramenta, cada uma com 5 partes:
  1. **O que é**, com analogia para leigo.
  2. **Para que vamos usar.**
  3. **Como instalar** por sistema: Windows `winget`, macOS `brew`, Linux `apt`, cada comando conferido na doc oficial (IA-05).
  4. **Como conferir** (ex.: `git --version`).
  5. **Erros comuns.**
- **Ferramentas, em ordem:** Git → conta GitHub + `gh` → Node.js LTS (npm) → Python → editor (VS Code ou Cursor) → CLI de IA. **Docker é opcional** e só entra quando o projeto pedir, com aviso dos problemas conhecidos de WSL no Windows (L-0013).
- **Comportamento do agente:**
  - detecta o sistema operacional e confere o que já está instalado;
  - instala **uma ferramenta por vez, com permissão explícita**, explicando antes o que o comando faz;
  - nunca pede nem imprime senha ou token;
  - no login do GitHub, entrega à pessoa só o passo de navegador (L-0021).
- **Hooks opcionais:** `harness/templates/claude-settings.json` com os hooks `session-start.mjs` e `guard-env.mjs`. O comando oferece instalar e explica o que fazem. Não existe `.claude/settings.json` no projeto, para não duplicar os hooks do usuário master.

**Aceite da Fase 1:**
- [ ] 6 fichas obrigatórias + 1 opcional (Docker), cada uma com as 5 seções. A checagem automática confere a presença das seções.
- [ ] Cada comando de instalação tem link para a doc oficial de onde saiu.
- [ ] Execução real numa máquina Windows: o comando detecta o que já está instalado e não reinstala.

### Fase 2 — `/comecar` (onboarding → PRD)

**Fonte única:** roteiro em `harness/onboarding/comecar.md`. Os arquivos de cada ferramenta são finos e só mandam ler e seguir o roteiro.

| Arquivo novo | Papel |
|---|---|
| `.claude/skills/comecar/SKILL.md` e `.claude/skills/start/SKILL.md` | Claude Code |
| `.agents/skills/comecar/SKILL.md` | Codex e Cursor |
| `.gemini/commands/comecar.toml` e `start.toml` | Gemini (Antigravity a confirmar) |
| `AGENTS.md` (novo) | instruções para Codex/Cursor + gatilho em linguagem natural ("começar", "/start", "//começar") |
| `GEMINI.md` (novo) | aponta para `AGENTS.md` |
| `CLAUDE.md` | **uma** linha a mais: o gatilho do onboarding |

**Roteiro** (português, uma pergunta por vez, linguagem de leigo):
1. **Boas-vindas:** o que é um harness e por que existe; o ciclo do PROTOCOLO §4 contado com analogia; o que a pessoa vai ter no fim. Cerca de 5 minutos.
2. **Ambiente:** chama `/preparar-ambiente` se faltar algo.
3. **Catálogo do que dá para construir.** Cada item tem exemplo concreto, stack de iniciante e tempo estimado:
   - site ou landing page
   - app web
   - app de celular (PWA)
   - automação (n8n)
   - bot ou agente de IA
   - API
   - dashboard
   - script de terminal
4. **Descoberta:** problema, para quem, as 3 funcionalidades essenciais, o que fica de fora, como saber que deu certo.
5. **PRD:** gerado de `harness/templates/prd.md` (novo) e revisado com a pessoa antes de salvar.
6. **Criar o app:** pasta irmã de `harness/`, com git próprio, `CLAUDE.md`/`AGENTS.md` do template, `docs/PRD.md`, `docs/PROGRESSO.md` e README com tier S ou A (**nunca B** para iniciante).
7. **Mapa do que vem depois** e a instrução "digite `/proximo-passo`".

**Stack recomendada para iniciante:** TypeScript; Vite + React (app) ou Astro (site); Supabase (banco + login); deploy gratuito (Vercel, Netlify ou GitHub Pages). A stack do autor (VPS + Docker Swarm) aparece como "nível seguinte". Versões e planos gratuitos são conferidos na doc oficial ao escrever o catálogo.

**Isolamento dos apps criados:** o `.gitignore` da raiz passa a ignorar toda pasta de primeiro nível exceto `harness/` e as pastas de configuração de ferramenta. Isso confirma a regra que já vale ("app tem repo próprio") e evita que o app do iniciante apareça como não rastreado no repo do harness.

**Aceite da Fase 2:**
- [ ] A checagem automática confere que todo arquivo de comando aponta para um arquivo existente, que o TOML é válido e que o nome é ASCII com hífen.
- [ ] Teste ponta a ponta no Claude Code: clone limpo do repo numa pasta temporária, `claude -p "/comecar"` responde com a etapa 1 (boas-vindas) e não com outra coisa.
- [ ] Codex, Cursor e Gemini/Antigravity são testados se estiverem instalados na máquina. O que não for executado fica marcado **não testado** no relatório, com roteiro de 3 linhas para o usuário master conferir.
- [ ] O `CLAUDE.md` do usuário master só ganha a linha do gatilho: o `git diff` mostra 1 linha adicionada e nenhuma removida.

### Fase 3 — `/proximo-passo` (trilha guiada)

- `docs/PROGRESSO.md` do app registra a fase atual do ciclo, mapeada para as fases 0–11 do PROTOCOLO §4.
- `/proximo-passo` lê o `PROGRESSO.md` e conduz **uma** etapa:
  - explica o porquê em linguagem simples;
  - aponta a prática e o checklist existentes do harness, sem reescrevê-los;
  - executa junto com a pessoa;
  - atualiza o `PROGRESSO.md` no fim.
- **Etapas cobertas:** plano → primeiro teste vermelho → código mínimo → revisão → `verify` local → primeiro commit e PR → CI (template `ci-github-actions.yml`) → deploy gratuito → observar → aprender (lição).
- Se o `PROGRESSO.md` não existir, o comando oferece `/comecar`.

**Aceite da Fase 3:**
- [ ] Um app de exemplo criado pelo `/comecar` avança ao menos 3 etapas seguidas com `/proximo-passo`, e o `PROGRESSO.md` reflete cada uma.
- [ ] Cada etapa cita o ID da regra e o checklist correspondente.

### Fase 4 — Central de skills curada (`harness/skills/`)

**Critério de entrada** (medido em 1.819 transcripts do Claude Code e do Cursor em 2026-11-26; no Cursor cada leitura do `SKILL.md` conta como chamada, então vale o ranking, não o absoluto):
- **pública:** skill própria, de uso geral, com ≥13 chamadas em ≥3 repos;
- **privada local:** skill de domínio usada em ≥3 repos;
- **usada em 1–2 repos:** fica no próprio repo.

| Destino | Skills |
|---|---|
| `harness/skills/` (pública) | execucao-em-sessoes, retomar-pendencias, prompt-structuring (sem a pasta pessoal `prompts-history/`), anonimizadas |
| `harness/skills/terceiros.json` (só origem + licença + instalação) | superpowers (MIT), andrej-karpathy-skills (MIT), frontend-design oficial (Apache-2.0), skill-creator oficial (Apache-2.0), playwright-skill (MIT), dx/handoff (todos os direitos reservados: só instalar da origem) |
| `harness/skills/_privadas/` (gitignored) | 3 skills de domínio (contexto do ERP, design system do ERP, deploy de edge functions na VPS) + 3 sem licença clara ou com contexto pessoal (frontend-design local, html-design-agent, skill-creator personalizado) |

**Revisão na implementação (2026-11-26, IA-16):** a lista pública inicial tinha 7 skills. Quatro saíram:
- `karpathy-guidelines`: a cópia local é MIT, mas não traz o aviso de copyright; foi trocada pelo plugin oficial.
- `frontend-design` local: sem origem nem licença identificáveis.
- `html-design-agent`: aparenta ser o prompt de sistema de um produto de terceiros.
- `skill-creator-ailow`: derivada do skill-creator (Apache-2.0) com contexto pessoal.

Essas quatro ficaram privadas, ou foram trocadas pelo plugin oficial instalável.

**Script `harness/scripts/skills.mjs`:**

| Subcomando | O que faz |
|---|---|
| `inventario` | Só lê as pastas de skills do usuário e dos repos conhecidos. Mostra o que divergiu e o que é stub. |
| `importar <nome> [--privada]` | Copia para a central. Se o destino for público, bloqueia quando acha termo privado ou padrão de segredo. |
| `instalar [--dry-run] [--forcar]` | Copia a central para `~/.claude/skills`, `~/.cursor/skills` e `~/.agents/skills`. Nunca sobrescreve skill diferente sem `--forcar`; faz backup antes. |
| `catalogo` | Regenera o `CATALOGO.md`. |
| `verificar` | Chamado pelo `check-harness.mjs`: frontmatter válido, nome ASCII com hífen, nenhum termo privado em skill pública, catálogo em dia. |

**Migração do ambiente do usuário master:**
- Hoje a fonte canônica é `~/.cursor/skills`, e o Claude recebe stubs `sync_cursor_skills`. O script que gera esses stubs não foi localizado.
- A central inverte isso: o harness passa a ser a fonte.
- A **primeira instalação real** só acontece depois de o usuário master aprovar a saída do `--dry-run`.
- As skills públicas trocam o primeiro nome do autor por "o usuário".

**Aceite da Fase 4:**
- [ ] `skills.mjs verificar` reprova uma skill pública com termo privado (canário) e aprova sem ele.
- [ ] `instalar --dry-run` lista exatamente o que mudaria e não grava nada (conferido por hash das pastas antes e depois).
- [ ] O `CATALOGO.md` lista as 3 públicas + 6 de terceiros e **não** cita as privadas (nem o nome: nomes também podem ser privados, e o catálogo precisa ser igual em qualquer clone).
- [ ] O `/comecar` oferece `skills.mjs instalar`.

## 5. Fora de escopo

- Reescrever práticas, checklists ou o protocolo existentes.
- Publicar espelhos de curso ou skills de domínio.
- Skills do `D:\videos` (seguem a bancada de vídeo, que não se mistura com o harness).
- Push, reescrita de histórico, criação de repositório: tudo só com pedido explícito.

## 6. Riscos

| Risco | Mitigação |
|---|---|
| Ferramenta muda o mecanismo de comandos (o Gemini já mudou) | Roteiro com fonte única; arquivos por ferramenta são finos e baratos de trocar; gatilho em linguagem natural no `AGENTS.md` como reserva |
| Iniciante instala algo errado ou se perde | Uma ferramenta por vez, com permissão e verificação logo depois; ficha de erros comuns |
| Vazamento de dado privado pela central de skills | `_privadas/` gitignored + bloqueio no `importar` + `verificar` no `check-harness.mjs` |
| `instalar` sobrescreve skill funcionando do usuário master | `--dry-run` obrigatório na primeira vez, backup, sem sobrescrever sem `--forcar` |
| Duplicação no Cursor (lê `.claude/skills` e `.agents/skills`) | Conferir na Fase 2; se duplicar, manter só `.agents/skills` para o Cursor |
