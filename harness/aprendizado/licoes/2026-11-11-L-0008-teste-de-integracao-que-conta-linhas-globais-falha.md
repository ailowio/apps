---
id: L-0008
titulo: Teste de integracao que conta linhas globais falha de forma intermitente
data: 2026-11-11
tipo: falha
gatilho: ci-main-vermelho
severidade: S4
escopo: app:ailow-cloud
categoria: testes
regras: TEST-12
status: verificar
dono: usuário master (execução: agente)
prazo_acao: 2026-11-11
verificar_em: 2026-12-10
nivel_acao: padronizar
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

# L-0008 — Teste de integracao que conta linhas globais falha de forma intermitente

## 1. O que deveria acontecer?
A suíte da S04 deveria passar sempre que o código estivesse correto, localmente e no CI.

## 2. O que aconteceu?
Fatos, linha do tempo curta, impacto. Sem nomes de culpados.
No PR #5 o job verify passou no 1º run e falhou no 2º (mesmo código de produção): um teste comparava a contagem GLOBAL de empresas antes/depois de uma requisição, enquanto outros arquivos de teste criavam empresas em paralelo no mesmo banco (esperava 7, veio 8). Localmente passou 3 vezes seguidas depois da correção. Impacto: 1 CI vermelho no PR, sem efeito em produção.

## 3. Por que houve diferença? (fatores contribuintes)
- Os arquivos de teste de integração compartilham um único Postgres e rodam em paralelo (TEST-12 pede banco real).
- A asserção media estado global em vez do efeito específico (a empresa que não deveria existir).
- Localmente o timing escondeu o problema; o CI tem outra ordem de execução.
Pergunte "como" a situação levou a isso (ferramenta, informação disponível, ambiente, pressão, lacuna no harness). Liste vários fatores; "erro humano/da IA" não é causa final.

## 4. O que manter / o que melhorar?
- Manter: banco real compartilhado (fidelidade) e verify obrigatório no CI.
- Melhorar: asserções sempre sobre ids/nomes criados no próprio teste.

## 5. Ações
| # | Ação (verificável) | Correção ou corretiva | Tipo (prevenir/detectar/mitigar) | Nível (MC-07) | Dono | Prazo | Status |
|---|--------------------|-----------------------|----------------------------------|---------------|------|-------|--------|
| 1 | Corrigir o teste (filtrar por nome) e rodar a suíte 3x | correção | mitigar | — | agente | 2026-11-11 | feito |
| 2 | Regra no CLAUDE.md do app: teste de integração nunca conta linhas globais | corretiva | prevenir | padronizar | agente | 2026-11-11 | feito |
| 3 | Avaliar banco/schema isolado por arquivo de teste (eliminaria a classe de falha) | corretiva | prevenir | eliminar | usuário master | 2026-12-10 | aberta |

## 6. Verificação de eficácia (MC-10)
- Como vamos saber que funcionou: nenhuma falha intermitente por estado compartilhado até 2026-12-10; decidir a ação 3.
- Verificado em: · Evidência:

## 7. Padronização (MC-12/13)
- Mudança no harness (arquivo + entrada no CHANGELOG): nenhuma (regra fica no CLAUDE.md do app).
- Lição ativa para agentes (se comportamental):
