# Checklist · Sessão de trabalho com IA (humano + agente)

> Complementa [`../PROTOCOLO.md`](../PROTOCOLO.md) §6 e [`../practices/ai-assistant.md`](../practices/ai-assistant.md).

## Início da sessão
- [ ] O agente leu `PROTOCOLO.md` e declarou **tarefa → tipo (§2) → tier (§3) → IDs de regra aplicáveis**
- [ ] Critérios de aceite mensuráveis escritos (inclui edge cases)
- [ ] Contexto real fornecido: arquivos, interfaces, testes, ADRs, versões (não suposições) (IA-03)
- [ ] Restrições dadas: prazo, equipe, bibliotecas proibidas, o que **não** alterar (IA-11/20)
- [ ] Nada sensível no contexto: sem `.env`, chaves, PII, logs crus (IA-04)
- [ ] Arquivo de regras do app (`CLAUDE.md`/`AGENTS.md`) está atualizado (IA-06)
- [ ] Feature GenAI/RAG/MCP/n8n/agente de *produto*? → leu [`../reference/ponte-fullcycle-ia-generativa.md`](../reference/ponte-fullcycle-ia-generativa.md) e citou o padrão (P-RAG/P-MCP/P-AUTO/P-AGT/P-COST); pack só nos módulos necessários

## Durante
- [ ] Uma mudança focada por vez; diffs pequenos (IA-07)
- [ ] **Teste vermelho antes da implementação** (TEST-06)
- [ ] Lib/método/flag citados foram confirmados na documentação da **versão do projeto** (IA-05)
- [ ] Teste falhando ⇒ corrigir código; **nunca** mudar expectativa sem decisão humana (IA-09)
- [ ] Decisão arquitetural: a IA trouxe **alternativas + contraponto**; eu decidi; virou ADR (IA-11)
- [ ] Comandos destrutivos/externos (push, deploy, migração em prod, `reset --hard`, `down -v`, rotação de chave) só com pedido explícito
- [ ] Dúvida ⇒ a IA **pergunta/lista a dúvida**, não preenche lacuna inventando
- [ ] Não refatorar além do trecho tocado; sem testes ⇒ caracterização primeiro (CODE-07/08, TEST-16)

## Antes de aceitar o resultado
- [ ] `verify` rodou e o resultado foi **lido** (não só "passou")
- [ ] Consigo explicar cada linha (IA-02); complexidade adequada; segue o padrão do repo
- [ ] Testes gerados auditados: oráculo à mão, edge cases, **mutação manual** (IA-08)
- [ ] Sem segredo/PII/debug no diff (SEC-01/16)
- [ ] Mensagem de commit/PR: revisei o **porquê** (IA-15)
- [ ] Resumo do agente confere com o diff (sem descrever o que não existe) (CI-12)

## Fim da sessão
- [ ] Relato honesto: o que foi feito, o que **não** foi, o que falhou, o que ficou pendente
- [ ] Houve falha, quase-erro ou correção do usuário nesta sessão? → lição registrada ou recorrência incrementada (`licoes.mjs`), com ação no maior nível possível (MC-01/14)
- [ ] Alguma lição virou orientação para agentes? → item em `aprendizado/licoes-ativas.md` (MC-13)
- [ ] Docs vivas atualizadas na mesma mudança
- [ ] **Handoff** se a tarefa continua: estado atual, pendências, comando de verificação, próximo passo e prompt de retomada (padrão `HANDOFF.md`)
- [ ] Nada commitado/pushado sem pedido explícito

## Sinais de que a sessão saiu do trilho
Implementou sem gate de leitura · "deve estar ok" sem evidência · alterou teste para passar · adicionou dependência sem verificar · tocou áreas fora do escopo · pediu/colou segredo · aprovou o próprio trabalho. **Pare, volte ao gate.**
