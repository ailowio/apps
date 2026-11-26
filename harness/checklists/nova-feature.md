# Checklist · Nova feature / bugfix / refatoração

> Ciclo completo em [`../PROTOCOLO.md`](../PROTOCOLO.md) §4. Copie este checklist para a descrição da issue/PR e vá marcando.

**Feature/issue:** ____ · **Tier do app:** S/A/B · **Tipo:** ☐ feature ☐ bugfix ☐ refatoração

## Fase 0 — Enquadrar
- [ ] Problema em 2 frases, usuário afetado, **critérios de aceite mensuráveis** (PROC-01)
- [ ] Metas numéricas relevantes (p95, limites, tolerâncias) (PROC-02)
- [ ] Cabe em ≤ 2 dias? Se não: fatiei por comportamento observável (PROC-04)
- [ ] Li o PROTOCOLO + práticas roteadas; **IDs aplicáveis** listados aqui: ____________

## Fase 1 — Especificar casos
- [ ] Lista de casos **antes do código**: caminho feliz, erro, **edge cases** (nulo, vazio, zero, negativo, limite ±1, unicode/emoji, 29/02, concorrência, estouro) (TEST-05)
- [ ] Contrato afetado? (API, evento, schema de banco) — impacto SemVer: ☐ patch ☐ minor ☐ **major** (GIT-13)
- [ ] Dados sensíveis/PII envolvidos? Permissões? (SEC-04/16)

## Fase 2 — Projetar
- [ ] Decisão **estrutural**? → ADR `proposto` na PR com alternativas (ARQ-08/09). Ou: "sem decisão estrutural" declarado
- [ ] Fronteira de módulo respeitada; dependência aponta para dentro (CODE-17, ARQ-05)
- [ ] Consistência/cache/fila? → defasagem, idempotência, DLQ definidos (PERF-06/07, ARQ-12)
- [ ] (B) Threat model atualizado se a superfície de ataque mudou (SEC-02)

- [ ] **Auditoria:** a feature cria/altera/remove **acesso/perfil, rotina agendada, interface/integração ou dado sensível**? Se sim → atualizar matriz de acessos / inventário de rotinas / inventário de interfaces e definir a **evidência** (AUD-03/40/60/90)
- [ ] Interface nova: definir **conciliação (contagem/total), idempotência e tratamento de rejeitados** antes de codar (AUD-62/63)

## Fase 3 — Preparar
- [ ] Branch curta `feature/…`/`fix/…` de `main` atualizada (GIT-06)
- [ ] Feature flag se há risco de release: **dono + data de remoção** (OPS-03)
- [ ] Ambiente local reproduzível (compose) (ENV-01)

## Fase 4 — Red
- [ ] Teste(s) escrito(s) **antes** e falhando **pelo motivo certo** (TEST-06)
- [ ] Bugfix: o teste **reproduz o bug** (TEST-01)
- [ ] Legado sem teste: **testes de caracterização primeiro** (TEST-16)

## Fase 5 — Green + Refactor
- [ ] Menor código que passa; depois limpar (nomes, funções pequenas, erros explícitos) (CODE-01..06)
- [ ] Refatoração **sem alterar comportamento** e com testes verdes antes/depois (CODE-08/09)
- [ ] Boy Scout apenas no trecho tocado (CODE-07)
- [ ] Nenhum teste alterado só para passar (TEST-08)
- [ ] Sem número mágico, sem `null` silencioso, sem efeito escondido (CODE-05/06/11)

## Fase 6 — Verificar local
- [ ] `verify` verde (lint + tipos + testes) (CI-01)
- [ ] Coverage não caiu; fiz **uma mutação manual** (`<`→`<=`) e a suíte reagiu (TEST-14/15)
- [ ] `git diff` revisado: **sem segredo/PII/debug** (SEC-01/16)
- [ ] `.env.example`/README/OpenAPI atualizados (DOC-01/03, ENV-04)

## Fase 7 — PR
- [ ] Pequena (≲200 linhas) ou justificada; **Conventional Commits** com o porquê (GIT-03/08)
- [ ] Template preenchido: motivo · como testar · risco · **o que pode quebrar em produção** · rollback (`../templates/pull-request.md`)
- [ ] Auto-revisão feita; consigo explicar cada linha (IA-02)

## Fase 8 — CI / revisão
- [ ] Checks obrigatórios do tier verdes (CI-*)
- [ ] Exceções (se houver) **locais, justificadas, com data** (CI-09)
- [ ] Revisão **humana** aprovada (IA comenta, não aprova) (CI-12)

## Fase 9–11 — Entregar, observar, aprender
- [ ] Deploy automatizado; release gradual com **gatilho de reversão numérico** (OPS-05)
- [ ] Rollback conhecido e, em B, ensaiado (OPS-06)
- [ ] Olhei logs/painel pós-deploy; **dá para saber se funciona em produção** (OBS-13)
- [ ] Docs vivas atualizadas; ADR → `aceito`; CHANGELOG; tag (DOC-*, GIT-13)
- [ ] Flag removida na data combinada (OPS-03)
- [ ] Algo falhou ou quase falhou durante a feature? → lição registrada com ação no maior nível possível (teste, alerta, hook, template, regra) e data de verificação (MC-01/07/10; [`aprendizado.md`](aprendizado.md))

---
### Versão curta — **Bugfix**
1. Reproduzir e escrever teste vermelho · 2. Corrigir mínimo · 3. Teste verde + `verify` · 4. Procurar o **mesmo defeito** em outros pontos (smell) · 5. PR `fix(escopo): … ` com causa raiz · 6. Se foi produção: postmortem curto e a regra/alerta que teria evitado.

### Versão curta — **Refatoração**
1. Testes de caracterização se faltarem · 2. Uma refatoração por commit · 3. `verify` a cada passo · 4. **Nenhuma** mudança de comportamento (se houver, PR separada).
