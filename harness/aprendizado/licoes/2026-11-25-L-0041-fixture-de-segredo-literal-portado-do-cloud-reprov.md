---
id: L-0041
titulo: Fixture de segredo literal portado do Cloud reprovou o gitleaks no CI
data: 2026-11-25
tipo: falha
gatilho: violacao-regra
severidade: S3
escopo: app:ailow-pulse
categoria: seguranca
regras: SEC-05
status: verificar
dono: agente
prazo_acao: 2026-11-25
verificar_em: 2026-12-15
nivel_acao: automatizar
recorrencia: 3
---
<!--
Campos (MC-01..MC-11): ver o modelo em licoes.mjs. Sem culpa (MC-03). Sem segredos/PII (MC-20).
-->

# L-0041 — Fixture de segredo literal portado do Cloud reprovou o gitleaks no CI

## 1. O que deveria acontecer?
Código portado do Ailow Cloud para o Ailow Pulse (S03) passar no job `seguranca-segredos` de primeira.

## 2. O que aconteceu?
O `config.test.ts` portado trazia `AUTH_PEPPER: '<literal de teste>'`. O gitleaks (regra `generic-api-key`) reprovou o PR #3. No Cloud esse mesmo literal convive com uma entrada no `.gitleaksignore`, que não foi portada. O force-push para tirar o commit do histórico da branch foi negado pelo modo de permissões; a saída foi trocar o literal por valor sorteado e registrar o fingerprint do commit antigo no `.gitleaksignore` (exceção local datada). Impacto: ~5 min de retrabalho, nada vazou (valor fictício).

## 3. Por que houve diferença? (fatores contribuintes)
- O sub-agente portou o teste sem portar a exceção que o tornava aceitável no repositório de origem.
- O gitleaks local não roda no `verify`; só no CI.
- O Cloud resolveu com exceção em vez de eliminar o literal, e a exceção não viaja junto com o arquivo.

## 4. O que manter / o que melhorar?
Manter: o gate no CI pegou antes do merge. Melhorar: segredo de teste sempre sorteado (`randomBytes`), nunca literal, e gitleaks local antes do push.

## 5. Ações
| # | Ação (verificável) | Correção ou corretiva | Tipo (prevenir/detectar/mitigar) | Nível (MC-07) | Dono | Prazo | Status |
|---|--------------------|-----------------------|----------------------------------|---------------|------|-------|--------|
| 1 | Literal trocado por `randomBytes(24).toString('hex')` no Pulse (PR #3) | correção | prevenir | eliminar | agente | 2026-11-25 | feito |
| 2 | Prompt de sub-agente do Pulse que porta código do Cloud diz: "segredo de teste sempre sorteado; rode o gitleaks local antes de entregar" | corretiva | prevenir | padronizar | agente | 2026-11-25 | feito |
| 3 | Recorrências 2 e 3 (mesmo dia): token literal no `deploy-test.sh` (S04) e em 2 testes do web + segredo TOTP de exemplo no `qr.test.ts` (S13, este pego pelo semgrep). Agravante: o gitleaks local em modo `git` dentro de um **worktree** não varre nada (o `.git` é um ponteiro para um caminho do Windows que o contêiner não enxerga) e disse "no leaks found". Regra: gitleaks local sempre em modo `dir` nos diretórios do diff; o modo `git` só conta no checkout principal | corretiva | detectar | padronizar | agente | 2026-11-25 | feito |

## 6. Verificação de eficácia (MC-10)
- Como vamos saber que funcionou: nenhum PR do Pulse reprova no `seguranca-segredos` até a S20.
- Verificado em: · Evidência:

## 7. Padronização (MC-12/13)
- Mudança no harness (arquivo + entrada no CHANGELOG): nenhuma por ora.
- Lição ativa para agentes (se comportamental): não (ação 2 cobre no prompt).
