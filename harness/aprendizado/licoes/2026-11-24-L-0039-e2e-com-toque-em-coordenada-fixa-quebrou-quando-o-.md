---
id: L-0039
titulo: E2E com toque em coordenada fixa quebrou quando o layout subiu (CI com mais dados)
data: 2026-11-24
tipo: falha
gatilho: flaky
severidade: S3
escopo: app:ailow-cloud
categoria: testes
regras: TEST-08, L-0025
status: em-acao
dono: usuário master (execução: agente)
prazo_acao: 2026-11-24
verificar_em: 2026-12-10
nivel_acao: automatizar
recorrencia: 1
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

# L-0039 — E2E com toque em coordenada fixa quebrou quando o layout subiu (CI com mais dados)

## 1. O que deveria acontecer?
Uma mudança só de layout (topo de módulo compacto, M04 do plano aprimoramentos-voz) não deveria mudar o que um E2E de navegação toca.

## 2. O que aconteceu?
`voltar-modulos.e2e.ts` (caso b, "depois de tocar") armava a trava do Voltar com `page.mouse.click(180, 330)`. Com o cabeçalho mais baixo, o conteúdo subiu ~48 px e, no CI (mais pedidos no banco por causa dos testes anteriores), o ponto caiu num item da lista de pedidos e abriu o detalhe: `Expected "/compras/pedidos", Received "/compras/pedidos/<uuid>"`. Passou em 2 rodadas locais do `scripts/e2e.sh` (menos dados). Custo: 1 rodada de CI (~5 min). Corrigido tocando no `h1` (não interativo; a trava arma em qualquer `pointerdown`). No mesmo fechamento, 2 outros E2E falharam de forma intermitente localmente (`uxm-pessoas` 3 colunas; `busca-paginacao` "Anterior").

## 3. Por que houve diferença? (fatores contribuintes)
- O teste dependia de geometria (coordenada absoluta) para um gesto cuja intenção era "um toque neutro qualquer".
- O resultado do toque dependia da quantidade de dados no banco, que muda entre o ambiente local e o CI (família L-0025).
- A revisão da M04 procurou asserções sobre o topo, não toques por coordenada em outros testes.

## 4. O que manter / o que melhorar?
- Manter: o job `e2e` obrigatório no CI, que pegou a falha antes do merge.
- Melhorar: gestos neutros em E2E tocam um elemento semântico não interativo (título), nunca uma coordenada.

## 5. Ações
| # | Ação (verificável) | Correção ou corretiva | Tipo (prevenir/detectar/mitigar) | Nível (MC-07) | Dono | Prazo | Status |
|---|--------------------|-----------------------|----------------------------------|---------------|------|-------|--------|
| 1 | Trocar o toque por `h1.click()` em `voltar-modulos.e2e.ts` (commit 0081aed, PR #45) | correção | mitigar | — | agente | 2026-11-24 | feito |
| 2 | Teste de fonte no ailow-cloud que reprova `page.mouse.click(` com números literais em `apps/web/e2e/` (exceto arquivo com comentário justificando) | corretiva | prevenir | automatizar | agente | 2026-12-10 | pendente |
| 3 | Investigar os 2 E2E intermitentes do fechamento da Onda 1 (`uxm-pessoas` 3 colunas no escuro; `busca-paginacao` Produtos "Anterior") | corretiva | detectar | — | agente | 2026-12-10 | pendente |

## 6. Verificação de eficácia (MC-10)
- Como vamos saber que funcionou: job `e2e` verde nas PRs das Ondas 2–5 sem falha de toque por coordenada.
- Verificado em: · Evidência:

## 7. Padronização (MC-12/13)
- Mudança no harness (arquivo + entrada no CHANGELOG): ação 2 quando implementada.
- Lição ativa para agentes (se comportamental): não por ora (a ação 2 automatiza).
