# Ressalvas, divergências e adaptações

Onde o material do curso é simplificado, ambíguo ou se contradiz — e o que o harness decidiu. Leia antes de citar números do curso em documento formal.

## 1. Adaptações do harness (não são "do curso")

| Item | Decisão | Motivo |
|------|---------|--------|
| **Tiers S/A/B** | Criados pelo harness (PROTOCOLO §3) | O curso diz que maturidade é contextual (M4) e propõe projeto A/B (aulão 07) — o harness generaliza em 3 níveis para não impor rigor de produção a spikes nem relaxar em sistemas sérios |
| **IDs de regra** (`TEST-07` etc.) | Criados pelo harness | Tornar regras citáveis em plano, PR e review |
| **Comando único `verify`** | Regra CI-01 | Decorre do "mesmas verificações, mesmo ambiente"; no `erp-referencia` já existe (`pnpm verify`) |
| **Pin de actions por SHA em tier B** | CI-18 | O curso ensina o princípio (M3 supply chain); os exemplos dele usam `@v4`. Harness: first-party por tag major em A, terceiros por SHA em B |
| **Gate de reversão numérico obrigatório** | OPS-05 | Curso: "sem métrica instrumentada, canário vira deploy às cegas" |
| **Handoff entre sessões** | PROTOCOLO §6.11 | Prática já usada no `erp-referencia` (`HANDOFF.md`, skill `execucao-em-sessoes`) |
| **Prática 13 — Auditoria (`AUD-*`)** | Criada a pedido do usuário após visita do auditor de sistemas; **não é do curso** | O curso cobre segurança/entrega mas não auditoria de TI; fontes externas com status de verificação em `auditoria-fontes.md`. Prazos (revisão de acessos trimestral/semestral, remoção em N dias, retenção) são **parametrizáveis**: definir com o auditor/negócio |
| **AUD-96 (agentes de IA como atores auditáveis)** | Adaptação do harness | Junta IA-* do curso com controles de acesso/mudança de auditoria |
| **Prática 14 — Melhoria contínua (`MC-*`)** | Criada a pedido do usuário; **não é do curso** | Metodologias externas com status de verificação em `melhoria-continua-fontes.md`. A hierarquia de 5 níveis, o escalonamento por recorrência (MC-11), as lições ativas com limite de 25 (MC-13), os hooks e os prazos ("≤ 1 dia", cadências) são **desenho do harness**, ajustáveis na revisão trimestral |

## 2. Números que o curso apresenta com ressalva

| Tema | O que o material diz | Postura do harness |
|------|----------------------|--------------------|
| Custo de bug 1x/10x/100x/1000x (`testes-extra.md`) vs "até 100x" (`testes-software.md`) | `m2-extra.md` afirma que a fórmula "10× por fase" é **simplificação**; tendência é consistente, números variam | Citar **tendência** (Boehm, 1981), não multiplicador, ou citar a fonte e o contexto |
| Pirâmide 70/20/10 (vídeo M2) | "Segundo a literatura"; os books falam só em "muitos/menos/poucos" | Usar como **ordem de grandeza**; o que importa é a forma |
| Tempos "< 5 ms / 100 ms–2 s / 5–30 s" por nível de teste | Ordem de grandeza | Idem |
| Meta de coverage | Vídeos mostram `coverage`; books: **não use número absoluto** | Gate = não-regressiva (CI-04); 100% **de ramos** só onde a regra é crítica (exercício do curso) |
| "Pipeline > 10 min é alerta"; ">5% falhas sem mudança" | Limites sugeridos | Usar como ponto de partida; calibrar ao app |
| OWASP Top 10 | Curso alerta: "consulte a edição vigente" | SEC-20 |

## 3. Possíveis desatualizações em exemplos (verificar ao usar)

- `docker-aula1.md` usa `python:3.9-slim` (EOL) e `docker-resumo.md` usa `3.12` — **sempre confirmar versão suportada** (ENV-19).
- Exemplo de CI com `node-version: 22` e `postgres:16-alpine`; Trivy `@0.28.0`; `semgrep/semgrep-action@v1`; `actions/checkout@v4` — são do material do curso. **Conferir a forma/versão atual na documentação oficial antes de fixar** (o template marca isso).
- Hash do `actions/checkout@b4ffde…` no material é **ilustrativo** (o próprio curso avisa).
- Exemplos de OpenAPI 3.1, k6, Spectral, Schemathesis: ferramentas ativas, mas confira a sintaxe vigente.

## 4. Divergências didáticas (não são conflitos reais)

| Tema | Resolução |
|------|-----------|
| Aulão 01: "minimize camadas" × resumo Docker: "ordene camadas para cache" | Ambos valem: poucas camadas **e** ordem estável→volátil (ENV-08) |
| Git: `reset --hard` ensinado como opção × "cuidado, destrutivo" | Local e não publicado: ok com `status`/`diff` antes; publicado: `revert` (GIT-11) |
| `git add .` aparece nos exemplos × "evite como hábito" | Exemplo didático; regra do harness é GIT-12 |
| IA: "peça alternativas" (aulão 03) × "peça um plano" (aulão 07, infra) | Complementares: alternativas para **decisão**, plano para **execução** já decidida |
| Gitflow citado como contexto × trunk-based como recomendação | Harness: trunk-based (OPS-02), salvo ADR em contrário |
| Deploy avançado (canário etc.) × "empresas com 60 devs fazem deploy simples" (aulão 07) | OPS-10: escolher pela tolerância real a indisponibilidade |

## 5. O que o curso **não** cobriu (decidir caso a caso, com ADR)

Autenticação/autorização em profundidade (além de OWASP/least privilege) · multi-tenancy/RLS · migrações de banco como disciplina própria · front-end (a11y, estado, design system) · mobile · custo de nuvem (FinOps) · LGPD/compliance · backup/DR formal · feature management como produto · versionamento de eventos/contratos assíncronos · resiliência (circuit breaker, bulkhead — só citado via *Release It!*).
Esses temas aparecem no `erp-referencia` (RLS, Edge Functions, design system) — ver [`../adoption/erp-referencia.md`](../adoption/erp-referencia.md). Quando virarem recorrentes, criar prática nova no harness.

## 6. Material comercial
`bibliography/tom-taulli.md`: obra comprada à parte; só o que o LMS publicou está espelhado. Não versionar PDFs/vídeos proprietários.
