---
id: {{ID}}
titulo: {{TITULO}}
data: {{DATA}}
tipo: falha
gatilho:
severidade: S3
escopo: harness
categoria:
regras:
status: aberta
dono:
prazo_acao:
verificar_em:
nivel_acao:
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

# {{ID}} — {{TITULO}}

## 1. O que deveria acontecer?

## 2. O que aconteceu?
Fatos, linha do tempo curta, impacto. Sem nomes de culpados.

## 3. Por que houve diferença? (fatores contribuintes)
Pergunte "como" a situação levou a isso (ferramenta, informação disponível, ambiente, pressão, lacuna no harness). Liste vários fatores; "erro humano/da IA" não é causa final.

## 4. O que manter / o que melhorar?

## 5. Ações
| # | Ação (verificável) | Correção ou corretiva | Tipo (prevenir/detectar/mitigar) | Nível (MC-07) | Dono | Prazo | Status |
|---|--------------------|-----------------------|----------------------------------|---------------|------|-------|--------|
| 1 | | | | | | | |

## 6. Verificação de eficácia (MC-10)
- Como vamos saber que funcionou:
- Verificado em: · Evidência:

## 7. Padronização (MC-12/13)
- Mudança no harness (arquivo + entrada no CHANGELOG):
- Lição ativa para agentes (se comportamental):
