# Projeto de referência do curso (níveis A e B) — como "app padrão ouro"

> **Fonte:** fala do instrutor nos aulões 05–07 (o slide oficial do projeto final **não** está no espelho — validar antes de usar como critério formal). Aqui ele serve como **molde de app bem-feito**: tudo o que o curso considera "completo".

## Regras de entrega do curso
- Individual ou grupo de até 3; nota individual. Quem não aparece no histórico de commits não é avaliado.
- Entrega via Moodle: **repositório organizado + vídeo explicando + tudo documentado**. Prazo informado no aulão 07: até dia 16 (de novembro de 2026).
- Pode ser só back-end. Deve ser prático e cobrir o conteúdo do curso.
- Adotar **commits semânticos** (Conventional Commits), `CONTRIBUTORS.md`, board com tasks e fluxo de PR (mesmo simulando squad).
- Uso de IA é aconselhado ("é como se desenvolve software hoje") — mas o autor defende a própria parte na apresentação.

## Nível B (mais simples) — API de domínio único
- README + **ADR** + **OpenAPI** (Swagger) descrevendo endpoints, entrada e saída.
- CI (GitHub Actions) garantindo: instala dependências, **testes ok**, **lint**.
- **Branch protegida** (sem push direto na principal).
- **Segredos fora do repo**, provisionados na plataforma/`.env`.
- **Docker/Compose** para rodar local (pilar IaC do curso) — mesmo que o deploy use plataforma que dispense Docker.
- Teste de carga **k6** (smoke) recomendado.

## Nível A (avançado) — ex.: marketplace modular
- Tudo do B (recomendado) **+**
- **Monólito modular**: catálogo, pedido, pagamento — cada pessoa desenvolve um módulo/endpoint.
- Arquitetura documentada com **C4** (contexto/contêineres) e mapa de contextos.
- **k6 em 3 estágios** (smoke/carga/estresse) com thresholds; mínimo: um teste.
- Opcional avançado: pipeline de **deploy contínuo real** com IaC (OpenTofu/Terraform), Jenkins, GCP etc.
- Planejamento em equipe: reunião, tasks no board, PRs cruzadas.

## Dica do instrutor para quem está começando
Escolha o B; aplique uma técnica do A só se sobrar tempo. Não é demérito.

## Mapeamento para tiers do harness
| Entregável do curso | Prática do harness | Tier |
|---------------------|--------------------|------|
| README, ADR, OpenAPI | DOC-02/03, ARQ-08/09 | A→B |
| CI com deps/testes/lint | CI-01..07 | A |
| Branch protegida | GIT-07, CI-08 | B |
| Segredos fora | SEC-01, ENV-04 | S |
| Docker/Compose | ENV-01..14 | A |
| k6 | PERF-11/12 | B |
| C4 + contextos | ARQ-03/04/10 | A→B |
| Board + PRs + commits semânticos | PROC-*, GIT-03/08 | A |
| Monólito modular | ARQ-05 | A |
| IaC + deploy contínuo | ENV-15..17, OPS-04 | B |

**Leitura:** um app **tier B** do harness ≈ **Projeto Nível A + operação (SLO, runbooks, postmortem)**. Um app **tier A** ≈ **Projeto Nível B**. Um **tier S** é o piso (segredos, gitignore, README com prazo).

## Estrutura-base sugerida (derivada)
```
<app>/
  README.md  CHANGELOG.md  CONTRIBUTORS.md  CLAUDE.md  .env.example  .gitignore
  Dockerfile  docker-compose.yml  .dockerignore
  .github/  workflows/qualidade.yml  pull_request_template.md
  docs/  adr/  c4/  contexts.md  runbooks/  quality.md  harness-adoption.md
  openapi.yaml
  src/  <modulo-a>/  <modulo-b>/  shared/
  tests/ (unit, integration, e2e)  k6/
  scripts/ (verify, seed, deploy)
```
