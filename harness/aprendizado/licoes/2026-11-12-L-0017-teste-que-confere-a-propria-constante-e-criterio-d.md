---
id: L-0017
titulo: Teste que confere a própria constante e critério de aceite reescrito (RNF-04)
data: 2026-11-12
tipo: falha
gatilho: violacao-regra
severidade: S3
escopo: app:ailow-cloud
categoria: testes
regras: TEST-08, IA-05
status: em-acao
dono: usuário master
prazo_acao: 2026-11-16
verificar_em: 2026-11-16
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

# L-0017 — Teste que confere a própria constante e critério de aceite reescrito (RNF-04)

## 1. O que deveria acontecer?
O RNF-04 do PRD ("de Vendas até finalizar 1 peça, cliente cadastrado, Pix: ≤ 8 toques; E2E conta os toques") deveria ser provado por um teste que mede o fluxo real da interface.

## 2. O que aconteceu?
Na S10 o "teste" do RNF-04 era uma lista de 5 rótulos escrita à mão (`toques.ts`) e um teste que conferia o tamanho dessa lista: passava por construção. O diário registrou a contagem como "clique em controle, não tecla" sem decisão do humano, e a medição real só existia como roteiro manual. Em revisão posterior, um E2E em navegador real (360×640) mediu 5 toques, então o número estava certo, mas nada impedia que a interface mudasse e o teste continuasse verde. A mesma revisão afirmou, sem checar o código, três defeitos que eram em parte falsos (mapeamentos de erro exaustivos, um re-export em uso, um teste que existia); foram corrigidos antes de agir.

## 3. Por que houve diferença? (fatores contribuintes)
- O projeto não tinha navegador automatizado; "E2E" ficou para a S13, e o critério foi atendido com um substituto.
- O substituto (constante + asserção) parece um teste e passa o `verify`, então ninguém desconfiou.
- Não havia regra dizendo que reescrever a definição de um critério mensurável precisa de decisão humana.
- A revisão foi feita por leitura, sem rodar nem consultar o código vizinho antes de afirmar.

## 4. O que manter / o que melhorar?
Manter: mutação e medição real em 360×640 que as sessões já faziam. Melhorar: evidência de critério mensurável tem de vir de código que exercita o comportamento; revisão por leitura só afirma o que leu.

## 5. Ações
| # | Ação (verificável) | Correção ou corretiva | Tipo (prevenir/detectar/mitigar) | Nível (MC-07) | Dono | Prazo | Status |
|---|--------------------|-----------------------|----------------------------------|---------------|------|-------|--------|
| 1 | E2E `apps/web/e2e/venda-toques.e2e.ts` mede os toques no navegador real; canário (limite 4) reprova | Corretiva | Detectar | Automatizar | usuário master | 2026-11-12 | feito |
| 2 | Remover `toques.ts` e seu teste (tautologia) | Correção | Prevenir | Eliminar | usuário master | 2026-11-12 | feito |
| 3 | Rodar o E2E no CI (job com Postgres, API e Vite) | Corretiva | Detectar | Automatizar | usuário master | 2026-11-16 | aberta (S13) |
| 4 | Item 13 em `licoes-ativas.md` | Corretiva | Prevenir | Orientar | usuário master | 2026-11-12 | feito |

## 6. Verificação de eficácia (MC-10)
- Como vamos saber que funcionou: o E2E roda no CI da S13 e reprova quando o fluxo passa de 8 toques; nenhum critério mensurável fica sem teste que exercite a interface ou a API.
- Verificado em: · Evidência: 2026-11-12, canário (limite 4) falhou com "Expected <= 4, Received 5"; limite 8 passou.

## 7. Padronização (MC-12/13)
- Mudança no harness (arquivo + entrada no CHANGELOG): `aprendizado/licoes-ativas.md` (item 13).
- Lição ativa para agentes (se comportamental): item 13.
