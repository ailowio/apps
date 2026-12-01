---
id: L-0011
titulo: Teste que procura o PIN no log falha quando o timestamp ou o UUID contem 1357
data: 2026-11-11
tipo: falha
gatilho: flaky
severidade: S4
escopo: app:ailow-cloud
categoria: testes
regras: TEST-08, SEC-16
status: verificar
dono: usuário master (execução: agente)
prazo_acao: 2026-11-12
verificar_em: 2026-12-10
nivel_acao: eliminar
recorrencia: 2
---

# L-0011 — Teste que procura o PIN no log falha quando o timestamp ou o UUID contem 1357

## 1. O que deveria acontecer?
O teste "o PIN em texto não aparece nos logs (SEC-16)" (`apps/api/test/acesso.test.ts`) deveria falhar só se o PIN vazasse para o log.

## 2. O que aconteceu?
No `verify` final da S06 o teste falhou uma vez e passou na repetição, sem mudança de código. Ele faz `expect(logs).not.toContain('1357')`, e o PIN do Vendedor de teste é `1357`; o log JSON tem `"time":1794409651357` (milissegundos) e `request_id` em UUID, ambos podem conter a sequência por acaso (~0,1% por execução só pelo carimbo de tempo). Não tem relação com o Financeiro. Impacto: 1 execução do `verify` vermelha, e no CI poderia bloquear um PR por acaso.

## 3. Por que houve diferença? (fatores contribuintes)
- A asserção procura uma sequência curta de dígitos no texto inteiro do log, onde campos numéricos e UUIDs aleatórios convivem.
- O PIN de teste é curto (4 dígitos) por natureza.

## 4. O que manter / o que melhorar?
- Manter: o teste de SEC-16 (o PIN nunca vai para o log).
- Melhorar: tornar a asserção imune a coincidência (ex.: procurar o PIN como valor de campo `"1357"` entre aspas, ou remover `time`/`pid`/`request_id` do texto antes de comparar), sem enfraquecer a detecção de vazamento real.

## 5. Ações
| # | Ação (verificável) | Correção ou corretiva | Tipo (prevenir/detectar/mitigar) | Nível (MC-07) | Dono | Prazo | Status |
|---|--------------------|-----------------------|----------------------------------|---------------|------|-------|--------|
| 1 | Repetir o `verify` (passou) e registrar a coincidência | correção | mitigar | — | agente | 2026-11-11 | feito |
| 2 | PR de limpeza: asserção parseia JSON e compara valores de campo (e `"pin":"…"`); TEST-08 preservado | corretiva | prevenir | eliminar | agente + usuário master | 2026-11-12 | feita |

## 6. Verificação de eficácia (MC-10)
- Como vamos saber que funcionou: nenhuma falha intermitente desse teste até 2026-12-10.
- Verificado em: 2026-11-12 · Evidência: asserção reescrita em `acesso.test.ts` (PR limpeza pendências); revalidar no CI até 2026-12-10.

## 7. Padronização (MC-12/13)
- Mudança no harness (arquivo + entrada no CHANGELOG): nenhuma.
- Lição ativa para agentes (se comportamental): não precisa.
