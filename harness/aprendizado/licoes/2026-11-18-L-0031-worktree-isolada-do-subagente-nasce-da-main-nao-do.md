---
id: L-0031
titulo: Worktree isolada do subagente nasce da main, nao do branch da sessao anterior
data: 2026-11-18
tipo: quase-erro
gatilho: quase-erro
severidade: S4
escopo: harness
categoria: ia
regras: IA-*, GIT-*
status: verificar
dono: orquestrador (agente) / usuário master
prazo_acao: 2026-11-18
verificar_em: 2026-12-18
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

# L-0031 — Worktree isolada do subagente nasce da main, nao do branch da sessao anterior

## 1. O que deveria acontecer?
A sessão S03 parte 2 (ailow-index) deveria começar sobre o branch da S03b (PR #6 ainda aberto), para herdar o diário e o ADR 003 e gerar um PR empilhado sem conflito.

## 2. O que aconteceu?
O orquestrador lançou o subagente com `isolation: worktree` supondo que a worktree nasceria do HEAD da sessão atual. Ela nasceu da `main` (cd2630b). O prompt trazia a pré-condição "o topo deve ser o commit X; se não for, PARE": o subagente parou sem escrever nada. A worktree, sem mudanças, foi apagada sozinha. Custo: uma rodada perdida (~25 s), sem dano.

## 3. Por que houve diferença? (fatores contribuintes)
- A ferramenta não deixa escolher o commit-base da worktree isolada; o comportamento não estava documentado no harness.
- Trabalho encadeado com PRs ainda não mergeados (o usuário estava fora) torna o branch-base diferente da `main`.
- A pré-condição no prompt (L-0010 + commit esperado) foi o que pegou o problema.

## 4. O que manter / o que melhorar?
- Manter: pré-condição verificável no prompt do subagente (topo esperado do `git log`).
- Melhorar: quando a sessão depende de um branch não mergeado, o orquestrador cria a worktree manual (`git worktree add -b <branch> <caminho> <commit>`) e passa o caminho absoluto, em vez de `isolation: worktree`.

## 5. Ações
| # | Ação (verificável) | Correção ou corretiva | Tipo (prevenir/detectar/mitigar) | Nível (MC-07) | Dono | Prazo | Status |
|---|--------------------|-----------------------|----------------------------------|---------------|------|-------|--------|
| 1 | Lição ativa 18 ganha a regra "base não-main ⇒ worktree manual + caminho absoluto + pré-condição de commit no prompt" | corretiva | prevenir | padronizar | orquestrador | 2026-11-18 | feita |

## 6. Verificação de eficácia (MC-10)
- Como vamos saber que funcionou: a próxima sessão encadeada sobre PR aberto começa no commit certo na primeira tentativa.
- Verificado em: · Evidência:

## 7. Padronização (MC-12/13)
- Mudança no harness (arquivo + entrada no CHANGELOG): `aprendizado/licoes-ativas.md` item 18.
- Lição ativa para agentes (se comportamental): sim, item 18.
