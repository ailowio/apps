---
id: L-0034
titulo: Canarios de CSS rodados juntos se anularam (um encolheu o que o outro esticava)
data: 2026-11-20
tipo: quase-erro
gatilho: quase-erro
severidade: S4
escopo: app:ailow-index
categoria: testes
regras: TEST-07, MC-07
status: verificar
dono: agente
prazo_acao: 2026-11-20
verificar_em: 2026-12-10
nivel_acao: orientar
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

# L-0034 — Canarios de CSS rodados juntos se anularam (um encolheu o que o outro esticava)

## 1. O que deveria acontecer?
Cada gate novo da V02 do ailow-index (mesmo peso das portas, portas acima do rodapé em 360x640, movimento reduzido, noindex dos placeholders) devia ficar vermelho com o seu canário (L-0006).

## 2. O que aconteceu?
Para poupar um build, quatro canários foram aplicados de uma vez. O de "fonte menor numa porta" deixou o título numa linha só e, como as portas têm a mesma altura (grid `1fr`), as duas encolheram cerca de 40 px; isso compensou os 32 px do canário de "margem acima da história". O gate de "acima do rodapé" passou verde com um canário ativo. Refeito sozinho, reprovou (607,9 > 584 px). Nada foi entregue errado.

## 3. Por que houve diferença? (fatores contribuintes)
- Canários de layout mexem na mesma grandeza (altura) e interagem; não são independentes como os de lógica.
- A pressa em economizar builds (cada E2E reconstrói o site).
- A regra L-0006 manda provocar a falha, mas não diz "um por vez" quando as mutações tocam o mesmo layout.

## 4. O que manter / o que melhorar?
Manter: conferir que **cada** gate ficou vermelho, não só "algo ficou vermelho". Melhorar: canário de layout/CSS roda sozinho; vários juntos só se mexem em coisas sem relação (ex.: CSS + orçamento de peso + atributo de página).

## 5. Ações
| # | Ação (verificável) | Correção ou corretiva | Tipo (prevenir/detectar/mitigar) | Nível (MC-07) | Dono | Prazo | Status |
|---|--------------------|-----------------------|----------------------------------|---------------|------|-------|--------|
| 1 | Refazer o canário de layout isolado e registrar o número (feito: 607,9 > 584 px) | Correção | detectar | orientar | agente | 2026-11-20 | feito |
| 2 | Na próxima revisão das lições ativas, avaliar acrescentar à L-0006: "canário de layout, um por vez; confira que cada gate reprovou" | Corretiva | prevenir | orientar | agente | 2026-12-10 | aberta |

## 6. Verificação de eficácia (MC-10)
- Como vamos saber que funcionou: nas próximas sessões de UI do plano v2 (V03 em diante) cada canário de layout aparece isolado no diário, com o número que reprovou.
- Verificado em: · Evidência:

## 7. Padronização (MC-12/13)
- Mudança no harness (arquivo + entrada no CHANGELOG): nenhuma agora (candidata à ação 2).
- Lição ativa para agentes (se comportamental): candidata a complemento do item 6 das lições ativas (L-0006).
