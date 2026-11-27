---
id: L-0038
titulo: Pagina que cita entradas do feed derruba o build de fixture (test/build) - V09 e V12
data: 2026-11-20
tipo: falha
gatilho: outro
severidade: S4
escopo: app:ailow-index
categoria: testes
regras: TEST-01, CI-01
status: em-acao
dono: usuário master (execução: agente)
prazo_acao: 2026-11-27
verificar_em: 2026-12-10
nivel_acao: padronizar
recorrencia: 2
---
<!--
Campos (MC-01..MC-11):
  tipo:        falha | quase-erro | acerto | achado-auditoria | correcao-agente
  gatilho:     incidente | bug-producao | ci-main-vermelho | flaky | rollback | correcao-agente |
               violacao-regra | achado-auditoria | quase-erro | doc-errada | outro
  severidade:  S1 (dados/dinheiro/vazamento/parado) · S2 (usuários afetados) · S3 (interno/retrabalho) · S4 (quase-erro/atrito)
  escopo:      harness | app:<nome>
  categoria:   testes · hooks · docker · ci · seguranca · docs · deploy · dados · ia · auditoria · processo · outro
  regras:      IDs relacionados, separados por vírgula (ex.: TEST-09, SEC-01)
  status:      aberta | em-acao | verificar | encerrada | sem-acao
  datas:       AAAA-MM-DD
  nivel_acao:  eliminar | automatizar | padronizar | documentar | orientar   (MC-07: o mais alto possível)
Sem culpa (MC-03). Sem segredos/PII (MC-20).
-->

# L-0038 — Pagina que cita entradas do feed derruba o build de fixture (test/build) - V09 e V12

## 1. O que deveria acontecer?
Uma página nova que lê entradas do Diário de obra (carregarFeed) e valida as que cita deveria passar no `npm run verify` de primeira, inclusive no `test/build/feed-build.test.ts`.

## 2. O que aconteceu?
No ailow-index, a V09 (visita #047/#069/#078) e a V12 (`/vem-ai`, cards ligados a #033, #054, #076, #078, #080, #081) fizeram o build falhar no teste de build com feed de fixture: esse teste troca a collection por `test/fixtures/feeds/<cenario>` (via `AILOW_PRS_DIR`), onde as entradas citadas não existem, e a página lançava erro. Custo: uma rodada de verify vermelha em cada sessão; nada chegou ao PR.

## 3. Por que houve diferença? (fatores contribuintes)
- O teste de build com fixture constrói o site inteiro, não só o feed; isso não está escrito perto de quem cria página nova.
- A validação "o build cai se faltar a entrada" é desejável com o feed real, e quem escreve a página pensa só no feed real.
- A solução da V09 (filtrar) ficou só no diário da V09, não num padrão reutilizável.

## 4. O que manter / o que melhorar?
Manter: o gate que derruba o build com o feed real. Melhorar: o padrão para páginas que citam entradas: lançar só quando `AILOW_PRS_DIR` não está definido (V12) ou filtrar o que não existe (V09), com o teste de conteúdo cobrindo o feed real.

## 5. Ações
| # | Ação (verificável) | Correção ou corretiva | Tipo (prevenir/detectar/mitigar) | Nível (MC-07) | Dono | Prazo | Status |
|---|--------------------|-----------------------|----------------------------------|---------------|------|-------|--------|
| 1 | `/vem-ai` só lança erro de quadro com o feed real; Vitest cobre o feed real (PR da V12) | correção | mitigar | padronizar | agente | 2026-11-20 | feito |
| 2 | Comentário no `CLAUDE.md` do ailow-index (Fluxo de entrega): "página que cita entradas do feed tem de passar no build de fixture (`AILOW_PRS_DIR`)" na próxima sessão que tocar o CLAUDE.md | corretiva | prevenir | documentar | usuário master (execução: agente) | 2026-11-27 | aberta |

## 6. Verificação de eficácia (MC-10)
- Como vamos saber que funcionou: a próxima página que citar entradas (V14, V16) passa no `feed-build.test.ts` na primeira rodada.
- Verificado em: · Evidência:

## 7. Padronização (MC-12/13)
- Mudança no harness (arquivo + entrada no CHANGELOG): nenhuma (específica do app).
- Lição ativa para agentes (se comportamental): não (cabe no CLAUDE.md do app).
