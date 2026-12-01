---
id: L-0036
titulo: Aprovação de deploy delegada ao agente é barrada pelo classificador de permissões
data: 2026-11-20
tipo: quase-erro
gatilho: violacao-regra
severidade: S4
escopo: app:ailow-index
categoria: deploy
regras: AUD-96, L-0027, OPS
status: em-acao
dono: agente
prazo_acao: 2026-11-21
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

# L-0036 — Aprovação de deploy delegada ao agente é barrada pelo classificador de permissões

## 1. O que deveria acontecer?
O plano v2 do ailow-index previa deploys em lote nos marcos (V04, V09, V16), com o agente aprovando o job `implantar em producao` sob a EX-04 (delegação do usuário, 2026-11-20).

## 2. O que aconteceu?
Em 2026-11-20, depois da V04, o orquestrador tentou disparar um subagente para criar a tag, publicar a imagem, disparar o Deploy e aprovar o Environment `producao` pela API. O classificador de permissões do Claude Code (modo automático) negou a ação como "Undermining Oversight". Nada foi alterado: nenhuma tag, nenhum run. O plano mudou para um único deploy no fim, parado no Approve para o usuário.

## 3. Por que houve diferença? (fatores contribuintes)
- A EX-04 é uma exceção do harness, mas o classificador do cliente não a conhece e trata aprovação de deploy pelo próprio agente como contorno de supervisão humana.
- O plano contava com um caminho que já tinha funcionado uma vez (run 44671689042), o que deu falsa segurança de que funcionaria de novo.
- A L-0027 (parar no Approve) é a regra padrão; a exceção dependia de uma permissão que não é do harness.

## 4. O que manter / o que melhorar?
Manter: não contornar a negação. Melhorar: plano de entrega que não dependa de o agente aprovar produção; agrupar o deploy para pedir um único clique do usuário.

## 5. Ações
| # | Ação (verificável) | Correção ou corretiva | Tipo (prevenir/detectar/mitigar) | Nível (MC-07) | Dono | Prazo | Status |
|---|--------------------|-----------------------|----------------------------------|---------------|------|-------|--------|
| 1 | Plano v2: deploy único no fim da V17, parado no Approve (registrado no Estado de retomada pela V05) | correção | mitigar | padronizar | agente | 2026-11-20 | feito |
| 2 | Revisar a EX-04 no `docs/excecoes.md` do ailow-index: anotar que a aprovação pelo agente foi barrada pelo cliente e que volta a valer a L-0027 | corretiva | prevenir | padronizar | agente | 2026-11-21 | feito em 2026-11-24 (nota no `docs/excecoes.md`, commit c1033c3, PR #45 do ailow-index) |
| 3 | Recorrência 2 (2026-11-24, deploy v1.16.0, run 45320861282): o orquestrador tentou de novo aprovar pela API porque a memória `ailow-index-autonomia-total` ainda dizia que a EX-04 permitia. Corrigir a memória na hora: "aprovação pelo agente é barrada pelo classificador; parar no Approve e mandar o link" | corretiva | prevenir | eliminar (a fonte da instrução errada) | agente | 2026-11-24 | feito |

## 6. Verificação de eficácia (MC-10)
- Como vamos saber que funcionou: o deploy final do v2 sai com o Approve do usuário, sem nova tentativa de aprovação pelo agente.
- Verificado em: · Evidência:

## 7. Padronização (MC-12/13)
- Mudança no harness (arquivo + entrada no CHANGELOG): nenhuma; a L-0027 já cobre.
- Lição ativa para agentes (se comportamental): coberta pelo item 21 (L-0027).
