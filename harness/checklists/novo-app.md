# Checklist · Criar um app novo

> Use junto com [`../PROTOCOLO.md`](../PROTOCOLO.md). Cada item cita a regra de origem. Marque o tier no topo e ignore o que o tier não exige — mas **registre** o que foi pulado.

**App:** `D:\apps\<nome>\` · **Tier:** ☐ S ☐ A ☐ B · **Data:** ____ · **Responsável:** ____

## 0. Enquadramento
- [ ] Problema em 2 frases + quem usa + o que acontece se falhar → define o **tier** (PROC-03)
- [ ] Atributos de qualidade com número/unidade (disponibilidade, p95, tolerância de defasagem) (PROC-02, ARQ-07)
- [ ] Pasta criada como **irmã** do `harness/`, nunca dentro dele
- [ ] Decisão de stack registrada (ADR 001 se tier A+) com **alternativas descartadas** (ARQ-08/09)
- [ ] Versões atuais/suportadas de runtime e imagens verificadas (ENV-19)
- [ ] Maturidade arquitetural escolhida (monólito modular por padrão) (ARQ-01/05/06)

## 1. Repositório (todos os tiers)
- [ ] `git init`, identidade, branch `main` (GIT-01)
- [ ] `.gitignore` **antes do 1º commit** (deps, `.env`, build, logs, mídia, `.DS_Store`) (GIT-04)
- [ ] `.env.example` (só nomes) — `.env` real gitignored (ENV-04, SEC-01)
- [ ] `README.md` do template com: o que faz · como rodar · como testar · variáveis · tier · prazo (se S) (DOC-02)
- [ ] `CLAUDE.md`/`AGENTS.md` do app (do template) apontando para o harness (IA-06)
- [ ] Remoto criado; **sem segredo** no primeiro commit (rodar secret scan) (SEC-05)

## 2. Qualidade mínima (tier A+)
- [ ] Comando único **`verify`** = lint + tipos + testes (+ build) (CI-01)
- [ ] Framework de testes configurado; **1º teste verde** de uma regra de negócio (TEST-01)
- [ ] Lint e formatação com `--max-warnings 0`; tipos estritos
- [ ] Estrutura em módulos com fronteiras claras; regra de negócio sem I/O (CODE-16/18, ARQ-05)
- [ ] CI (template) rodando `verify` em PR e push na `main` com `permissions` mínimas e lockfile (CI-01/02/05/07)
- [ ] Conventional Commits adotado; PR template no repo (GIT-03/08)
- [ ] Logs **JSON no stdout** + `request_id` + `/health` (OBS-01/02)
- [ ] Config por ambiente com **falha cedo** em variável obrigatória (ENV-05)

## 3. Containers e ambientes (tier A+ quando houver serviço/DB)
- [ ] `Dockerfile` (tag fixa, não-root, ordem de camadas) e `.dockerignore` (ENV-02/06/07/08)
- [ ] `docker-compose.yml` com `healthcheck` e `depends_on: service_healthy`; DB de dev ≠ DB de teste (ENV-11/13)
- [ ] README validado em ambiente limpo (≤15 min) (ENV-01, DOC-02)

## 4. Segurança (A: piso; B: completo)
- [ ] Secret scan no **pre-commit e CI** (SEC-05)
- [ ] SCA/Dependabot habilitado; `audit` no CI (SEC-10)
- [ ] SQL parametrizado; autorização por recurso (SEC-03/04)
- [ ] (B) SAST, scan de imagem, **threat model de 1 página** (SEC-02/12/14)
- [ ] (B) Branch protection com **checks obrigatórios** e sem bypass (CI-08/10)
- [ ] (B) Teste de autorização com 2 usuários (TEST-17)

## 5. Operação (tier B)
- [ ] Estratégia de deploy automatizada e **rollback ensaiado** (OPS-04/06)
- [ ] SLI/SLO/error budget do endpoint crítico + alerta acionável (OBS-10/11)
- [ ] Runbook do sintoma mais provável (OPS-08)
- [ ] Contrato **OpenAPI** + lint + Schemathesis no CI (DOC-03/05)
- [ ] k6 smoke/load com thresholds em ambiente representativo (PERF-11)
- [ ] IaC / state remoto / nenhum recurso "clicado" (ENV-15/16)
- [ ] CHANGELOG e política de versão (SemVer + tag) (GIT-13, DOC-10)

## 5b. Governança e auditoria (A: piso; B: completo) — ver `checklists/auditoria.md`
- [ ] **Dono do sistema e dono dos dados** nomeados; dados classificados (pessoais? financeiros?) (AUD-01)
- [ ] **Matriz de acessos** inicial (perfis, quem, aprovado por quem); contas nominais; MFA em admin/produção (AUD-02/03)
- [ ] **Inventário de rotinas** (jobs, n8n, backups) e **de interfaces** (integrações/terceiros) com dono (AUD-40/60)
- [ ] Toda mudança em produção passa por **issue → PR → aprovação → CI → tag**; branch protegida (AUD-20/22)
- [ ] Backup configurado e **restauração testada com evidência** (AUD-43)
- [ ] (B) Matriz risco–controle–evidência; política curta de acesso/mudança/backup/incidente/IA (AUD-91/95)
- [ ] (B) Autoavaliação trimestral agendada (AUD-92)

## 6. Fechamento
- [ ] `README` declara **quais práticas do harness foram adotadas e quais foram puladas (com motivo)**
- [ ] ADR 001 (stack) e, se houver decisão estrutural, ADR 002+
- [ ] Primeira PR passou por **todos** os gates do tier
