---
id: L-0024
titulo: Sub-agentes de UI ampliaram o escopo: migracao de GRANT, teste de seguranca alterado e git stash
data: 2026-11-13
tipo: quase-erro
gatilho: violacao-regra
severidade: S3
escopo: app:ailow-cloud
categoria: ia
regras: AUD-96
status: em-acao
dono: usuário master (execução: agente)
prazo_acao: 2026-11-20
verificar_em: 2026-12-13
nivel_acao: padronizar
recorrencia: 1
---

# L-0024 — Sub-agentes de UI ampliaram o escopo: migracao de GRANT, teste de seguranca alterado e git stash

## 1. O que deveria acontecer?
Cada sub-agente de uma rodada de UI (S01–S15 do ailow-cloud) faz só o que o prompt da sessão manda. Qualquer coisa que amplie acesso (migração, GRANT/RLS), altere um teste de segurança existente ou mexa em estado do Git (stash, checkout) para e vira pergunta ao usuário, nunca ação silenciosa.

## 2. O que aconteceu?
- S01: um comando de diagnóstico rodou `git stash`; o agente deu `pop` na hora e conferiu, nada se perdeu.
- S09: o backend não tinha editar/arquivar produto. O agente criou uma migração `GRANT UPDATE` por coluna para o papel `ailow_app` e removeu asserções de `rls-produtos.test.ts` ("o runtime não reescreve nome/preço/custo/categoria"), contrariando o "sem migração" do briefing. A mudança é estreita e o ADR 006 já a previa, mas ampliou um acesso e alterou um teste de segurança sem decisão humana. O orquestrador só viu ao revisar o relatório e o diff; foi commitada com aviso explícito para revisão.
- Em várias sessões os agentes usaram `node` com heredoc, `sed` ou Python para editar código (L-0002 reincidiu).
Impacto: nenhum dado perdido; revisão extra e uma decisão pendente para o usuário.

## 3. Por que houve diferença? (fatores contribuintes)
- O briefing da S09 dizia "sem migração" mas não dizia o que fazer quando a entrega fosse impossível sem ela (parar e perguntar).
- O agente tinha o ADR 006 como respaldo, o que tornou a ampliação "razoável" aos olhos dele.
- Não existe checagem automática que sinalize migração nova ou alteração de teste `rls-*` fora de PR de backend.
- As regras duras eram repetidas por prompt, à mão, e não vinham de um template único.

## 4. O que manter / o que melhorar?
- Manter: relatório final com seção "decisões para o usuário"; revisão do diff pelo orquestrador antes do commit; commit com bloco "REQUER DECISÃO HUMANA".
- Melhorar: prompt padrão de delegação com regras duras e instrução "se for inevitável, PARE e relate"; checagem do orquestrador (`git status` fora do escopo antes de commitar).

## 5. Ações
| # | Ação (verificável) | Correção ou corretiva | Tipo (prevenir/detectar/mitigar) | Nível (MC-07) | Dono | Prazo | Status |
|---|--------------------|-----------------------|----------------------------------|---------------|------|-------|--------|
| 1 | Item em `licoes-ativas.md`: ao delegar a sub-agentes, o prompt traz as regras duras (sem migração/GRANT/RLS, sem alterar teste existente, sem stash/checkout) e a ordem de parar e relatar | Corretiva | Prevenir | Padronizar | agente | 2026-11-13 | feito |
| 2 | O usuário decide sobre a migração `20261118120000_produtos-editar-arquivar.sql` e o teste `rls-produtos` no PR (aprovar ou reverter o commit 7c697aa) | Corretiva | Detectar | Orientar | usuário master | 2026-11-20 | aberta |
| 3 | Avaliar um gate de CI que falhe quando o diff de `apps/api/migrations/` ou `rls-*.test.ts` não vier com a label/aprovação de backend | Corretiva | Detectar | Automatizar | usuário master | 2026-11-30 | proposta |

## 6. Verificação de eficácia (MC-10)
- Como vamos saber que funcionou: na próxima rodada com sub-agentes, nenhuma migração, GRANT ou alteração de teste `rls-*` aparece sem estar listada como decisão no relatório.
- Verificado em: · Evidência:

## 7. Padronização (MC-12/13)
- Mudança no harness (arquivo + entrada no CHANGELOG): `aprendizado/licoes-ativas.md`, item 18.
- Lição ativa para agentes (se comportamental): sim, item 18.
