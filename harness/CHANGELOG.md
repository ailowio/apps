# CHANGELOG do harness

Toda mudança no harness entra aqui, ligada à lição (`L-NNNN`), decisão ou fonte que a motivou (MC-12). Versão no formato `MAJOR.MINOR`: MINOR para práticas/regras/mecanismos novos; MAJOR para mudança que altera o protocolo de forma incompatível.

## [1.3.0] — 2026-11-26 · Onboarding `/comecar` e central de skills (ADR-002)
### Adicionado
- **ADR-002** + spec (`docs/specs/2026-11-26-onboarding-e-central-de-skills-design.md`).
- **`onboarding/`**: roteiros `comecar.md` (onboarding → PRD → app criado), `proximo-passo.md` (trilha guiada pelas fases do PROTOCOLO §4), `preparar-ambiente.md`, 7 fichas de instalação para leigos (`ambiente/`), catálogo de projetos e glossário para iniciantes.
- Comandos por ferramenta, todos apontando para os roteiros:
  - `.claude/skills/{comecar,start,preparar-ambiente,proximo-passo}`
  - `.agents/skills/` (Codex e Cursor)
  - `.gemini/commands/*.toml`
  - `AGENTS.md` e `GEMINI.md` na raiz (gatilho "começar" para qualquer ferramenta)
- Templates `prd.md`, `progresso.md` e `claude-settings.json` (hooks com `${CLAUDE_PROJECT_DIR}`).
- **Central de skills** `skills/`:
  - 3 públicas anonimizadas e 6 de terceiros por referência (`terceiros.json`), com `CATALOGO.md` gerado;
  - privadas em `_privadas/` (gitignored);
  - `scripts/skills.mjs` (`inventario`, `instalar --dry-run`, `importar` com bloqueio de dado privado, `catalogo`, `verificar`) + `test-skills.mjs`.
- `check-harness.mjs` §5–8, com as funções em `scripts/lib/verificacoes.mjs` + `test-harness.mjs`:
  - §5 reprova link publicado para pasta gitignored;
  - §6 reprova termo privado (lista local `.termos-privados.txt`), e-mail ou pasta de usuário;
  - §7 confere os comandos de onboarding e as fichas;
  - §8 confere as skills e o catálogo.
- **CI do harness** (`.github/workflows/harness.yml`, CI-01): `check-harness`, os três testes e `skills verificar` em Linux e Windows, em cada PR e em cada push na `main`; só leitura, sem segredos, actions fixadas por SHA.
### Corrigido (achados do teste de ponta a ponta em clone limpo — L-0046)
- `test-hooks.mjs` deixa de assumir `D:\apps`.
- `test-hooks.mjs` deixa de depender do registro real de lições e da data: os casos do `session-start` usam um registro controlado, com casos separados para "em dia" (sem aviso) e "vencida" (avisa) — L-0014.
- `/comecar` grava no `CLAUDE.md` do app o caminho relativo `../harness`; o roteiro passa a explicar os pedidos de permissão da ferramenta.
- `/preparar-ambiente` (e a etapa 2 do `/comecar`) tenta `py --version` no Windows e `python3 --version` no macOS/Linux antes de dizer que o Python não está instalado — L-0046, recorrência 2.
### Alterado
- Hooks (`session-start`, `guard-env`, `prompt-aprendizado`) derivam a raiz da localização do script, em vez de `D:\apps` fixo: funcionam num clone em qualquer pasta. Comportamento em `D:\apps` inalterado (testes novos em `test-hooks.mjs`).
- Fase 0 do repo público:
  - nome do usuário master, cliente, auditor e caminhos locais anonimizados;
  - diagnóstico de adoção renomeado para `adoption/erp-referencia.md`;
  - links para `metodologias/` (local) viram texto.
- `.gitignore` ignora toda pasta nova de primeiro nível (app tem repo próprio).
- README da raiz com "Comece aqui".
- `CLAUDE.md` ganha a linha do gatilho do onboarding.

## [1.2.10] — 2026-11-23 · Ponte FullCycle ↔ IA Generativa
### Adicionado
- [`reference/ponte-fullcycle-ia-generativa.md`](reference/ponte-fullcycle-ia-generativa.md): mapa dos dois cursos, padrões **P-RAG / P-MCP / P-AUTO / P-AGT / P-COST**, aplicações em ailow-cloud / pulse / index / erp-referencia, backlog de destilação.
- Roteamento no `PROTOCOLO.md` (feature GenAI); links em README, rastreabilidade, `IA-*`, checklist sessão-IA, glossário, `metodologias/INDEX`.
### Nota
- Pack continua fonte bruta; ponte **não** cria IDs novos ainda — destilar sob demanda com app âncora.

## [1.2.9] — 2026-11-23 · Pack IA Generativa 4.0 (`metodologias/`)
### Adicionado
- Pack **`metodologias/ia-generativa-40/`** — curso LMS `id=42` (Geração Tech): inventário 90 atividades, espelho textual **83/83**, ASR Drive **59/65** (aulões **9/9**), scripts Moodle + video-queue AssemblyAI.
- Linha no `metodologias/INDEX.md`; valida ADR-001 com o 2º curso externo.
### Nota
- 6 links Drive indisponíveis (pasta/404/não-vídeo); mídia temporária em `_scratch`, só transcripts versionados.

## [1.2.8] — 2026-11-23 · Pasta `metodologias/` + pack Promovaweb
### Adicionado
- **ADR-001** (`docs/adr/001-metodologias-packs-de-curso.md`): packs de curso externos em `harness/metodologias/<slug>/`, separados do espelho FullCycle e da bancada de vídeo.
- `metodologias/README.md` + `INDEX.md` (mapa de provenance) e pack **promovaweb** (523 transcripts Whisper; migrado de `D:\videos\_harness\base\promovaweb\`).
### Alterado
- `PROTOCOLO.md` §0, `README.md`, `CLAUDE.md`, `SOURCE.md`, regra Cursor `harness-apps.mdc` — layout do harness deixa explícito o que é FullCycle × metodologias × vídeo.

## [1.2.7] — 2026-11-20 · Recorrências da F0 do ailow-index
### Alterado
- **L-0015** recorrência 3: um E2E de "cabe na tela" que mede contra a janela passou com ícones escondidos atrás do rodapé. Ação nova (automatizar) no app: medir contra o contêiner que recorta e o topo do rodapé. Lição ativa 12 ampliada.
- **L-0012** recorrência 2: `astro preview` em segundo plano ficou vivo depois do `TaskStop` e travou o `webServer` do Playwright. Lição ativa 9 generalizada para qualquer servidor em segundo plano.

## [1.2.6] — 2026-11-18 · Espelho LMS completo + pack comercial
### Adicionado
- Aulão **08** transcript (rescue Drive → AssemblyAI); book **encerramento** 7304; **15 pages** + assigns/lesson (parcial) em `modules/`.
- Pack destilado `D:\fullcycle-comercial\` (não há módulo comercial no LMS; só excertos carreira/LinkedIn).
### Alterado
- `inventory/status.md`, `course-map.*`, `SOURCE.md` — re-check 64 atividades; aulões 01–08 OK.

## [1.2.5] — 2026-11-13 · Lições da S14c do Ailow Cloud (VPS)
### Adicionado
- Lição **L-0021** (passo manual do usuário em outro terminal: credencial OAuth do tipo errado e envio à VPS preso no PowerShell) e lição ativa 15 (`aprendizado/licoes-ativas.md`): dividir o que só o humano faz do que o agente faz pelo próprio canal, dizer o tipo exato da credencial e entregar scripts que mostram o passo e o que fazer se travar.

## [1.2.4] — 2026-11-11 · Lições da S07 do Ailow Cloud (Produtos)
### Adicionado
- Lição **L-0014** (teste com ordem ou busca dependente de uuid/hex aleatório, achado antes do merge) e lição ativa 11 (`aprendizado/licoes-ativas.md`); recorrência da **L-0011**.
- Observação sem lição nova: o teste que liga rotas da API ao proxy do Vite (**L-0009**) funcionou como desenhado e barrou as 3 rotas novas de Produtos no primeiro `vitest`; o teste de contrato OpenAPI também. Em navegador, a medição 360×640 achou 2 defeitos de layout (rótulo de botão cortado por padding; alvo de 30 px num Switch) que nenhum teste automatizado cobre: a medição por script ficou no roteiro da sessão.

## [1.2.3] — 2026-11-12 · WSL2/Docker no Windows (Ailow Cloud)
### Adicionado
- Lição **L-0013** (install WSL2 abriu BIOS/travou; Docker autostart reabria o prompt; `.env` com `AUTH_PEPPER=` vazio duplicado quebrava o Compose) e lição ativa 10 (`aprendizado/licoes-ativas.md`).
- App: guia `ailow-cloud/docs/dev-windows.md` (BIOS SVM, gate rápido, Compose).

## [1.2.2] — 2026-11-12 · Ajustes da S06 do Ailow Cloud
### Adicionado
- Lição **L-0012** (servidores de dev ficam órfãos depois de parar a tarefa) e lição ativa 9 (`aprendizado/licoes-ativas.md`): conferir portas e parar filhos por PID.
- Recorrência da **L-0009** (proxy: query string não casava com o padrão) e da **L-0002** (regex gerada por script perdeu as barras invertidas; vale também para arquivos temporários de verificação).

## [1.2.1] — 2026-11-11 · Lições da S06 do Ailow Cloud
### Adicionado
- Lições **L-0009** (rota nova sem prefixo no proxy do app web), **L-0010** (reinício do PC deixou `HEAD`/refs do Git zerados) e **L-0011** (teste de log instável por coincidência); recorrência da **L-0006** (teste de concorrência que não exercia a corrida).
- Lição ativa 8 (`aprendizado/licoes-ativas.md`): depois de reinício/queda, conferir a integridade do `.git` antes de qualquer commit (L-0010).

## [1.2] — 2026-11-10 · Melhoria contínua
### Adicionado
- Prática **14 · Melhoria contínua** (`MC-01..MC-22`): ciclo detectar → registrar → analisar (sem culpa, AAR) → agir (hierarquia de mecanismos) → verificar eficácia → padronizar; cadências semanal, mensal e trimestral; métricas; ciclo de vida das regras.
- Registro de lições `aprendizado/licoes/`, com 5 lições reais desta sessão (L-0001..L-0005).
- `aprendizado/licoes-ativas.md`, importado no `CLAUDE.md` (lições comportamentais para agentes).
- Scripts: `licoes.mjs` (status / nova / check), `check-harness.mjs` (nasceu da **L-0004**), `prompt-aprendizado.mjs` (hook UserPromptSubmit — script testado; **registro em `~/.claude/settings.json` pendente**, feito manualmente pelo usuário porque o modo automático bloqueou a edição pelo agente).
- Hook `SessionStart` passa a informar o resumo do registro e as ações vencidas.
- Templates `licao-aprendida.md` e `revisao-periodica.md`; checklist `aprendizado.md`.
- Fontes: `reference/melhoria-continua-fontes.md`.
### Alterado
- PROTOCOLO: roteamento ("algo deu errado"), fase 11 "Aprender" ligada ao registro, DoD, regra 13 do agente, §8 manutenção apontando para o ciclo.
- Templates `docker/Dockerfile`: aviso sobre comentários inline (**L-0001**). Guard de `.env` com exceções seguras e testes (**L-0003**).

## [1.1] — 2026-11-10 · Auditoria de sistemas
### Adicionado
- Prática **13 · Auditoria e governança** (`AUD-*`, 4 pilares: acessos, mudanças, rotinas computacionais, interfaces), checklist `auditoria.md`, 6 templates de evidência, `reference/auditoria-fontes.md`.
- Enforcement: import do `PROTOCOLO.md` no `CLAUDE.md`; hooks `SessionStart` (gate de leitura + tier) e `PreToolUse` (bloqueio de leitura de `.env`); `test-hooks.mjs`.

## [1.0] — 2026-11-10 · Base do curso FullCycle 4.0
### Adicionado
- `PROTOCOLO.md` (gate de leitura, tiers S/A/B, ciclo de vida, DoD, regras do agente, exceções).
- Práticas 01–12 com regras de ID, checklists, templates, referência (rastreabilidade, ressalvas, leituras, projeto de referência), diagnóstico do `erp-referencia`.
