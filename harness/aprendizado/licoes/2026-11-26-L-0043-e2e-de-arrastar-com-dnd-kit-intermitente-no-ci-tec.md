---
id: L-0043
titulo: E2E de arrastar com dnd-kit intermitente no CI: teclas e mouse cedo demais depois de pegar ou cancelar
data: 2026-11-26
tipo: falha
gatilho: flaky
severidade: S3
escopo: app:ailow-pulse
categoria: testes
regras: TEST-09, L-0025
status: verificar
dono: agente
prazo_acao: 2026-11-26
verificar_em: 2026-12-15
nivel_acao: automatizar
recorrencia: 1
---

# L-0043 — E2E de arrastar com dnd-kit intermitente no CI

## 1. O que deveria acontecer?
O E2E da planta (arrastar por mouse e por teclado, `apps/web/e2e/planta.e2e.ts`) passar sempre no job `e2e` do CI, como passava no dev.

## 2. O que aconteceu?
Entre os PRs #23 e #33 o mesmo teste reprovou de forma intermitente 6 vezes, com 4 causas diferentes, e travou merges e a release 1.0.1 por ~2 h:
1. Recarga ao vivo (SSE) no meio do arrasto re-renderizava os cards e o dnd-kit perdia o card pego — **bug de produto**, corrigido (recarga adiada até soltar).
2. As setas usam os retângulos medidos das células; com a medição padrão eles ainda não existiam logo após pegar — **corrigido no produto** (`MeasuringStrategy.Always`).
3. O `KeyboardSensor` do dnd-kit liga o ouvinte de teclas num `setTimeout`; tecla no mesmo instante se perdia; e uma espera por texto casava com o anúncio ANTERIOR — corrigido no teste.
4. `mouse.down` logo depois de um Esc era ignorado enquanto o dnd-kit encerrava o arrasto anterior — teste espera o anúncio do alvo e repete o gesto (`toPass`).

## 3. Por que houve diferença? (fatores contribuintes)
- No dev o simulador não publicava durante o arrasto e a máquina era mais lenta/rápida de outro jeito; o CI expôs as corridas.
- O teste encadeia vários gestos sem esperar o app "assentar" entre eles; Playwright é muito mais rápido que uma pessoa.
- Esperas por texto que não é exclusivo do evento esperado (o anúncio anterior já continha o trecho).

## 4. O que manter / o que melhorar?
Manter: o job `e2e` igual ao CI pegou 2 bugs reais de produto. Melhorar: em teste de drag-and-drop, sincronizar sempre por um sinal **exclusivo** do app (anúncio `aria-live` do novo evento) antes do próximo gesto.

## 5. Ações
| # | Ação (verificável) | Correção ou corretiva | Tipo (prevenir/detectar/mitigar) | Nível (MC-07) | Dono | Prazo | Status |
|---|--------------------|-----------------------|----------------------------------|---------------|------|-------|--------|
| 1 | Produto: recarga adiada durante o arrasto; `MeasuringStrategy.Always` (PRs #23, #24) | correção | prevenir | eliminar | agente | 2026-11-26 | feito |
| 2 | Teste: espera por anúncio exclusivo antes de cada gesto; `toPass` no arrasto entre galpões (PRs #24, #33) | correção | prevenir | automatizar | agente | 2026-11-26 | feito |

## 6. Verificação de eficácia (MC-10)
- Como vamos saber que funcionou: o job `e2e` passa nos próximos 10 PRs sem reexecução.
- Verificado em: · Evidência:

## 7. Padronização (MC-12/13)
- Mudança no harness: nenhuma por ora.
- Lição ativa para agentes: não (o padrão "esperar sinal exclusivo do app" entra no prompt de E2E do Pulse).
