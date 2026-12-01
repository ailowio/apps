---
id: L-0020
titulo: Proposta de ADR dizia 'sem mudança de schema' sem conferir as FKs (S13b2)
data: 2026-11-12
tipo: quase-erro
gatilho: doc-errada
severidade: S4
escopo: harness
categoria: docs
regras: ARQ-08, ARQ-09, OPS-11
status: em-acao
dono: usuário master
prazo_acao: 2026-11-19
verificar_em: 2026-12-12
nivel_acao: orientar
recorrencia: 1
---

# L-0020 — Proposta de ADR dizia 'sem mudança de schema' sem conferir as FKs (S13b2)

## 1. O que deveria acontecer?
Ao propor opções de uma decisão estrutural, cada afirmação sobre custo ("sem migração", "muda só texto") deve estar conferida no código e no schema antes de o humano escolher.

## 2. O que aconteceu?
No ADR 009 a opção A (alocar o número da venda no fim da transação) foi apresentada como "nenhuma migração de schema". Ao implementar, as FKs de `itens_venda` e `pagamentos_venda` para `vendas` não eram adiáveis, então a opção exigiu uma migração pequena e reversível. O usuário escolheu A com esse dado incompleto. Nada quebrou: o ADR foi corrigido na própria sessão e a migração passou no teste de subida e descida.

## 3. Por que houve diferença? (fatores contribuintes)
- Li as imutabilidades (GRANTs de `movimentos_estoque` e `lancamentos`) mas não as FKs do mesmo arquivo de migração, embora ele estivesse aberto.
- Não havia uma lista de conferência de "o que a ordem de gravação toca" para propostas desse tipo.
- A pressão de entregar o ADR e parar no portão favoreceu a resposta rápida.

## 4. O que manter / o que melhorar?
Manter: parar no portão, mostrar alternativas e contraponto, medir antes de relaxar qualquer limite. Melhorar: antes de afirmar o custo de uma opção que reordena gravações, checar FKs, CHECKs, índices únicos, GRANTs e triggers das tabelas envolvidas.

## 5. Ações
| # | Ação (verificável) | Correção ou corretiva | Tipo (prevenir/detectar/mitigar) | Nível (MC-07) | Dono | Prazo | Status |
|---|--------------------|-----------------------|----------------------------------|---------------|------|-------|--------|
| 1 | ADR 009 corrigido (opção A e tabela comparativa) | correção | mitigar | documentar | agente | 2026-11-12 | feito |
| 2 | Lição ativa 14 em `licoes-ativas.md`: conferir FKs, CHECKs, únicos, GRANTs e triggers antes de afirmar o custo de uma opção | corretiva | prevenir | orientar | usuário master | 2026-11-19 | feito |

## 6. Verificação de eficácia (MC-10)
- Como vamos saber que funcionou: nos próximos ADRs com opções que mudam a ordem de gravação, a seção de custo cita as restrições conferidas e nenhuma migração "surpresa" aparece na implementação.
- Verificado em: · Evidência:

## 7. Padronização (MC-12/13)
- Mudança no harness: item 14 em `aprendizado/licoes-ativas.md`.
- Lição ativa para agentes: sim (item 14).
