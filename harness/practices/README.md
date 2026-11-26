# Práticas do harness

Práticas destiladas do curso FullCycle 4.0 / Geração Tech, organizadas em **regras com ID** que podem ser citadas em planos, PRs e reviews (ex.: "viola TEST-07").

> Antes de usar: leia [`../PROTOCOLO.md`](../PROTOCOLO.md) (gate de leitura, tiers S/A/B, ciclo de vida, DoD).

| # | Arquivo | Prefixo | Tema |
|---|---------|---------|------|
| 01 | [processo-agil.md](processo-agil.md) | `PROC` | Ágil, Scrum/Kanban, issues, backlog, DoD, estimar e fatiar |
| 02 | [git-versionamento.md](git-versionamento.md) | `GIT` | Modelo do Git, branches, PR, Conventional Commits, SemVer, conflitos |
| 03 | [clean-code-solid.md](clean-code-solid.md) | `CODE` | Clean Code, POO, SOLID, Clean Architecture, padrões, smells, refatoração |
| 04 | [testing-quality.md](testing-quality.md) | `TEST` | Pirâmide, AAA, doubles, TDD, coverage, mutação, legado, determinismo |
| 05 | [ci-quality-gates.md](ci-quality-gates.md) | `CI` | GitHub Actions, quality gates, branch protection, SAST/SCA, revisão de PR |
| 06 | [containers-ambientes.md](containers-ambientes.md) | `ENV` | Docker/Compose, 12-factor, paridade, config, IaC, GitOps |
| 07 | [seguranca.md](seguranca.md) | `SEC` | Shift-left, ameaças, OWASP, segredos, menor privilégio, cadeia de suprimentos |
| 08 | [devops-delivery.md](devops-delivery.md) | `OPS` | DevOps, DORA, trunk-based, flags, deploy gradual, rollback, incidentes |
| 09 | [observability.md](observability.md) | `OBS` | Logs/métricas/traces, RED/USE, percentis, OTel, SLI/SLO, alertas |
| 10 | [architecture-docs.md](architecture-docs.md) | `ARQ` / `DOC` | Maturidade, DDD, C4, ADR, API/OpenAPI, README, docs vivas |
| 11 | [performance-escala.md](performance-escala.md) | `PERF` | Medir antes, cache, filas, banco, escala, carga (k6), CAP/PACELC |
| 12 | [ai-assistant.md](ai-assistant.md) | `IA` | IA no desenvolvimento: prompts, contexto, riscos, ciclo, governança |
| 13 | [auditoria-governanca.md](auditoria-governanca.md) | `AUD` | **Auditoria de sistemas — 4 pilares**: acessos, mudanças, rotinas computacionais, interfaces; evidências; LGPD. *(origem: pesquisa externa, não o curso)* |
| 14 | [melhoria-continua.md](melhoria-continua.md) | `MC` | **Melhoria contínua — falhas viram aprendizado**: registro de lições, análise sem culpa (AAR), hierarquia de mecanismos, verificação de eficácia, lições ativas para agentes, revisões periódicas, poda de regras. *(origem: pesquisa externa)* |
| 15 | [ux-mobile.md](ux-mobile.md) | `UXM` | **UX para apps mobile/PWA**: sem scroll de página, sem pull-to-refresh, Voltar nunca sai do app, toast no lugar de erro inline, paleta única, listas paginadas, grade de ícones, wizards. *(origem: decisões do Pedro)* |

## Formato de cada arquivo

1. **Fontes** (arquivos do espelho do curso).
2. **Por quê** (princípios curtos).
3. **Tabela de regras** — `ID | força | regra | tier mínimo`.
4. **Como fazer** (exemplos, comandos, números do curso).
5. **Anti-padrões** e **armadilhas / ressalvas**.
6. **Checklist rápido**.

## Mapa tier × força (resumo)

- **S** (spike): só o piso de segredos/gitignore/README com prazo.
- **A** (uso real): processo, git, código, testes unitários, `verify` em CI, `.env.example`, logs no stdout.
- **B** (produção séria): tudo + gates bloqueantes, SAST/SCA/secret/image scan, autorização testada, SLO, runbooks, rollback ensaiado, contrato verificado, **auditoria completa (AUD)**.

> As práticas `01–12` vêm do curso; a `14` (melhoria contínua, ver [`../reference/melhoria-continua-fontes.md`](../reference/melhoria-continua-fontes.md)) é o motor que faz o harness evoluir; a `13` vem de pesquisa em fontes externas (ver [`../reference/auditoria-fontes.md`](../reference/auditoria-fontes.md)) e reaproveita boa parte das anteriores como **evidência de controle**.

Fontes brutas FullCycle: `../modules/`, `../auloes/*/transcript.md`, `../bibliography/`. Rastreabilidade: [`../reference/rastreabilidade-curso.md`](../reference/rastreabilidade-curso.md).  
Pack + ponte GenAI (candidato a destilação): [`../metodologias/ia-generativa-40/`](../metodologias/ia-generativa-40/SOURCE.md) · [`../reference/ponte-fullcycle-ia-generativa.md`](../reference/ponte-fullcycle-ia-generativa.md).
