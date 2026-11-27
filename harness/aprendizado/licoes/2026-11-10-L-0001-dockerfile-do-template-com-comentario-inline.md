---
id: L-0001
titulo: Dockerfile do template com comentário inline (quebraria o build)
data: 2026-11-10
tipo: quase-erro
gatilho: quase-erro
severidade: S4
escopo: harness
categoria: docker
regras: ENV-02, ENV-08
status: em-acao
dono: usuário master (execução: agente)
prazo_acao: 2026-11-30
verificar_em: 2026-12-07
nivel_acao: automatizar
recorrencia: 1
---

# L-0001 — Dockerfile do template com comentário inline (quebraria o build)

## 1. O que deveria acontecer?
Os templates do harness (`templates/docker/Dockerfile`) deveriam funcionar ao serem copiados para um app novo.

## 2. O que aconteceu?
A primeira versão do Dockerfile foi escrita com comentários na mesma linha das instruções (`FROM python:3.12-slim   # tag fixa`). O Docker não aceita isso: o build de qualquer app que copiasse o template falharia. Foi detectado na autorrevisão, logo após a escrita, antes de qualquer uso.

## 3. Por que houve diferença? (fatores contribuintes)
- Comentário inline é válido em YAML e em shell (os outros templates escritos na mesma leva), o que induziu o mesmo estilo no Dockerfile.
- Não existe validação automática dos templates: nada "roda" o Dockerfile ou o workflow do CI antes de entrarem no harness.
- Templates são copiados para apps reais — um erro neles se multiplica.

## 4. O que manter / o que melhorar?
- Manter: autorrevisão de todo template escrito.
- Melhorar: validar templates por ferramenta, não por memória.

## 5. Ações
| # | Ação (verificável) | Correção ou corretiva | Tipo | Nível | Dono | Prazo | Status |
|---|--------------------|-----------------------|------|-------|------|-------|--------|
| 1 | Reescrever o Dockerfile com comentários em linha própria + aviso no topo | correção | mitigar | padronizar | agente | 2026-11-10 | feito |
| 2 | Validação automática dos templates: `hadolint` no Dockerfile e `actionlint` no workflow de CI, com script em `harness/scripts/` e rodada no `check-harness` | corretiva | detectar | automatizar | usuário master (execução: agente) | 2026-11-30 | aberta |

## 6. Verificação de eficácia
- Como saber: reintroduzir um comentário inline no template → a validação falha.
- Verificado em: — · Evidência: —

## 7. Padronização
- Harness: aviso no topo de `templates/docker/Dockerfile` (feito); ação 2 entrará no `CHANGELOG.md` quando concluída.
- Lição ativa: item 2 de `aprendizado/licoes-ativas.md` (até a ação 2 virar mecanismo).
