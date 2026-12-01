---
id: L-0010
titulo: Reinicio do PC deixou HEAD e refs do Git zerados
data: 2026-11-11
tipo: quase-erro
gatilho: quase-erro
severidade: S3
escopo: app:ailow-cloud
categoria: processo
regras: GIT-01, IA-05
status: em-acao
dono: usuário master (execução: agente)
prazo_acao: 2026-11-14
verificar_em: 2026-12-10
nivel_acao: orientar
recorrencia: 1
---

# L-0010 — Reinicio do PC deixou HEAD e refs do Git zerados

## 1. O que deveria acontecer?
Depois do reinício do Windows, o repositório do app deveria estar íntegro e o `git status` deveria mostrar a `main` limpa, como no handoff.

## 2. O que aconteceu?
Ao abrir a S06, `git status` dentro de `ailow-cloud` respondia "No commits yet" e `git rev-parse --show-toplevel` devolvia `D:/apps` (o repositório pai, vazio). O `.git` do app existia, mas `HEAD`, `ORIG_HEAD`, `refs/heads/main`, `refs/heads/feature/s06-financeiro`, `refs/remotes/origin/main` e um arquivo do reflog estavam preenchidos só com bytes nulos (escritos às 11:29, perto do reinício, nunca descarregados em disco). Sem `HEAD` válido o Git ignora o repositório e sobe para o pai: qualquer `commit` ou `add` teria ido para o repositório errado. Os objetos estavam íntegros (`git fsck` limpo depois do reparo). Reparo: valores lidos do próprio reflog (`logs/HEAD`: `main` e a branch da S06 em `b34ee30`, o merge do PR #8) e do `FETCH_HEAD`; `HEAD` apontado para `refs/heads/feature/s06-financeiro`. Impacto: nenhum dado perdido; o risco era gravar no repositório errado.

## 3. Por que houve diferença? (fatores contribuintes)
- Reinício com o Git no meio de uma escrita de refs, em Windows sem garantia de descarga (journaling não cobre conteúdo de arquivo).
- O handoff dizia "main limpa" sem como conferir a integridade depois de um reinício.
- O sintoma é enganoso: o Git não reclama de `.git` corrompido, ele simplesmente cai no repositório pai.

## 4. O que manter / o que melhorar?
- Manter: conferir `git status`, `rev-parse --show-toplevel` e o estado real antes de escrever (Contrato de toda sessão, item 2).
- Melhorar: tornar essa conferência explícita no handoff e, se possível, automática.

## 5. Ações
| # | Ação (verificável) | Correção ou corretiva | Tipo (prevenir/detectar/mitigar) | Nível (MC-07) | Dono | Prazo | Status |
|---|--------------------|-----------------------|----------------------------------|---------------|------|-------|--------|
| 1 | Restaurar HEAD/refs a partir do reflog e rodar `git fsck` | correção | mitigar | — | agente | 2026-11-11 | feito |
| 2 | Lição ativa 8: depois de reinício/queda, conferir `git rev-parse --show-toplevel` e procurar arquivos de `.git` só com NUL antes de qualquer commit | corretiva | detectar | orientar | agente | 2026-11-11 | feito |
| 3 | Avaliar verificação automática de integridade do Git no hook de início de sessão (aviso se o toplevel não for o app ou se `HEAD` for ilegível) | corretiva | detectar | automatizar | usuário master | 2026-11-14 | aberta |

## 6. Verificação de eficácia (MC-10)
- Como vamos saber que funcionou: próximo reinício/queda detectado e reparado (ou avisado pelo hook) antes de qualquer commit.
- Verificado em: · Evidência:

## 7. Padronização (MC-12/13)
- Mudança no harness (arquivo + entrada no CHANGELOG): `aprendizado/licoes-ativas.md` (item 8).
- Lição ativa para agentes (se comportamental): item 8.
