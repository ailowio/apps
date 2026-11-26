---
id: L-0003
titulo: Guard de .env bloqueou comandos legítimos (falso positivo)
data: 2026-11-10
tipo: falha
gatilho: outro
severidade: S4
escopo: harness
categoria: hooks
regras: SEC-01, IA-04
status: encerrada
dono: agente
prazo_acao: 2026-11-10
verificar_em: 2026-11-10
nivel_acao: automatizar
recorrencia: 2
---

> **Recorrência (2026-11-10, S03 Ailow Cloud):** o guard bloqueou (a) um comando cujo heredoc apenas *citava* `.env` em texto de `.dockerignore`/`.env.example` e (b) `git check-ignore -v .env.example .env` combinado com outros comandos. Nenhum lia segredo. Contornado criando os arquivos com a ferramenta Write (sem burlar o guard). A exceção da ação 1 não cobre comando composto nem texto de heredoc; avaliar escalar a ação (tokenizar o comando em vez de buscar o token no texto) na revisão semanal.

# L-0003 — Guard de .env bloqueou comandos legítimos (falso positivo)

## 1. O que deveria acontecer?
O hook `guard-env.mjs` deveria impedir a **leitura** de arquivos `.env` reais, sem atrapalhar comandos que apenas citam o nome (consultas ao git, setup).

## 2. O que aconteceu?
Logo após ser ativado, o hook bloqueou o próprio comando de validação do agente (que continha um caminho `.env` dentro de um teste) e bloquearia `git check-ignore .env`, usado para confirmar que o arquivo está ignorado.

## 3. Por que houve diferença? (fatores contribuintes)
- A detecção é textual (procura o token `.env` no comando), sem entender a intenção do comando.
- Escolha deliberada por ser conservador (segurança > conveniência).
- Os casos de "citar sem ler" não estavam na lista de testes inicial.

## 4. O que manter / o que melhorar?
- Manter: postura conservadora; bloquear na dúvida.
- Melhorar: lista explícita de exceções seguras, cada uma com teste.

## 5. Ações
| # | Ação (verificável) | Correção ou corretiva | Tipo | Nível | Dono | Prazo | Status |
|---|--------------------|-----------------------|------|-------|------|-------|--------|
| 1 | Permitir `git check-ignore/ls-files/status` e `cp .env.example .env`; manter bloqueio de `git diff .env` | correção | mitigar | automatizar | agente | 2026-11-10 | feito |
| 2 | Casos de teste para cada exceção e para o falso positivo residual documentado (`grep "^\.env" .gitignore` continua bloqueado) | corretiva | detectar | automatizar | agente | 2026-11-10 | feito |

## 6. Verificação de eficácia
- Verificado em: 2026-11-10 · Evidência: `test-hooks.mjs` com os casos de exceção passando; limitação residual descrita no README (Enforcement).

## 7. Padronização
- Harness: `scripts/guard-env.mjs`, `scripts/test-hooks.mjs`, README (limites).
- Lição ativa: item 4 de `aprendizado/licoes-ativas.md`.
