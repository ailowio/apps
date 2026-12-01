---
id: L-0033
titulo: Traefik v2 nao tenta o ACME de novo quando o DNS passa a existir; mesma tag no stack deploy nao dispara
data: 2026-11-19
tipo: falha
gatilho: outro
severidade: S3
escopo: app:ailow-index
categoria: deploy
regras: OPS-04, AUD-24, L-0023
status: em-acao
dono: usuário master (execução: agente)
prazo_acao: 2026-11-26
verificar_em: 2026-12-10
nivel_acao: documentar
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

# L-0033 — Traefik v2 nao tenta o ACME de novo quando o DNS passa a existir; mesma tag no stack deploy nao dispara

## 1. O que deveria acontecer?
Quando o DNS de `ailow.com.br` passasse a resolver, o Traefik emitiria o certificado do Let's Encrypt sozinho e o site abriria com cadeado sem mais nenhuma ação.

## 2. O que aconteceu?
- 2026-11-19 02:10 UTC: deploy da `v1.1.0` (run 44439067295). O Traefik tentou o HTTP-01 para `ailow.com.br` e `www`, mas o Let's Encrypt respondeu "no valid A records" / NXDOMAIN, porque a delegação para a Cloudflare ainda não tinha publicado. O run falhou só na verificação de fora.
- ~04:00 UTC: o DNS já resolvia em 1.1.1.1 e 8.8.8.8, mas o certificado servido continuava `TRAEFIK DEFAULT CERT`. O log não tinha nenhuma tentativa nova, só `Skipping unchanged configuration`.
- 04:07 UTC: o orquestrador rodou `docker service update --force ailow-index_site`, com a mesma imagem `v1.1.0` já aprovada. A tarefa nova mudou a configuração dinâmica, o Traefik tentou de novo e emitiu o certificado. Verificado de fora: 200 nas rotas, `www` responde 308, HSTS presente, Cloud 200.
- Impacto: cerca de 1 h com o site sem certificado válido, numa madrugada e antes de qualquer divulgação.

## 3. Por que houve diferença? (fatores contribuintes)
- O Traefik v2 só pede certificado quando recebe uma configuração nova. Uma falha de ACME não agenda nova tentativa; a checagem periódica cuida só da renovação de certificados que já existem.
- Reaplicar a mesma tag pelo pipeline também não resolveria: o `docker stack deploy` com spec idêntica não muda nada, e o runbook sugeria o "Re-run" como saída.
- O deploy saiu antes do DNS (pedido do usuário: "quero deployar logo"), e o runbook supunha DNS pronto antes do primeiro deploy.

## 4. O que manter / o que melhorar?
- Manter: verificar com o IP fixado e olhar o log do Traefik antes de afirmar a causa.
- Melhorar: o runbook passa a dizer o que fazer quando o DNS chega depois do deploy.

## 5. Ações
| # | Ação (verificável) | Correção ou corretiva | Tipo (prevenir/detectar/mitigar) | Nível (MC-07) | Dono | Prazo | Status |
|---|--------------------|-----------------------|----------------------------------|---------------|------|-------|--------|
| 1 | `docker service update --force ailow-index_site` (mesma imagem) para disparar o ACME; mudança manual registrada | correção | mitigar | — | agente | 2026-11-19 | feito |
| 2 | Runbook de deploy do ailow-index: seção "DNS chegou depois do deploy" (sintoma, log, comando, verificação) | corretiva | mitigar | documentar | agente | 2026-11-26 | aberta |

## 6. Verificação de eficácia (MC-10)
- Como vamos saber que funcionou: no próximo app com domínio novo, o DNS é conferido antes do deploy ou a seção do runbook é seguida sem precisar investigar.
- Verificado em: · Evidência:

## 7. Padronização (MC-12/13)
- Mudança no harness (arquivo + entrada no CHANGELOG): nenhuma por enquanto; se recorrer, vira item em `practices/devops-delivery.md` (domínio novo: DNS antes do deploy).
- Lição ativa para agentes (se comportamental): não.
