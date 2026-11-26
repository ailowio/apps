<!-- Copie para <app>/CLAUDE.md (e/ou AGENTS.md). Mantenha CURTO e VERIFICÁVEL. Revise em PR como qualquer código. -->

# <Nome do app>

**Tier:** S | A | B · **Stack:** <linguagem/framework/versões> · **Comando de verificação:** `<verify>`

## Harness (obrigatório)
Este app herda `D:\apps\harness`. Antes de qualquer trabalho:
1. Leia `D:\apps\harness\PROTOCOLO.md` (gate de leitura, tiers, ciclo de vida, DoD).
2. Declare tarefa → tipo → tier → IDs de regra aplicáveis → critérios de aceite mensuráveis.
3. Siga `D:\apps\harness\checklists\` correspondente.

## Regras do projeto (verificáveis)
- Test-first: teste vermelho antes do código; nunca mude expectativa de teste para passar.
- Erros de domínio herdam de `<DomainError>` em `<caminho>`; sem `null` silencioso; sem `any` sem comentário justificando.
- Testes ao lado do arquivo, sufixo `<.spec.ts>`; AAA; nome descreve a regra.
- Acesso a dados só via `<src/repositories>`; SQL parametrizado.
- Não adicionar dependência sem autorização e sem verificar existência/versão na doc oficial.
- Módulos: `<modulo-a>` não importa internals de `<modulo-b>` (lint de fronteira).
- Logs: JSON no stdout com `request_id`; nunca segredo/PII.

## Fora do escopo / áreas protegidas
- <Não tocar `src/legado/` como efeito colateral>
- <Não reativar integração X (desligada em AAAA-MM-DD)>

## Segurança
- `.env` real nunca é lido nem colado; use `.env.example`.
- Ações irreversíveis (push, deploy, migração em produção, `reset --hard`, `down -v`) só com pedido explícito.
- Nada commitado sem pedido explícito.

## Fluxo de entrega
Conventional Commits · PR pequena com template · CI verde · revisão humana (IA comenta, não aprova) · SemVer + CHANGELOG.

## Handoff
Ao encerrar sessão longa, atualizar `HANDOFF.md` (estado, pendências, comando de verificação, prompt de retomada).
