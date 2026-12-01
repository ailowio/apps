---
id: L-0004
titulo: Docs do harness com link e tabela quebrados (validação era manual e temporária)
data: 2026-11-10
tipo: falha
gatilho: doc-errada
severidade: S4
escopo: harness
categoria: docs
regras: DOC-01, DOC-07
status: verificar
dono: usuário master (execução: agente)
prazo_acao: 2026-11-10
verificar_em: 2026-12-10
nivel_acao: automatizar
recorrencia: 2
---

# L-0004 — Docs do harness com link e tabela quebrados (validação era manual e temporária)

## 1. O que deveria acontecer?
Os documentos do harness deveriam ter links e referências de regra válidos, e tabelas markdown íntegras.

## 2. O que aconteceu?
Duas ocorrências na mesma sessão (por isso `recorrencia: 2`):
1. `PROTOCOLO.md` apontava para `practices/12-ia-no-desenvolvimento.md`, arquivo que não existe (o nome real é `ai-assistant.md`).
2. Uma edição em `reference/ressalvas.md` inseriu linha em branco no meio de uma tabela, quebrando a renderização.
Ambas foram pegas pelo script de validação — mas esse script vivia numa pasta temporária, fora do harness, e não verificava tabelas.

## 3. Por que houve diferença? (fatores contribuintes)
- Nome de arquivo planejado ≠ nome final; a referência foi escrita antes da decisão final.
- Edições pontuais (inserção de linhas) em tabelas markdown são frágeis.
- A validação existia, mas era descartável: a próxima sessão não a teria.

## 4. O que manter / o que melhorar?
- Manter: validar mecanicamente depois de escrever.
- Melhorar: a validação deve ser permanente, versionada e citada no fluxo.

## 5. Ações
| # | Ação (verificável) | Correção ou corretiva | Tipo | Nível | Dono | Prazo | Status |
|---|--------------------|-----------------------|------|-------|------|-------|--------|
| 1 | Corrigir o link e a tabela | correção | mitigar | — | agente | 2026-11-10 | feito |
| 2 | Promover o validador para `harness/scripts/check-harness.mjs` (IDs, links, cabeçalho das lições, lições ativas) | corretiva | detectar | automatizar | agente | 2026-11-10 | feito |
| 3 | Incluir "rodar `check-harness`" no checklist de aprendizado e na lição ativa | corretiva | prevenir | padronizar | agente | 2026-11-10 | feito |

## 6. Verificação de eficácia
- Como saber: na revisão mensal (2026-12-10), nenhuma quebra de link/ID nova entrou no harness sem ser pega pelo script.
- Lacuna conhecida: o script ainda **não** detecta tabela quebrada por linha em branco → se recorrer, escalar (MC-11): adicionar essa checagem.
- Verificado em: — · Evidência: —

## 7. Padronização
- Harness: `scripts/check-harness.mjs`; `checklists/aprendizado.md`.
- Lição ativa: item 3 de `aprendizado/licoes-ativas.md`.
