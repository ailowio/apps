---
id: L-0016
titulo: Teste que avança o relógio compartilhado em minutos derruba as sessões e vira 401 enganoso
data: 2026-11-11
tipo: quase-erro
gatilho: quase-erro
severidade: S4
escopo: app:ailow-cloud
categoria: testes
regras: TEST-09, TEST-12
status: verificar
dono: agente
prazo_acao: 2026-11-14
verificar_em: 2026-12-10
nivel_acao: padronizar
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

# L-0016 — Teste que avança o relógio compartilhado em minutos derruba as sessões e vira 401 enganoso

## 1. O que deveria acontecer?
Um teste de API que precisa de datas diferentes faz isso sem afetar os outros testes do mesmo arquivo; quando falha, a mensagem aponta para a regra testada.

## 2. O que aconteceu?
Na S09 (Clientes), o teste "registrar de novo mantém a data do primeiro aviso" avançou o `Relogio` do arquivo em 10 minutos para que a segunda chamada tivesse outra data. O relógio é compartilhado por todos os clientes HTTP do arquivo e a sessão expira por inatividade; dali em diante os testes seguintes receberam `401 nao_autenticado` ao criar o cliente (11 falhas em cadeia), e a asserção do próprio teste mostrou `expected undefined to be ...`, longe da causa. Achado na mesma rodada, antes de qualquer commit. Impacto: nenhum na `main`; retrabalho de minutos.

## 3. Por que houve diferença? (fatores contribuintes)
- `Relogio.avancarMinutos` é a ferramenta natural para testar expiração, mas nada no helper avisa que o relógio é global ao arquivo e que a sessão por inatividade conta nele.
- O limite de inatividade da empresa de teste (poucos minutos) não está visível onde se escolhe quanto avançar.
- A falha aparece só nos testes seguintes e como 401 genérico, não como "sessão expirou pelo relógio".

## 4. O que manter / o que melhorar?
Manter: o relógio injetável e o fato de a rodada vermelha ter exposto o problema antes do commit. Melhorar: deixar o aviso no ponto de uso (o helper) e preferir segundos quando só se quer datas diferentes.

## 5. Ações
| # | Ação (verificável) | Correção ou corretiva | Tipo (prevenir/detectar/mitigar) | Nível (MC-07) | Dono | Prazo | Status |
|---|--------------------|-----------------------|----------------------------------|---------------|------|-------|--------|
| 1 | Teste da S09 passa a avançar só 5 segundos (`apps/api/test/clientes.test.ts`) | correção | mitigar | padronizar | agente | 2026-11-11 | feito |
| 2 | Comentário de aviso em `Relogio.avancarMinutos` (`apps/api/test/helpers.ts`): relógio global do arquivo, sessões expiram por inatividade; para só diferenciar datas use `avancarSegundos` | corretiva | prevenir | padronizar | agente | 2026-11-14 | feito |

## 6. Verificação de eficácia (MC-10)
- Como vamos saber que funcionou: nenhum teste novo das sessões S10–S12 falha com 401 em cadeia por causa do relógio; revisar `avancarMinutos` nos testes novos no PR.
- Verificado em: · Evidência:

## 7. Padronização (MC-12/13)
- Mudança no harness (arquivo + entrada no CHANGELOG): nenhuma (a ação ficou no helper do app).
- Lição ativa para agentes (se comportamental): não (comentário no ponto de uso é suficiente; promover se repetir).
