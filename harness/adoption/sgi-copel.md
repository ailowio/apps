# Adoção do harness no `sgi-copel` (diagnóstico de leitura)

> **Escopo:** leitura apenas — nada no `sgi-copel` foi alterado. Repo: `C:\Users\pedro\Desktop\Ailow Technologies\apps\sgi-copel` (v2.454.0, ~3.476 arquivos TS/TSX, 591 arquivos de teste, 580 migrations, 96 Edge Functions, 519 commits no log local).
> **Tier sugerido: B** (financeiro, NF-e/cobrança via Asaas, multiusuário, dados de clientes, indústria em produção).
> **Método:** inspeção de `AGENTS.md`, `HANDOFF.md`, `.github/workflows/qualidade.yml`, `package.json`, `.cursor/`, `docs/`, estrutura de testes e migrations. Itens "não verificável" exigem checar a plataforma (ex.: GitHub Settings).
> **GenAI / RAG / n8n / agentes:** hipóteses de aplicação (não backlog) na ponte [`../reference/ponte-fullcycle-ia-generativa.md`](../reference/ponte-fullcycle-ia-generativa.md) §4.

## 1. O que o `sgi-copel` já faz (e valida o harness)

| Prática do harness | Evidência no repo |
|--------------------|-------------------|
| `verify` único (CI-01) | `pnpm verify` = lint (`--max-warnings 0`) + typecheck + test + typecheck:edge |
| CI com lint/tipos/testes + Edge Functions (CI-02/03/17) | `.github/workflows/qualidade.yml` (concurrency + `cancel-in-progress` + timeout; lockfile congelado) |
| Testes em volume e nos módulos críticos (TEST-01) | 591 testes: `financeiro-v2` (180), `modulo-grafico-v2` (118), `comercial-textil-v2` (117) |
| Tipagem forte (CODE) | `: any` / `as any` em apenas 1 arquivo |
| Spec → plano → implementação → handoff (PROC-01, IA-07, PROTOCOLO §6.11) | `docs/superpowers/specs` (70), `plans` (51), `handoffs`, `HANDOFF.md` |
| Contexto para agentes versionado e verificável (IA-06) | `AGENTS.md` com regras objetivas (versão `antd@6.5.1` pinada; "não tocar v1"; padrões de Modal/Form) + `.cursor/rules` |
| Isolamento de legado e versionamento por módulo (ARQ-01/05) | Módulos `*-v2` separados; antd só em `*-v2`; lazy routes; v1 intocável |
| **Retirar legado ao tocar** (Boy Scout, CODE-07) | Regra Conta Azul: "melhorar o caminho SGI e retirar o legado"; flag `corteApi.ts` |
| Deploy de Edge Function por script determinístico (OPS-04) | `scripts/deploy-edge-function-cloud.mts` + rule |
| Segredos fora do repo (SEC-01, ENV-04) | `.env`/`.env.*` no `.gitignore`; `.env.local.example`; README alerta "nunca `service_role` no front" (SEC-09) |
| SemVer + CHANGELOG (GIT-13, DOC-10) | CHANGELOG ~320 KB (Keep a Changelog), um bump por feature |
| RLS no banco (SEC-04) | 101 migrations habilitam RLS |
| Documentação por domínio/módulo (DOC-01) | `docs/modulos/*`, `docs/<modulo>-v2/*`, design system |
| Qualidade de sessão (IA) | Skills pessoais do Pedro (nível usuário, não ficam no repo): `pre-production-audit`, `sgi-quality-security-gate`, `sgi-module-v2-upgrade`, `copel-context`, `execucao-em-sessoes`; no repo: `.cursor/skills/{asaas-sgi-rastreabilidade,versionamento-de-pendencias}` |

> Muito do que o curso ensina **já é praticado** — o harness consolida e dá IDs. O ganho está nas lacunas abaixo.

## 2. Lacunas frente ao tier B (verificadas localmente)

| # | Lacuna | Regra | Evidência | Prioridade |
|---|--------|-------|-----------|------------|
| 1 | **Sem scan de segredos** (pre-commit nem CI) | SEC-05 | sem `.husky`/gitleaks; workflow só tem lint/tipos/testes | **P0** |
| 2 | **Sem SCA no pipeline** (`audit` no CI) e sem config versionada de Dependabot/Renovate — alertas podem estar ativos na plataforma (**verificar em Settings → Security**) | SEC-10 | sem `dependabot.yml`/`renovate.json`; sem `audit` no workflow | **P0** |
| 3 | **Sem SAST** (Semgrep) | SEC-14, CI-11 | ausente no workflow | P1 |
| 4 | **Sem gate de cobertura** (nem config de coverage) | TEST-14, CI-04 | nenhuma config de `coverage` em `vite.config.ts`/`package.json` | P1 |
| 5 | **Sem ADRs** | ARQ-08/09 | `docs/adr/` não existe; decisões vivem em specs/CHANGELOG/AGENTS | P1 |
| 6 | **Sem E2E** nos fluxos críticos (financeiro, NF, cobrança) | TEST-13 | sem `e2e/`/Playwright config (há `playwright` em devDeps e `.playwright-mcp`, mas sem suíte) | P1 |
| 7 | **Sem observabilidade formal** (logs JSON/`request_id`, rastreamento de erros, SLO) | OBS-01/02/10/12 | sem Sentry/OTel em `package.json` | P1 |
| 8 | **Sem teste de autorização A×B automatizado** como padrão | TEST-17 | RLS presente (101 migrations), mas verificar se há testes de policy | P1 |
| 9 | **Sem contrato de API** para as Edge Functions expostas (96) | DOC-03/05 | sem `openapi*` | P2 |
| 10 | **Sem runbooks/postmortem formalizados** | OPS-07/08 | sem pasta de runbooks | P2 |
| 11 | **Sem k6/carga** | PERF-11 | ausente | P2 (priorizar para jobs/relatórios pesados) |
| 12 | `README.md` ainda contém texto genérico do Lovable ("REPLACE_WITH_PROJECT_ID") | DOC-02 | README | P2 (rápido) |
| 13 | Actions de terceiros por tag (`@v4`) — ok para first-party em A; em B considerar SHA | CI-18 | workflow | P3 |
| 14 | Muitos arquivos temporários na raiz (`tmp-*.png`, `matchs-itau-delta.png`, `tmp-nfe-parse-err.txt`, `dumps/`) — checar se algum contém dado real | SEC-01/16, GIT-04 | raiz do repo | P2 |

## 3. Pontos **não verificáveis** localmente (checar na plataforma)

- Branch protection em `main`/`dev`: PR obrigatório, checks obrigatórios com nomes estáveis (`app`, `edge-functions`), sem bypass (**GIT-07, CI-08/10**).
- Secrets do GitHub/Supabase/Netlify: escopos mínimos, rotação (**SEC-07/08**).
- Backups/PITR do Supabase e restauração testada (**OPS/release**).
- Branches de módulo longas (`comercial-textil-v2.0`, `conexao-conta-azul`, `ecossistema-compras`…): idade e divergência de `main` — o harness recomenda branches curtas (**OPS-02/GIT-09**); se forem de longa duração, usar **feature flags** e integração frequente.

## 4. Plano de adoção sugerido (sem tocar em regra de negócio)

**Fase 1 — fechar os riscos (1–2 sessões)**
1. Adicionar `gitleaks` (pre-commit + job `seguranca` no CI) e **rodar uma varredura de histórico completo** — se achar algo, revogar (SEC-06).
2. Habilitar Dependabot + `pnpm audit --prod` (bloqueando alto/crítico; exceções com data).
3. Corrigir README (remover boilerplate Lovable; apontar para `AGENTS.md`, `CHANGELOG`, harness).

**Fase 2 — gates de qualidade (2–3 sessões)**
4. Coverage no Vitest (branch) + gate **não-regressivo** (base = `main`).
5. Semgrep `p/default` bloqueando só alto/crítico; exceções locais documentadas.
6. Criar `docs/adr/` com ADR 001+ registrando as decisões já tomadas (ex.: "antd só em `*-v2`", "desligar Conta Azul", "versão granular por feature", "deploy de Edge Function por script") — **escrever o passado importante com alternativas descartadas**.

**Fase 3 — operação (progressivo)**
7. Logs estruturados + `request_id` nas Edge Functions; Sentry no front/edge (OBS-12).
8. SLO para fluxos críticos (emissão de NF, conciliação, cobrança); runbooks dos 3 sintomas mais prováveis.
9. Testes de autorização A×B nas policies RLS mais sensíveis (financeiro).
10. E2E (Playwright, poucos) nos 3–5 fluxos de maior risco; k6 nas rotas/relatórios pesados.

## 5. Lições do `sgi-copel` que **voltam** para o harness
- Granularidade de versão por feature + CHANGELOG detalhado funciona bem para sistema em evolução contínua (GIT-13, nota).
- `AGENTS.md` com regras de **áreas protegidas** ("não tocar v1", "não reativar Conta Azul") é o melhor antídoto contra efeito colateral de agente → incluído em `templates/app-CLAUDE.md`.
- Specs + planos + handoff por sessão reduzem perda de contexto → PROTOCOLO §6.11.
- Regra "ao tocar legado desligado, retirar em vez de estender" → candidata a CODE-xx quando houver 2º caso em outro app.
- Skills (`copel-context` etc.) funcionam como "harness local" por app: manter o padrão **harness global (`D:\apps\harness`) + contexto de app (`CLAUDE.md`/`AGENTS.md`/skills)**. Considerar versionar no repo do app as skills que hoje são só de nível usuário, para não dependerem da máquina.

## 6. Como usar este documento
Tratar como backlog de uma "versão 2.x de qualidade": cada item vira issue/PR pequena com o checklist `nova-feature`. Reavaliar este diagnóstico a cada trimestre (PROTOCOLO §8).
