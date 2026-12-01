# 05 · CI, Quality Gates e revisão de PR (`CI`)

**Fontes:** `modules/m2/github-actions.md`, `quality-gates.md`, `modules/m3/seguranca-entrega.md` (pin de actions, Trivy), `modules/m1/ia-aprofundamento.md` §10, `auloes/05` (pipeline, coverage), `auloes/07` (branch protegida, Actions).

## Por quê

- **CI = integrar com frequência e verificar *automaticamente*, sempre igual, no mesmo ambiente.** Integrar todo dia e rodar teste "na máquina quando lembra" é *integração manual com esperança*.
- Contrato da CI: nenhum commit entra na `main` sem passar pelas mesmas verificações → quando quebra, a causa costuma ser o **último commit**.
- **Um teste vermelho sem consequência é só aviso; um que impede o merge é um gate.** E um gate só funciona se for impossível contornar.
- CI cobre até o artefato pronto (deps, lint, testes, build). CD (publicar) é tratado em OPS.

## Regras

| ID | Força | Regra | Tier |
|----|-------|-------|------|
| CI-01 | OBRIGATÓRIO | Existe **um comando único `verify`** (lint + tipos + testes [+ build]) que roda **igual** local e no CI. *(adaptação do harness; no `erp-referencia`: `pnpm verify`)* | A |
| CI-02 | OBRIGATÓRIO | Pipeline dispara em **`pull_request` e `push` na `main`**. | A |
| CI-03 | OBRIGATÓRIO | **Falhar cedo**: passos baratos antes (lint, tipos) dos caros (integração, build, scan). Passo que falha interrompe os seguintes. | A |
| CI-04 | OBRIGATÓRIO | Gate de cobertura = **não cair vs `main`** (não "80% absoluto"). | B |
| CI-05 | OBRIGATÓRIO | Dependências por **lockfile** (`npm ci`/`pnpm install --frozen-lockfile`/`pip` com versões fixas) — falhar se lockfile fora de sincronia. | A |
| CI-06 | RECOMENDADO | **Cache** de dependências; jobs independentes em **paralelo** (lint / unit / integração). `matrix` só quando compatibilidade multi-versão for real. | A |
| CI-07 | OBRIGATÓRIO | **Permissões mínimas** do `GITHUB_TOKEN` declaradas no workflow (`permissions: contents: read` …). | A |
| CI-08 | OBRIGATÓRIO | **Branch protection** na `main`: PR + ≥1 aprovação + checks obrigatórios + branch atualizada + sem bypass de admin (ou bypass registrado). | B |
| CI-09 | OBRIGATÓRIO | Falso positivo → **exceção local documentada em PR** (comentário com motivo + revisão), **nunca** desativar regra globalmente. Ferramenta com >50% de achados descartados → reconfigurar. | A |
| CI-10 | OBRIGATÓRIO | **Check obrigatório tem nome estável**: renomear job sem atualizar a regra de proteção bloqueia PR para sempre. | B |
| CI-11 | OBRIGATÓRIO | Gate de segurança **progressivo**: dia 1 bloqueia só **alto/crítico**; documentar exceções; aumentar rigor aos poucos. | B |
| CI-12 | OBRIGATÓRIO | **IA em PR = comentarista, nunca aprovadora.** Comentário automático não é aprovação. | A |
| CI-13 | OBRIGATÓRIO | **PR vindas de fork não recebem segredos**; nunca usar `pull_request_target` para executar código da PR. | B |
| CI-14 | OBRIGATÓRIO | **Segredos só em secrets** do repositório/ambiente; nunca no YAML (exceto senha de DB efêmero do job de teste). Nunca imprimir/derivar (base64) segredo em log. | A |
| CI-15 | RECOMENDADO | Teste intermitente: **sem retry automático até passar** (TEST-10). Retentativa só para causa externa (registry fora), limitada. | A |
| CI-16 | RECOMENDADO | Acompanhar **métricas do pipeline**: tempo médio (alerta >10 min em PR pequena), % de falhas sem mudança de código (>5%), tempo abertura→merge, nº de bypasses (qualquer um sem registro). | B |
| CI-17 | RECOMENDADO | `concurrency` com `cancel-in-progress` para não acumular runs; `timeout-minutes` em todo job. | A |
| CI-18 | OBRIGATÓRIO | Actions de terceiros **fixadas por SHA de commit** (não tag mutável) em tier B; first-party (`actions/*`) pode usar tag major em tier A. *(adaptação; curso ensina pin por hash)* | B |

## Pipeline de referência (completo → ver [`../templates/ci-github-actions.yml`](../templates/ci-github-actions.yml))

Jobs: `lint` ∥ `typecheck` ∥ `test-unit` → `test-integration` (Postgres como `services:`) → `security` (SAST + SCA + secret scan) → `build` → `image-scan` (Trivy `CRITICAL,HIGH`, `exit-code: 1`) → (CD).

```yaml
permissions: { contents: read }
steps:
  - uses: actions/checkout@v4
  - uses: actions/setup-node@v4
    with: { node-version: 22, cache: npm }
  - run: npm ci          # falha se lockfile ≠ package.json (desejado)
  - run: npm run lint
  - run: npm test
```

Postgres de teste: `services: postgres:16-alpine` + `--health-cmd "pg_isready"`; credencial de teste no YAML é aceitável **só** porque o banco existe apenas durante o job.

## Quality gates — o menu

| Gate | Custo/valor | Quando |
|------|-------------|--------|
| Compila / build | baixo/alto | sempre |
| Lint | baixo/alto | sempre |
| Tipos | baixo/alto | sempre |
| Testes unit | baixo/alto | sempre |
| Testes integração (DB real) | médio/alto | A+ |
| Coverage não-regressiva | baixo/médio | B |
| SAST (Semgrep `p/default`) | médio/alto | B (A: recomendado) |
| SCA (Dependabot, `npm audit --omit=dev`, `pip-audit`) | baixo/alto | A+ |
| Secret scan (gitleaks) pre-commit **e** CI | baixo/alto | A+ |
| Scan de imagem (Trivy) | médio/alto | B |
| Contrato OpenAPI (Spectral lint + Schemathesis) | médio/alto | B |
| Docs: "rota alterada ⇒ contrato alterado" | baixo/médio | B (com exceção justificada no PR) |
| Performance (k6 thresholds) | alto/alto | B em rotas críticas |

## Branch protection (GitHub → Settings → Branches)

1. Require a pull request (≥1 approval). 2. Require status checks (marcar jobs **pelo nome estável**). 3. Require branch up to date. 4. Do not allow bypass (ou auditar). 5. Sem force push na `main`.

## Revisão de PR (humana + IA)

IA é boa em mecânico: erro não tratado, query em laço, variável não usada, nome fora do padrão. É **fraca** em: se resolve o problema certo, se combina com a arquitetura, impacto em outros serviços. Isso é do humano.

- Pedir à IA: o que mudou / o que **não** mudou / riscos a olhar — e **conferir com o diff** (resumo que descreve algo ausente = alerta).
- Regras para a IA verificar precisam ser **verificáveis** ("não use `any`" ✅; "escreva código limpo" ❌).
- Checklist do revisor humano: [`../checklists/pr-review.md`](../checklists/pr-review.md).

## Anti-padrões
- Pipeline lento → ignorado; instável → desligado.
- `continue-on-error` em gate de segurança "temporariamente".
- Gate de 100% de segurança no dia 1 (o time desativa a ferramenta).
- `pull_request_target` + checkout do PR.
- Admin com push direto na `main`.

## Checklist rápido
- [ ] `verify` igual local/CI? `permissions` mínimas? lockfile?
- [ ] Gates do tier ativos e **obrigatórios** na proteção da branch?
- [ ] Exceções documentadas, locais e com data?
- [ ] Segredos só em secrets? Nenhum retry mascarando flaky?
