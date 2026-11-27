---
id: L-0029
titulo: Não excluir dirty UI do deploy sem confirmar com o humano
data: 2026-11-17
tipo: falha
gatilho: correcao-agente
severidade: S2
escopo: app:ailow-cloud
categoria: processo
regras: MC-07, OPS-04
status: em-acao
dono: usuário master
prazo_acao: 2026-11-18
verificar_em: 2026-11-25
nivel_acao: padronizar
recorrencia: 1
---

# L-0029 — Não excluir dirty UI do deploy sem confirmar com o humano

## 1. O que deveria acontecer?

Ao pedir “finalize / seed / deploy”, tudo que o usuário considera parte da entrega visual (logo, transição, badge) sobe no mesmo fluxo de PR→tag→produção, ou fica listado e confirmado antes de excluir do commit.

## 2. O que aconteceu?

PR #42 (eixos-grade) + tag `v1.4.0` foram implantados. O agente deixou de fora do stage mudanças locais de logo SVG (5 paths), transição LogoA e (depois) badge Dono, classificando-as como “dirty unrelated”. Em produção a versão mudou, mas a home/logo/badge pareciam iguais — o usuário limpou cache e não viu diferença.

## 3. Por que houve diferença? (fatores contribuintes)

1. Heurística “só comitar o escopo do PR de eixos” sem inventário explícito do working tree para o humano.
2. Eixos não alteram a primeira tela; expectativa visual do usuário era a marca/badge.
3. Não havia checklist de “o que fica fora deste PR” com confirmação.
4. Deploy/tag seguiram o commit incompleto para a expectativa do usuário.

## 4. O que manter / o que melhorar?

- Manter: PRs focados (eixos ≠ marca) quando o humano pede escopo estreito.
- Melhorar: antes de tag/deploy, `git status` + lista do que **não** sobe; se o usuário pediu “finalize tudo”, incluir o dirty de produto ou perguntar uma vez.

## 5. Ações
| # | Ação (verificável) | Correção ou corretiva | Tipo | Nível | Dono | Prazo | Status |
|---|--------------------|-----------------------|------|-------|------|-------|--------|
| 1 | PR #43 com logo+transição+badge → merge + `v1.4.1` + deploy | Correção | mitigar | padronizar | agente | 2026-11-18 | em-acao |
| 2 | Regra ativa: pré-tag listar uncommitted e não omitir UI sem OK | Corretiva | prevenir | padronizar | usuário master | 2026-11-25 | aberta |

## 6. Verificação de eficácia (MC-10)
- Como vamos saber que funcionou: produção com logo oficial (5 paths), badge “Dono” completo, versão ≥ 1.4.1
- Verificado em: · Evidência:

## 7. Padronização (MC-12/13)
- Mudança no harness: esta lição + entrada em licoes-ativas após encerrar
- Lição ativa: antes de tag/deploy, inventariar dirty; UI de marca não é “unrelated” sem confirmação
