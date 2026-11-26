# Checklist · Release / deploy / infra

Use para: deploy em produção, mudança de pipeline, banco/migração, segredos/permissões, infraestrutura.

**Release:** ____ · **Versão (SemVer):** ____ · **Tier:** A/B · **Janela:** ____

## 1. Pré-deploy
- [ ] `main` verde; todos os checks obrigatórios aprovados (CI-*)
- [ ] Mudanças desde a última tag revisadas; versão decidida pelo **contrato** (breaking ⇒ MAJOR) (GIT-13)
- [ ] CHANGELOG atualizado; tag criada após o merge (GIT-13/14, DOC-10)
- [ ] Segredos: nenhum novo no repo; secrets do ambiente configurados; rotação necessária feita (SEC-01/06)
- [ ] Scan de dependências/imagem sem crítico/alto não tratado; exceções com data (SEC-10/12)
- [ ] `.env.example`/README refletem novas variáveis (ENV-04)
- [ ] Variável obrigatória nova ⇒ app falha cedo se faltar; **ambiente alvo já tem** (ENV-05)

## 2. Banco de dados
- [ ] Migração **compatível com versão N e N+1** (expand → migrate → contract) (OPS-11)
- [ ] Testada com cópia/volume representativo; `EXPLAIN` em queries novas (PERF-04)
- [ ] Backup/restauração verificados antes de migração destrutiva
- [ ] Permissões do usuário da app: mínimas (ENV-18)
- [ ] Procedure/function/DDL pesada testada localmente, gatilho de reversão combinado (OPS-12)

## 3. Estratégia de liberação
- [ ] Estratégia escolhida: ☐ big-bang simples (indisponibilidade tolerável) ☐ rolling ☐ blue-green ☐ canário ☐ flag (OPS-05/10)
- [ ] **Gatilho de reversão numérico** (ex.: erro > 1% ou p95 > X por Y min) (OPS-05)
- [ ] Flag criada: dono, critério de liberação, **data de remoção** (OPS-03)
- [ ] Ordem de liberação (piloto → demais) definida
- [ ] Smoke test pós-deploy definido (health + 1 fluxo crítico)

## 4. Rollback
- [ ] Passo a passo escrito; **ensaiado em staging e cronometrado** (OPS-06)
- [ ] Banco: o rollback do app funciona com o schema novo?
- [ ] Quem executa e quem decide (nome, contato)

## 5. Observabilidade
- [ ] Métricas RED/SLO do que mudou visíveis; alerta ligado (OBS-06/10/11)
- [ ] Logs com `request_id`; erros chegam ao rastreador (OBS-02/12)
- [ ] Runbook do sintoma provável existe e foi relido (OPS-08)

## 6. Executar e acompanhar
- [ ] Deploy automatizado (sem passo manual escondido), serializado (OPS-04)
- [ ] Smoke test OK
- [ ] Observei painel/logs pelo tempo combinado antes de ampliar % ou encerrar
- [ ] Comunicação aos afetados (se aplicável)

## 6b. Auditoria (rastro da mudança)
- [ ] Mudança rastreável: issue → PR → **aprovação ≠ autor** → CI → deploy → tag (AUD-20/22)
- [ ] Alteração manual em produção (console/SQL/painel/n8n)? ⇒ registrada com `templates/auditoria/registro-mudanca.md` (AUD-24)
- [ ] Mudança emergencial? ⇒ revisão posterior agendada com data (AUD-25)
- [ ] Inventários (rotinas/interfaces/acessos) atualizados se a release os tocou (AUD-03/40/60)
- [ ] Lista de mudanças do período ainda concilia com o que está em produção (AUD-28)

## 7. Pós-release
- [ ] Docs vivas atualizadas (OpenAPI, ADR `aceito`, runbook) (DOC-*)
- [ ] Flag marcada para remoção com data; código antigo removido após período de observação (OPS-03)
- [ ] Métricas DORA registradas (deploy, lead time, falha?, MTTR?) (OPS-01)
- [ ] Se houve incidente: postmortem sem culpa com ações (dono + prazo) (OPS-07)

## Infra como código (se aplicável)
- [ ] Nenhum recurso criado no console; tudo em PR revisado (ENV-15)
- [ ] State em backend remoto criptografado, fora do repo (ENV-16)
- [ ] Credenciais de CI por **OIDC de curta duração**, sem chave estática (SEC-08)
- [ ] Banco/serviços sem exposição pública desnecessária (SEC-21)
