---
id: L-0042
titulo: LOG_LEVEL com nome diferente entre servicos fez conector e worker reiniciarem em loop sem healthcheck
data: 2026-11-26
tipo: quase-erro
gatilho: quase-erro
severidade: S4
escopo: app:ailow-pulse
categoria: docker
regras: ENV-04, OBS-01
status: aberta
dono: agente
prazo_acao: 2026-11-27
verificar_em: 2026-12-15
nivel_acao: eliminar
recorrencia: 1
---

# L-0042 — LOG_LEVEL com nome diferente entre serviços fez conector e worker reiniciarem em loop sem healthcheck

## 1. O que deveria acontecer?
A mesma variável de ambiente aceitar os mesmos valores em todos os serviços do app, e um serviço que não sobe aparecer como não saudável.

## 2. O que aconteceu?
Na stack de E2E (S19a), `LOG_LEVEL=warn` (válido na API, que usa os níveis do pino) fazia o conector e o worker (níveis em português: `aviso`, `erro`) falharem na validação de config e reiniciarem em loop. Sem healthcheck neles, o `docker compose up --wait` os deu como prontos; o sintoma só apareceu como "Testar conexão não responde" no E2E do onboarding. Produção não foi afetada (usa o padrão).

## 3. Por que houve diferença? (fatores contribuintes)
- Cada serviço foi escrito por um sub-agente diferente, com vocabulário próprio para o mesmo conceito.
- Nenhum teste compara os valores aceitos por variáveis de mesmo nome entre serviços.
- Conector e worker não tinham healthcheck no compose de teste (a stack de produção tem).

## 4. O que manter / o que melhorar?
Manter: falha cedo citando a variável (foi o que tornou o diagnóstico rápido). Melhorar: um vocabulário só e healthcheck sempre.

## 5. Ações
| # | Ação (verificável) | Correção ou corretiva | Tipo (prevenir/detectar/mitigar) | Nível (MC-07) | Dono | Prazo | Status |
|---|--------------------|-----------------------|----------------------------------|---------------|------|-------|--------|
| 1 | Healthcheck no conector e no worker do compose de E2E (PR #21) | correção | detectar | automatizar | agente | 2026-11-26 | feito |
| 2 | Conector e worker passam a aceitar também os níveis do pino (`debug/info/warn/error`), com teste de config, na S20 | corretiva | prevenir | eliminar | agente | 2026-11-27 | feito (S20, 2026-11-26: `config.test.ts` do conector e do worker, vermelho antes; PR da S20) |

## 6. Verificação de eficácia (MC-10)
- Como vamos saber que funcionou: `LOG_LEVEL=warn` sobe os 3 serviços (teste de config de cada um).
- Verificado em: · Evidência:

## 7. Padronização (MC-12/13)
- Mudança no harness: nenhuma.
- Lição ativa para agentes: não.
