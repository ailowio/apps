---
id: L-0026
titulo: Commit intermediario com teste-guarda vermelho por rodar so a suite do modulo
data: 2026-11-16
tipo: falha
gatilho: violacao-regra
severidade: S3
escopo: app:ailow-cloud
categoria: testes
regras: CI-01, TEST-12
status: em-acao
dono: agente
prazo_acao: 2026-11-16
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

# L-0026 — Commit intermediario com teste-guarda vermelho por rodar so a suite do modulo

## 1. O que deveria acontecer?
Cada commit com mudança de API sai com a suíte inteira da API verde (o `verify` faz isso), e testes de navegador só rodam depois dela: os testes-guarda (`openapi.test.ts` exige toda rota documentada na lista; `proxy-web.test.ts` exige todo prefixo no proxy do Vite e do nginx) pegam a falha antes.

## 2. O que aconteceu?
Rodada 2 de UX (ailow-cloud, 2026-11-16, PR #35). O agente rodou só as suítes do módulo tocado (`acesso.test.ts` etc.) antes de commitar `POST /acesso/desvincular`, `PUT /usuarios/{id}` e `reativar`: o commit `1598db1` ficou com `openapi.test.ts` vermelho (rota nova fora da lista) até o commit seguinte. Depois, a rota `/opcoes-grade` foi testada no navegador antes da suíte inteira: o E2E deu 404 (prefixo fora do proxy), o que `proxy-web.test.ts` teria apontado na hora. E dois testes novos (ordem por `localeCompare`; laço de "Carregar mais") só reprovaram no CI. Nenhum chegou à `main`; custo: retrabalho e um run de CI vermelho no PR.

## 3. Por que houve diferença? (fatores contribuintes)
- A suíte inteira da API leva ~2 min; rodar só o módulo é tentador numa sessão longa.
- O `verify` não roda sozinho antes do commit (não há hook de pre-commit no app).
- O Docker estava desligado: o E2E igual ao do CI (`scripts/e2e.sh`, banco limpo) não rodou local, só contra o dev acumulado.

## 4. O que manter / o que melhorar?
- Manter: os testes-guarda funcionaram (pegaram tudo ao rodar). Manter mutações/canários: pegaram falsos verdes.
- Melhorar: suíte inteira (ou `npm run verify`) **antes de cada commit** que mexe em rota, contrato, migração ou proxy; e antes de abrir o navegador para uma rota nova.

## 5. Ações
| # | Ação (verificável) | Correção ou corretiva | Tipo (prevenir/detectar/mitigar) | Nível (MC-07) | Dono | Prazo | Status |
|---|--------------------|-----------------------|----------------------------------|---------------|------|-------|--------|
| 1 | Corrigido no próprio PR #35 (rotas na lista, prefixo no proxy, testes ajustados) | correção | mitigar | — | agente | 2026-11-16 | feito |
| 2 | Lição ativa: "rota/contrato/migração/proxy mudou → `npm run verify` (ou a suíte inteira da API) antes do commit e antes do navegador" | corretiva | prevenir | orientar | agente | 2026-11-16 | feito |
| 3 | Proposta ao usuário: hook de pre-commit no ailow-cloud que roda `verify` quando o diff toca `apps/api/src/**/rotas.ts`, `migrations/`, `packages/shared/` ou `vite.config.ts` (nível automatizar) | corretiva | prevenir | automatizar | usuário master | 2026-11-30 | aberta |

## 6. Verificação de eficácia (MC-10)
- Como vamos saber que funcionou: as próximas 3 sessões com mudança de API não têm commit com teste-guarda vermelho (conferir pelos runs do CI do PR).
- Verificado em: · Evidência:

## 7. Padronização (MC-12/13)
- Mudança no harness (arquivo + entrada no CHANGELOG): `aprendizado/licoes-ativas.md` (item novo).
- Lição ativa para agentes (se comportamental): sim.
