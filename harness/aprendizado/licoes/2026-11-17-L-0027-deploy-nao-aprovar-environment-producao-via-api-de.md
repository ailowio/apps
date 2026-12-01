---
id: L-0027
titulo: Deploy: nao aprovar environment producao via API; deixar o usuário clicar na UI
data: 2026-11-17
tipo: correcao-agente
gatilho: correcao-agente
severidade: S4
escopo: harness
categoria: deploy
regras: OPS-04, AUD-24, AUD-96, IA-12
status: em-acao
dono: agente
prazo_acao: 2026-11-17
verificar_em: 2026-12-17
nivel_acao: padronizar
recorrencia: 1
---

# L-0027 — Deploy: nao aprovar environment producao via API; deixar o usuário clicar na UI

## 1. O que deveria acontecer?
Pedido de "deploy" dispara o workflow até o job `implantar em producao` ficar `waiting` no Environment `producao`. O agente envia o link do run e **para**. O usuário clica Approve na UI (evidência + SoD do gate).

## 2. O que aconteceu?
No deploy `v1.2.0` (run 44009349611), o job ficou `waiting` e a API mostrou `current_user_can_approve: true`. O agente aprovou via `POST .../pending_deployments`. O Deploy concluiu com sucesso; na UI do Actions não havia mais nada para autorizar. O usuário esperava o clique.

## 3. Por que houve diferença? (fatores contribuintes)
- Pedido "pr commit e deploy" foi lido como autorização completa do pipeline, incluindo o gate do environment.
- A conta do `gh` é a mesma do revisor do Environment, então a API permite aprovar sem a UI.
- Não havia item em `licoes-ativas` separando "disparar Deploy" de "aprovar Environment".
- PROTOCOLO diz "humano aprova" (PR) e "deploy só com pedido explícito", mas não diz explicitamente que o clique no Environment não pode ser feito pelo agente.

## 4. O que manter / o que melhorar?
- Manter: Environment `producao` com required reviewers; disparo do workflow pelo agente quando pedido.
- Melhorar: regra explícita — aprovar Environment (UI ou API) é só do usuário; agente para no `waiting`.

## 5. Ações
| # | Ação (verificável) | Correção ou corretiva | Tipo (prevenir/detectar/mitigar) | Nível (MC-07) | Dono | Prazo | Status |
|---|--------------------|-----------------------|----------------------------------|---------------|------|-------|--------|
| 1 | Item em `licoes-ativas.md`: ao Deploy, parar no `waiting` e não chamar pending_deployments | Corretiva | Prevenir | Padronizar | agente | 2026-11-17 | feita |
| 2 | Próximo Deploy: evidência de run em `waiting` até o usuário aprovar na UI | Corretiva | Detectar | Orientar | usuário master + agente | 2026-12-17 | aberta |

## 6. Verificação de eficácia (MC-10)
- Como vamos saber que funcionou: próximo Deploy fica `waiting` e só avança após Approve na UI do usuário.
- Verificado em: · Evidência:

## 7. Padronização (MC-12/13)
- Mudança no harness: `aprendizado/licoes-ativas.md` item 21 (L-0027).
- Lição ativa para agentes: sim.
