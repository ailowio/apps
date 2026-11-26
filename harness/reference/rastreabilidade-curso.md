# Rastreabilidade: material do curso → regras do harness

Cada fonte do espelho (`modules/`, `auloes/`) foi lida e destilada. Esta tabela diz **onde cada assunto foi parar**. Se uma regra parecer "sem fonte", procure aqui ou em [`ressalvas.md`](ressalvas.md) (marcada como adaptação).

## Módulo 1 — Engenharia de Software e IA (`modules/m1/`)

| Fonte (LMS cmid) | Assunto | Destino no harness |
|------------------|---------|--------------------|
| `docker-aula1.md` (6878), `docker-resumo.md` (7059), `videos/aula-01` | Imagem/container/Dockerfile/volumes/Compose, boas práticas de imagem, exercício da API | `practices/containers-ambientes.md` (ENV-*), `templates/docker/` |
| `git-aula2.md` (6885), `git-aula2-parte2.md` (6888), `git-resumo.md` (7061) | Modelo do Git, staging, branches, PR, conflitos, Conventional Commits, SemVer, tags | `practices/git-versionamento.md` (GIT-*) |
| `poo-aula3.md` (6890), `poo-resumo.md` (7062) | 4 pilares da POO, invariantes, composição, polimorfismo, abstração, exercício do carrinho | `practices/clean-code-solid.md` (CODE-14..16, 20) |
| `eng-limpa-conteudo.md` (6895), `eng-limpa-resumo.md` (7063), `eng-limpa-slides.md` (6892) | Clean Code, smells, refatoração, SOLID, Clean Architecture, TDD, Boy Scout | `practices/clean-code-solid.md` (CODE-*), `testing-quality.md` (TEST-06) |
| `ia-assistente.md` (6898), `ia-aprofundamento.md` (6975), `ia-taulli-slides.md` (6900) | LLMs, prompts, few-shot/CoT, ferramentas, contexto, segurança/licenças, testes e legado com IA, code review, governança | `practices/ai-assistant.md` (IA-*), `checklists/sessao-ia.md`, `templates/prompt-ia.md` |

## Módulo 2 — Qualidade e Testes com IA (`modules/m2/`)

| Fonte | Assunto | Destino |
|-------|---------|---------|
| `testes-software.md` (6903), `testes-slides*.md`, `videos/aula-01..02` | Pirâmide, AAA, doubles, TDD, coverage, Jest/Supertest | `practices/testing-quality.md` (TEST-*) |
| `testes-extra.md` (6905), `m2-extra.md` (6979) | Regra de Boehm/Dijkstra/Myers, matriz de níveis, leis do Uncle Bob, cobertura que engana, mutação, frete | `testing-quality.md` (TEST-05/14/15), `ressalvas.md` |
| `testes-ia-conteudo.md` (6910), `testes-ia-slides*.md` | LLM para testes, edge cases, mocks, E2E, flaky, governança em PR | `testing-quality.md` + `ai-assistant.md` (IA-08) |
| `github-actions.md` (6977) | CI, workflow, serviços, segredos, forks, fail fast, flaky, exercício | `practices/ci-quality-gates.md` (CI-*), `templates/ci-github-actions.yml` |
| `quality-gates.md` (6978) | Gates, branch protection, SAST/SCA, exceções, IA em PR, métricas do pipeline | `ci-quality-gates.md` (CI-04/08..12/16) |

## Módulo 3 — DevOps (`modules/m3/`)

| Fonte | Assunto | Destino |
|-------|---------|---------|
| `devops-cultura.md` (6981) | Incentivos, 3 Caminhos, CALMS, DORA, medir sem punir | `practices/devops-delivery.md` (OPS-01) |
| `devops-entrega.md` (6982) | Trunk-based, flags, blue-green/canário/rolling, postmortem, runbook | `devops-delivery.md` (OPS-02..09), `templates/{feature-flag,postmortem,runbook}.md` |
| `ambientes-segredos.md` (6984), `seguranca-slides.md` (7301) | Paridade, config, menor privilégio, segredos, IaC, GitOps | `containers-ambientes.md` (ENV-03..05, 15..18), `seguranca.md` (SEC-01/05..08) |
| `seguranca-entrega.md` (6985) | Shift-left, threat model, OWASP, SCA, imagens/SBOM, supply chain | `practices/seguranca.md` (SEC-*), `templates/threat-model.md` |
| `logs-metricas.md` (6987), `obs-slides.md` (7302) | Logs estruturados, métricas, RED/USE, percentis, cardinalidade, OTel, SLI/SLO | `practices/observability.md` (OBS-*), `templates/slo.md` |
| `performance-incidentes.md` (6988) | Sintoma, sanitização, tendências, correlação≠causa, medir, N+1, postmortem assistido | `observability.md`, `performance-escala.md` (PERF-08), `checklists/incidente.md` |

## Módulo 4 — System Design (`modules/m4/`)

| Fonte | Assunto | Destino |
|-------|---------|---------|
| `maturidade.md` (6990) | Big Ball of Mud → monólito modular → microsserviços, Richardson | `practices/architecture-docs.md` (ARQ-01..06, 11) |
| `modelagem-c4.md` (6991) | DDD, bounded contexts, C4, ADR, trade-offs | `architecture-docs.md` (ARQ-02..10), `templates/adr.md` |
| `docs-viva.md` (6993) | Docs como código, README, ADR no PR, OpenAPI, contract-first, Spectral | `architecture-docs.md` (DOC-*), `templates/{readme-app.md,openapi.yaml}` |
| `docs-ia.md` (6994) | IA redige/código prova, Schemathesis, docs no CI, onboarding/runbook, manutenção | `architecture-docs.md` (DOC-04..09), `ai-assistant.md` (IA-13) |
| `latencia-cache.md` (6996) | Medir, percentis, cache, filas, banco, escala | `practices/performance-escala.md` (PERF-01..07, 10) |
| `carga-consistencia.md` (6997) | Tipos de carga, k6, profiling, CAP/PACELC, IA em gargalos | `performance-escala.md` (PERF-09..15), `templates/k6-smoke.js` |

## Aulões (`auloes/01..07`) — conteúdo ao vivo

| Aulão | Data | Temas do instrutor que **acrescentam** ao material escrito | Destino |
|-------|------|------------------------------------------------------------|---------|
| 01 | 2026-09-14 | Docker na prática (Nginx+PHP+MySQL, Compose, `.dockerignore`, camadas, pasta `docker/` por serviço) | ENV-* |
| 02 | 2026-09-21 | Ágil, Scrum/Kanban, backlog/sprint, issues/Projects no GitHub, PO, simulação de sprint, revisão de PR | `processo-agil.md` (PROC-*) |
| 03 | 2026-09-30 | KISS/DRY/SoC, smells, número mágico, Strategy vs Factory, **onde a IA ajuda/atrapalha**, contexto/restrições/contraditório, over-engineering, OWASP | `clean-code-solid.md`, `ai-assistant.md` (IA-11/20) |
| 04 | 2026-10-05 | Valor econômico do QA, pirâmide (Fowler), **determinismo/independência**, **anti-patterns de teste**, coverage + Goodhart | `testing-quality.md` (TEST-09/14, anti-patterns) |
| 05 | 2026-10-19 | Projeto final (livre), coverage na prática, `make`/containers, lead time de PR | `processo-agil.md` (PROC-09), TEST |
| 06 | 2026-10-26 | DevOps: lote pequeno, estratégias de deploy (canário/blue-green/rolling), `latest`, ambientes efêmeros, SBOM, chave SSH vazada, soft delete | `devops-delivery.md`, `containers-ambientes.md`, `seguranca.md` |
| 07 | 2026-11-05 | **Projeto final A/B**, branch protegida, IaC com OpenTofu/GCP/OIDC/túnel Cloudflare, C4/ADR, k6, observabilidade | `reference/projeto-referencia.md`, `containers-ambientes.md` (ENV-15..17) |

## Fora do curso: auditoria de sistemas (prática 13, `AUD`)
Não há conteúdo de auditoria de TI no curso. A prática 13 nasceu de pesquisa externa (COBIT 2019, ISA 315/NBC TA 315, ISO 27001, NIST 800-53, LGPD, livros) — ver [`auditoria-fontes.md`](auditoria-fontes.md). Reaproveita regras do curso como evidência: aprovação+CI (GIT-07, CI-08), CHANGELOG/SemVer (GIT-13), ADR (ARQ-08), logs (OBS-01), runbooks/postmortem (OPS-07/08), contratos (DOC-03/05), idempotência/DLQ (PERF-07), menor privilégio e segredos (SEC-01/07/08).

## Fora do curso: melhoria contínua (prática 14, `MC`)
O curso apresenta o postmortem sem culpa (M3, OPS-07), as métricas DORA (OPS-01) e o "aprendizado contínuo" como terceiro caminho do DevOps, mas não define um mecanismo de aprendizado do próprio processo. A prática 14 completa isso com pesquisa externa (Google SRE, Westrum/DORA, Allspaw, ISO 9001 §10, PDSA, AAR, AWS COE) — ver [`melhoria-continua-fontes.md`](melhoria-continua-fontes.md).

## Bibliografia (`bibliography/`)
Catálogo consolidado em [`leituras.md`](leituras.md).

## Curso irmão: IA Generativa 4.0 (`id=42`)

Não está neste espelho (`modules/` é só FullCycle `id=43`). Pack e transcripts: [`../metodologias/ia-generativa-40/`](../metodologias/ia-generativa-40/SOURCE.md).  
**Ponte operacional** (mapa módulo↔práticas, padrões P-RAG/MCP/AUTO/AGT, aplicações em ailow-*/sgi-copel, backlog de destilação): [`ponte-fullcycle-ia-generativa.md`](ponte-fullcycle-ia-generativa.md).

## Lacunas conhecidas do espelho
- Slides do LMS (`*-slides.md`) têm pouco texto (conteúdo em imagem) — ver `inventory/status.md`.
- O **slide oficial do projeto final** não está no espelho; os requisitos vieram da fala do instrutor (aulões 05–07). Validar com o slide antes de usar como critério formal.
- Os aulões são transcrições de áudio de aulas ao vivo (ruído, falas de alunos, nomes mal transcritos); o harness só absorveu conteúdo técnico recorrente ou explicitamente enfatizado.
