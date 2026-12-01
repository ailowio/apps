---
id: L-0046
titulo: Harness publico validado so na maquina do autor: caminho fixo quebrou testes e CLAUDE.md de app no clone
data: 2026-11-27
tipo: quase-erro
gatilho: quase-erro
severidade: S3
escopo: harness
categoria: testes
regras: TEST-09, DOC-07, ENV-01
status: verificar
dono: usuário master (execução: agente)
prazo_acao: 2026-11-27
verificar_em: 2026-12-11
nivel_acao: automatizar
recorrencia: 2
---

# L-0046 — Harness publico validado so na maquina do autor: caminho fixo quebrou testes e CLAUDE.md de app no clone

## 1. O que deveria acontecer?
Quem clona o repositório público em qualquer pasta deve ter hooks, testes e roteiros funcionando, sem dado do computador de quem criou ou usa o app.

## 2. O que aconteceu?
No teste de ponta a ponta num clone limpo (2026-11-26/27): `test-hooks.mjs` reprovou 18 casos porque as entradas usavam `D:\apps` fixo; o `CLAUDE.md` do app criado pelo `/comecar` gravou o caminho completo do computador (inclui o nome de usuário). Nada disso aparecia rodando na máquina do autor. Pego antes da entrega.

## 3. Por que houve diferença? (fatores contribuintes)
- O harness nasceu para uma única máquina; caminho fixo era premissa válida até o repo virar público.
- Os testes só rodavam em `D:\apps`.
- O roteiro mandava "trocar pelo caminho real", que num app publicável é o caminho errado.

## 4. O que manter / o que melhorar?
Manter: teste de ponta a ponta em clone limpo antes de entregar. Melhorar: fixtures derivam a raiz da localização do script; roteiro manda caminho relativo.

## 5. Ações
| # | Ação (verificável) | Correção ou corretiva | Tipo (prevenir/detectar/mitigar) | Nível (MC-07) | Dono | Prazo | Status |
|---|--------------------|-----------------------|----------------------------------|---------------|------|-------|--------|
| 1 | `test-hooks.mjs` usa a raiz real; casos de clone em pasta temporária | corretiva | detectar | automatizar | usuário master (execução: agente) | 2026-11-27 | feito |
| 2 | `onboarding/comecar.md` manda `../harness` no `CLAUDE.md` do app, nunca caminho completo | corretiva | prevenir | documentar | usuário master (execução: agente) | 2026-11-27 | feito |

## 6. Verificação de eficácia (MC-10)
- Como vamos saber que funcionou: próximo clone limpo passa nos testes; próximo app criado pelo `/comecar` tem só caminho relativo.
- Verificado em: · Evidência:

## 7. Padronização (MC-12/13)
- Mudança no harness: `scripts/test-hooks.mjs`, `onboarding/comecar.md`, entrada no CHANGELOG 1.3.0.
- Lição ativa para agentes: não é necessária (coberta por teste e roteiro).

## Recorrência 2 (2026-12-01, E2E a partir do clone do GitHub)
O roteiro conferia o Python só com `python --version`. Num Windows em que o Python responde pelo comando `py` (e `python` é o atalho da Microsoft Store), o `/comecar` disse que o Python não estava instalado, e um iniciante seria mandado instalar de novo. A ficha `ambiente/python.md` já citava o `py`, mas o roteiro não mandava tentar. Correção (documentar): o passo 1 de `preparar-ambiente.md` tenta `py` (Windows) ou `python3` (macOS/Linux) antes de concluir; reexecução do `/preparar-ambiente` mostrou a versão instalada. Só o caminho do Windows foi exercitado.
