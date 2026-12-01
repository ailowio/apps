---
id: L-0007
titulo: Merge que apagou as cópias locais de arquivos recém-ignorados
data: 2026-11-11
tipo: falha
gatilho: incidente
severidade: S3
escopo: app:ailow-cloud
categoria: processo
regras: GIT-01, SEC-05
status: verificar
dono: usuário master (execução: agente)
prazo_acao: 2026-11-11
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

# L-0007 — Merge que apagou as cópias locais de arquivos recém-ignorados

## 1. O que deveria acontecer?
Ao tirar o `acervo/` do versionamento (repositório público), as cópias locais do material (só local, sem outra cópia no Git) deveriam continuar no disco.

## 2. O que aconteceu?
Fatos, linha do tempo curta, impacto. Sem nomes de culpados.
O PR #3 removeu os 3 arquivos do discovery do índice do Git e passou a ignorar `acervo/`. Ao integrar esse merge no clone local, o Git removeu do disco os arquivos que deixaram de ser rastreados (ignorar um arquivo não impede o Git de apagá-lo quando uma remoção rastreada é aplicada). Impacto: as cópias locais sumiram da pasta de trabalho; o material só voltou porque havia cópia fora do repositório (o commit f1ebec5 diz "cópias locais preservadas"). Estado conferido nesta sessão: os arquivos estão de volta em `acervo/cliente/discovery/`. O relato do apagamento vem do usuário; eu não observei o evento.

## 3. Por que houve diferença? (fatores contribuintes)
- O material tinha uma única cópia útil (o working tree) e estava rastreado até o PR #3.
- A sequência "untrack + ignore" parece inofensiva, mas o merge aplica a remoção ao disco de quem integra.
- Nenhum passo do checklist de PR/release pede copiar arquivos locais antes de integrar uma remoção do versionamento.
Pergunte "como" a situação levou a isso (ferramenta, informação disponível, ambiente, pressão, lacuna no harness). Liste vários fatores; "erro humano/da IA" não é causa final.

## 4. O que manter / o que melhorar?
- Manter: manter cópia fora do repositório do material do cliente.
- Melhorar: copiar para fora do repo ANTES de integrar qualquer PR que remova arquivos rastreados que ainda são necessários localmente.

## 5. Ações
| # | Ação (verificável) | Correção ou corretiva | Tipo (prevenir/detectar/mitigar) | Nível (MC-07) | Dono | Prazo | Status |
|---|--------------------|-----------------------|----------------------------------|---------------|------|-------|--------|
| 1 | Restaurar as cópias locais do acervo | correção | mitigar | — | usuário master | 2026-11-11 | feito (arquivos presentes) |
| 2 | Item em licoes-ativas: copiar para fora do repo antes de integrar merge que remove arquivos rastreados | corretiva | prevenir | orientar | agente | 2026-11-11 | feito |
| 3 | Avaliar automação (script/hook que avise ao detectar `git rm --cached` em arquivos existentes sem backup) | corretiva | detectar | automatizar | usuário master | 2026-12-10 | aberta |

## 6. Verificação de eficácia (MC-10)
- Como vamos saber que funcionou: nenhuma nova perda local de arquivo ignorado até a revisão mensal; decidir sobre a ação 3.
- Verificado em: · Evidência:

## 7. Padronização (MC-12/13)
- Mudança no harness (arquivo + entrada no CHANGELOG):
- Lição ativa para agentes (se comportamental): item 7 de aprendizado/licoes-ativas.md
