# PROTOCOLO DO HARNESS — leitura obrigatória

> Este arquivo é a **porta de entrada** de qualquer trabalho em `D:\apps\`.
> Vale para humano e para agente de IA. Se você vai criar um app, uma feature, corrigir um bug,
> mexer em infra, banco, CI ou documentação: **leia este arquivo inteiro, depois só os arquivos que a tabela de roteamento (§2) indicar.**

Base de conhecimento: curso FullCycle 4.0 / Geração Tech (Engenharia de Software e IA) — ver [`SOURCE.md`](SOURCE.md) e a rastreabilidade em [`reference/rastreabilidade-curso.md`](reference/rastreabilidade-curso.md).  
Curso irmão **IA Generativa 4.0** (pack em `metodologias/ia-generativa-40/`): ponte operacional FullCycle ↔ GenAI ↔ apps em [`reference/ponte-fullcycle-ia-generativa.md`](reference/ponte-fullcycle-ia-generativa.md).

---

## 0. Como o harness funciona

| Camada | Pasta | Função |
|--------|-------|--------|
| **Protocolo** | este arquivo | O que fazer, em que ordem, com quais gates |
| **Práticas** | [`practices/`](practices/README.md) | Regras com ID (`TEST-07`, `SEC-03`…) — o "o quê" e o "porquê" |
| **Checklists** | [`checklists/`](checklists/) | Listas de verificação operacionais por momento (novo app, feature, PR, release, incidente, sessão de IA) |
| **Templates** | [`templates/`](templates/) | Arquivos prontos para copiar (ADR, PR, README, runbook, CI, Docker, SLO…) |
| **Referência** | [`reference/`](reference/) | Rastreabilidade curso→regra, **ponte FullCycle↔IA Generativa**, leituras, ressalvas, projeto de referência |
| **Fontes brutas (FullCycle)** | `modules/`, `auloes/`, `bibliography/` | Espelho textual do LMS FullCycle (não editar; consultar quando a regra não bastar) |
| **Metodologias (outros cursos)** | [`metodologias/`](metodologias/README.md) | Packs importados (inventário/transcripts); **não** são regras até destilar em `practices/` — ver INDEX + SOURCE de cada slug |
| **ADRs do harness** | [`docs/adr/`](docs/adr/) | Decisões estruturais do próprio harness (ex.: onde vivem packs de curso) |

**Convenção de força das regras** (em todos os arquivos de `practices/`):

- **OBRIGATÓRIO** — não se entrega sem isso (no tier indicado). Divergir exige o protocolo de exceção (§7).
- **RECOMENDADO** — fazer por padrão; omitir exige uma linha de justificativa no PR.
- **EVITAR** — anti-padrão conhecido; só com justificativa.

Cada regra tem um **tier mínimo** (S/A/B, ver §3). Regras sem origem direta no curso são marcadas **(adaptação do harness)**.

---

## 1. Gate de leitura (antes de agir)

Antes de escrever código, plano ou comando, o responsável (você ou o agente) precisa ter feito — e deixado registrado no PR/issue/sessão — estes 4 passos:

1. **Classificar o trabalho** pela tabela de roteamento (§2).
2. **Declarar o tier** (§3) — S, A ou B — e por quê.
3. **Listar as regras aplicáveis** (IDs) dos arquivos roteados e os checklists que vão ser usados.
4. **Declarar os critérios de aceite mensuráveis** (inclui edge cases e, se houver, metas numéricas: p95, disponibilidade, etc.).

> Se o agente de IA começar a implementar sem cumprir 1–4, a sessão está fora do protocolo: parar e refazer o gate.

---

## 2. Tabela de roteamento — o que ler para cada tipo de trabalho

Sempre: este arquivo + [`practices/ai-assistant.md`](practices/ai-assistant.md) (IA-*) e [`checklists/sessao-ia.md`](checklists/sessao-ia.md) quando houver IA no fluxo.

> Os números 01–13 usados na tabela abaixo seguem a ordem do índice em [`practices/README.md`](practices/README.md): 01 processo-agil · 02 git-versionamento · 03 clean-code-solid · 04 testing-quality · 05 ci-quality-gates · 06 containers-ambientes · 07 seguranca · 08 devops-delivery · 09 observability · 10 architecture-docs · 11 performance-escala · 12 ai-assistant · 13 auditoria-governanca · 14 melhoria-continua.

> **Melhoria contínua é o motor do harness.** Toda falha, quase-erro ou correção ao agente vira **lição registrada** (`aprendizado/licoes/`) com ação verificável, de preferência um **mecanismo** (teste, gate, hook, template) e não só uma regra escrita. Lições comportamentais para agentes ficam em `aprendizado/licoes-ativas.md`, carregado em toda sessão. Ver `practices/melhoria-continua.md` (`MC-*`).

> **Auditoria é transversal (4 pilares: acessos · mudanças · rotinas computacionais · interfaces).** Qualquer trabalho que **crie, altere ou remova** um acesso, uma mudança em produção, uma rotina automática ou uma interface **deve** consultar `practices/auditoria-governanca.md` e **deixar evidência** (regra AUD-90: "se não tem evidência, não aconteceu"). Origem: pesquisa externa, não o curso — ver `reference/auditoria-fontes.md`.

| Tipo de trabalho | Ler (práticas) | Usar (checklist) |
|------------------|----------------|------------------|
| **Criar app novo** | tudo em `practices/` (leitura rápida das tabelas de regras) | [`novo-app`](checklists/novo-app.md) |
| **Nova feature** | 01 processo, 02 git, 03 código, 04 testes, 05 CI, + 08/09/10 conforme impacto | [`nova-feature`](checklists/nova-feature.md) |
| **Bugfix** | 04 testes (teste que reproduz o bug primeiro), 03 código, 02 git | [`nova-feature`](checklists/nova-feature.md) (versão curta: §Bugfix) |
| **Refatoração** | 03 código, 04 testes (caracterização) | [`nova-feature`](checklists/nova-feature.md) |
| **Mudança de banco / migração / dados** | 07 segurança, 06 ambientes, 11 performance, 10 arquitetura (ADR) | [`nova-feature`](checklists/nova-feature.md) + [`release`](checklists/release.md) |
| **Integração externa / API própria** | 10 arquitetura+contratos, 07 segurança, 04 testes (doubles/contrato), 09 observabilidade | [`nova-feature`](checklists/nova-feature.md) |
| **UI / front-end** | 03 código, 04 testes (E2E mínimo), 10 arquitetura, 15 UX mobile (`UXM-*`, se app mobile/PWA) | [`nova-feature`](checklists/nova-feature.md) |
| **CI/CD, pipeline, deploy, infra, Docker** | 05 CI, 06 ambientes, 07 segurança, 08 entrega | [`release`](checklists/release.md) |
| **Segredos / credenciais / permissões** | 07 segurança, 06 ambientes | [`release`](checklists/release.md) |
| **Performance / escala / lentidão** | 11 performance, 09 observabilidade | [`incidente`](checklists/incidente.md) (se em produção) |
| **Incidente em produção** | 08 entrega (pós-incidente, runbook), 09 observabilidade, 12 IA (sanitização) | [`incidente`](checklists/incidente.md) |
| **Documentação / README / ADR / contrato** | 10 arquitetura+docs | [`pr-review`](checklists/pr-review.md) |
| **Importar curso / pack de metodologia** | 10 arquitetura+docs (ADR se mudar layout), 12 IA | [`metodologias/README.md`](metodologias/README.md) + linha em [`metodologias/INDEX.md`](metodologias/INDEX.md) |
| **Feature GenAI / RAG / MCP / n8n / agente de produto** | 12 IA + 07/10/13 conforme impacto; **não** tratar pack como regra | [`reference/ponte-fullcycle-ia-generativa.md`](reference/ponte-fullcycle-ia-generativa.md) + [`sessao-ia`](checklists/sessao-ia.md) + pack só nos módulos citados |
| **Revisão de PR (humana ou IA)** | 05 CI (§revisão), 03, 04 | [`pr-review`](checklists/pr-review.md) |
| **Qualquer sessão com IA** | 12 IA | [`sessao-ia`](checklists/sessao-ia.md) |
| **Acessos, permissões, dados, usuários** | 13 auditoria (pilar 1), 07 segurança | [`auditoria`](checklists/auditoria.md) |
| **Mudança em produção (código, banco, automação, config, infra)** | 13 auditoria (pilar 2), 02 git, 05 CI | [`release`](checklists/release.md) + [`auditoria`](checklists/auditoria.md) |
| **Rotinas agendadas, jobs, backups, n8n, cargas** | 13 auditoria (pilar 3), 09 observabilidade, 08 entrega | [`auditoria`](checklists/auditoria.md) |
| **Integração/interface entre sistemas (pagamento, NF, ERP, bancos…)** | 13 auditoria (pilar 4), 10 contratos, 11 filas/idempotência, 07 | [`auditoria`](checklists/auditoria.md) |
| **Preparar auditoria / visita de auditor / autoavaliação** | 13 auditoria, `reference/auditoria-fontes.md` | [`auditoria`](checklists/auditoria.md) + [`templates/auditoria/`](templates/auditoria/) |
| **Algo deu errado ou quase: falha, bug, CI vermelho, rollback, correção ao agente, achado de auditoria** | 14 melhoria contínua | [`aprendizado`](checklists/aprendizado.md) (+ [`incidente`](checklists/incidente.md) se for produção) |
| **Revisão periódica (semanal, mensal, trimestral)** | 14 melhoria contínua | [`templates/revisao-periodica.md`](templates/revisao-periodica.md) |

---

## 3. Tiers de rigor *(adaptação do harness)*

O curso é explícito: maturidade é **escolha contextual**, não pontuação (M4 maturidade §5: "com que frequência muda, quem evolui, qual a consequência se falhar"). Em vez de um rigor único, o harness usa três tiers. **Declare o tier no README do app e revise quando o contexto mudar.**

| Tier | Quando | Exemplos | Piso de qualidade |
|------|--------|----------|-------------------|
| **S — Spike / descartável** | Exploração, script de uma vez, prova de conceito que **não** vai para uso real | Script de migração única, protótipo para validar ideia | Segredos fora do repo (SEC), `.gitignore`, README de 3 linhas, **prazo de descarte ou promoção** no README. Se virar uso real → reclassifica para A *antes* |
| **A — Uso real, risco contido** | App interno, ferramenta de equipe pequena, falha = incômodo e não dano | Painel interno, automações n8n com consequência baixa | Tudo de S + `verify` único (lint+tipos+testes) rodando em CI, testes unitários nas regras de negócio, PRs curtas, Conventional Commits, `.env.example`, logs estruturados no stdout, README que funciona em 15 min, ADR para decisões estruturais. **Auditoria (piso):** inventário de sistemas/rotinas/interfaces com dono, contas nominais, matriz de acessos, toda mudança por PR rastreável, backup restaurado ao menos uma vez com evidência |
| **B — Produção séria** | Dados de terceiros/pessoais, dinheiro, multiusuário/multi-tenant, disponibilidade importa | Sistemas de gestão com financeiro, integrações de pagamento/NF | Tudo de A + branch protection com checks obrigatórios, coverage não-regressiva, SAST + SCA + secret scan + scan de imagem como gates, teste de autorização entre usuários, SLI/SLO + alertas acionáveis, runbooks, rollback ensaiado, feature flag com dono/data, contrato de API (OpenAPI) verificado em CI, threat model de 1 página, postmortem sem culpa. **Auditoria completa (pilares 1–4):** MFA, revisão periódica de acessos com evidência, aprovação ≠ autor imposta pela ferramenta, população completa de mudanças conciliada com produção, monitoramento de rotinas com alerta, backup/DR testados, conciliação entre sistemas, matriz risco–controle–evidência e autoavaliação trimestral |

Regra de promoção: **o tier sobe, nunca desce em silêncio.** Descer exige ADR.

---

## 4. Ciclo de vida de uma mudança (fases e gates)

Cada fase tem um **gate**: a saída que precisa existir para passar à seguinte. (As fases condensam M1–M4 e os aulões; ver rastreabilidade.)

| # | Fase | O que fazer | Gate de saída | Regras |
|---|------|-------------|---------------|--------|
| 0 | **Enquadrar** | Problema em 2 frases; usuário afetado; tier; atributos de qualidade com **número e unidade** (ex.: checkout p95 ≤ 800 ms) | Problema + tier + metas escritos (issue/PR) | PROC-01..03, ARQ-12 |
| 1 | **Especificar** | Critérios de aceite; **edge cases** (nulo, vazio, zero, negativo, limite, unicode, 29/02, concorrência); impacto em contrato/dados | Lista de casos de teste *antes* do código | TEST-01..05 |
| 2 | **Projetar** | Decisão estrutural? → **ADR** (contexto, decisão, alternativas descartadas, consequências). Fronteira de módulo/contexto; C4 se o sistema cresceu. Ameaças (1 página) se tier B | ADR `proposto` no PR (ou "sem decisão estrutural" declarado) | ARQ-*, SEC-02 |
| 3 | **Preparar** | Issue/card; branch curta (≤1–2 dias); feature flag se risco de release; ambiente reproduzível (container/compose) | Branch criada de `main` atualizada | GIT-*, OPS-03, ENV-* |
| 4 | **Red** | Escrever teste que **falha pelo motivo certo** | Teste vermelho com mensagem clara | TEST-06..08 |
| 5 | **Green + Refactor** | Menor código que passa; depois limpar (Clean Code/SOLID) sem mudar comportamento; Boy Scout no trecho tocado | Testes verdes; diff coeso | CODE-* |
| 6 | **Verificar local** | `verify` único: lint + tipos + testes (+ build). Coverage, secret scan local | `verify` verde; sem segredo no diff | CI-01, SEC-05 |
| 7 | **PR** | Pequena (alvo ≲200 linhas), template preenchido (por quê, como testar, risco, o que pode quebrar em prod), Conventional Commits, **vinculada à issue** (rastreabilidade) | PR aberta com template; auto-revisão feita | GIT-*, CI-12, AUD-20, `templates/pull-request.md` |
| 8 | **CI / Gates** | Pipeline falha cedo; gates bloqueiam merge; revisão humana **≠ autor** (IA só comenta, nunca aprova) | Todos os checks obrigatórios verdes + 1 aprovação humana (evidência fica no PR) | CI-*, AUD-22/23 |
| 9 | **Entregar** | Deploy **só por pipeline** (alteração manual = mudança registrada); release gradual (flag/canary/blue-green) com gatilho de reversão numérico; rollback ensaiado; **tag + CHANGELOG** | Deploy ok + smoke test + plano de rollback conhecido + registro da release | OPS-*, AUD-24/27 |
| 10 | **Observar** | Logs estruturados com `request_id`, métricas RED, alerta no SLO; olhar painel após o deploy | Painel visto; sem alerta; SLO dentro | OBS-* |
| 11 | **Aprender** | Docs vivas atualizadas (README/OpenAPI/ADR/runbook); remover flag; incidente → postmortem sem culpa; **toda falha/quase-erro/correção → lição no registro** com ação no maior nível possível e data de verificação de eficácia | Docs e flag em dia; lições registradas; ações com dono e prazo | DOC-*, OPS-06..08, MC-* |

**Bugfix**: pular 2 se não houver decisão estrutural; fase 4 = teste que **reproduz o bug** (vermelho) antes de corrigir.

---

## 5. Definition of Done (DoD) do harness

Uma mudança só está **pronta** quando:

- [ ] Critérios de aceite do §1.4 atendidos e **demonstrados** (teste, log ou saída de comando — não "deve funcionar").
- [ ] Testes novos cobrem o comportamento e os edge cases relevantes; nenhum teste foi alterado só para passar.
- [ ] `verify` e todos os checks de CI obrigatórios do tier estão verdes.
- [ ] Cobertura **não caiu** vs `main` (tier B: gate; tier A: observar).
- [ ] Nenhum segredo/credencial/PII no diff, nos logs ou nos prompts enviados a IA.
- [ ] Documentação viva atualizada (README, `.env.example`, OpenAPI, ADR, runbook — o que a mudança tocar).
- [ ] Revisão humana feita; o autor **consegue explicar linha a linha** o que o código faz (inclusive código gerado por IA).
- [ ] Plano de rollback conhecido; flags com dono e data de remoção.
- [ ] Observabilidade: dá para saber, em produção, se isso está funcionando.
- [ ] **Aprendizado:** se algo falhou ou quase falhou durante o trabalho (inclusive correções ao agente), a lição foi registrada ou teve a recorrência atualizada (MC-01/02/14); mudanças no harness passaram no `check-harness.mjs`.
- [ ] **Auditoria:** se a mudança criou/alterou/removeu um **acesso, rotina automática ou interface**, o inventário correspondente (`templates/auditoria/`) foi atualizado, tem dono, e há **evidência** (PR, CI, aprovação, log) — mudança de produção fora do pipeline foi registrada (AUD-24).

---

## 6. Regras para o agente de IA (Claude etc.)

O curso é claro: *"a IA substitui parte da digitação, não a engenharia"* — humano tem a propriedade do merge, da segurança e das decisões (M1 IA aprofundamento §12). Em termos operacionais:

1. **Ler antes de agir**: cumprir o gate §1 e citar IDs de regra no plano.
2. **Contexto > prompt genérico**: usar arquivos reais do repo (interfaces, testes, ADRs), não suposições. Se faltar informação, **perguntar ou listar a dúvida** — nunca preencher lacuna inventando (alucinação nasce de adivinhar).
3. **Test-first**: propor o teste vermelho antes da implementação; nunca "consertar" teste que falha alterando a expectativa sem decisão humana explícita.
4. **Mudança mínima e cirúrgica**: tocar só o que a tarefa exige; Boy Scout só no trecho tocado; não refatorar o que não tem teste.
5. **Verificar dependências/APIs**: não usar biblioteca, método ou flag sem confirmar que existe na documentação/versão do projeto (dependências fantasmas).
6. **Segredos**: nunca ler `.env` real nem colar segredos/PII/logs sem sanitizar em prompt, commit, PR ou mensagem.
7. **Ações irreversíveis/externas** (push, deploy, migração em produção, `reset --hard`, apagar volume `-v`, rotação de chave) só com pedido explícito do humano.
8. **IA comenta, humano aprova**: review automático nunca é aprovação.
9. **Decisão arquitetural ≠ delegável**: oferecer **alternativas e contraponto**, não "a melhor"; a decisão vira ADR assinado pelo humano.
10. **Honestidade de resultado**: reportar teste falhando, passo pulado ou dúvida pendente; nada de "deve estar ok".
11. **Handoff**: ao encerrar sessão longa, deixar estado, pendências e prompt de retomada (padrão já usado no `sgi-copel`: `HANDOFF.md`).
12. **O agente é um ator auditável (AUD-96)**: usa credencial de escopo mínimo, **sem acesso permanente a produção**, nunca altera produção fora de PR aprovado por humano, e deixa rastro (PR/commit/log) de tudo o que fez. Não cria, amplia ou compartilha acessos/contas, rotinas agendadas ou integrações sem pedido explícito e sem atualizar os inventários.
13. **O agente aprende com as próprias falhas (MC-13/14/19)**: segue as `aprendizado/licoes-ativas.md` carregadas na sessão; antes de começar trabalho numa categoria, consulta as lições dela; quando for corrigido pelo usuário, ou quando algo falhar, registra a lição (ou incrementa a recorrência) **antes de encerrar a sessão** e propõe a ação de maior nível possível (eliminar > automatizar > padronizar > documentar > orientar). Análise sempre sem culpa.

Checklist operacional: [`checklists/sessao-ia.md`](checklists/sessao-ia.md).

---

## 7. Protocolo de exceção (divergir de uma regra)

O curso rejeita tanto desligar regra globalmente quanto burlar métrica. Para divergir de uma regra **OBRIGATÓRIA**:

1. Exceção **local e mínima** (escopo do arquivo/linha/PR), nunca global.
2. Comentário/linha no PR com: regra (ID), motivo técnico, risco aceito, **data de revisão**.
3. Se for estrutural ou durar >1 sprint: **ADR**.
4. Quem revisa confere se a justificativa **ainda vale** (mudou a validação? mudou o contexto?).

Se uma regra gera falso positivo recorrente (>50% dos achados descartados), a regra/ferramenta é que deve ser reconfigurada em PR — não ignorada (CI-09).

---

## 8. Manutenção do harness

- **Motor de melhoria:** o ciclo da prática 14 (`MC-*`) é o mecanismo oficial de evolução do harness — lições em `aprendizado/`, mudanças registradas no `CHANGELOG.md`, revisões semanal, mensal e trimestral, poda de regras (MC-18). Depois de qualquer mudança no harness: `node harness/scripts/check-harness.mjs`.
- O harness é **código**: muda por PR, com motivo. Regra nova nasce de incidente, retrospectiva ou nova aula, citando a fonte.
- Cada lição de projeto real (ex.: `sgi-copel`) que for generalizável **volta** para `practices/` (e sai do app).
- Revisão trimestral: regras que ninguém cumpre → ou viram automação (gate) ou são removidas.
- Não copiar material bruto do LMS para dentro de apps; citar o harness.
