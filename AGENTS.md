# Instruções para agentes de IA (Codex, Cursor, Gemini/Antigravity e outros)

Este repositório é governado pelo **harness de engenharia** em `harness/`. O `CLAUDE.md` traz as mesmas regras para o Claude Code.

## Onboarding (pessoa nova)
Se a pessoa digitar **`/comecar`**, **`$comecar`**, **`/start`**, **`//começar`**, **"começar"** ou perguntar por onde começar: leia `harness/onboarding/comecar.md` e siga o roteiro integralmente.
Outros comandos: **`proximo-passo`** → `harness/onboarding/proximo-passo.md` · **`preparar-ambiente`** → `harness/onboarding/preparar-ambiente.md`.

## Antes de QUALQUER outro trabalho
1. Leia `harness/PROTOCOLO.md` inteiro e `harness/aprendizado/licoes-ativas.md` (falhas reais que viraram orientação).
2. Cumpra o **gate de leitura** (PROTOCOLO §1): classifique o trabalho pela tabela de roteamento (§2), declare o **tier S/A/B** (§3), liste os **IDs de regra** aplicáveis e os **critérios de aceite mensuráveis**.
3. Leia só os arquivos de `harness/practices/` que a tabela indicar e use o checklist de `harness/checklists/`.
4. Siga o ciclo de vida (§4) e a Definition of Done (§5). Templates em `harness/templates/`.

## Regras que valem sempre
- **Test-first**; nunca altere um teste para ele passar; mudança mínima e cirúrgica; não refatore sem testes.
- Nunca leia, cole ou commite `.env`/segredos/PII; `.env.example` só com nomes.
- Verifique biblioteca, método e versão na documentação oficial antes de usar.
- Decisão estrutural ⇒ **ADR** com alternativas; ofereça alternativas e contraponto, não "a melhor".
- Push, deploy, migração em produção, `reset --hard`, `down -v`, rotação de chave: **só com pedido explícito**. Não commite sem pedido.
- IA comenta em PR; **humano aprova**. Reporte resultados com honestidade.
- Quando algo falhar ou o usuário corrigir você: registre a lição (`node harness/scripts/licoes.mjs nova "<título>"`, `harness/checklists/aprendizado.md`). Depois de mexer no harness: `node harness/scripts/check-harness.mjs`.

## Layout
- `harness/`: protocolo, práticas, checklists, templates, onboarding, skills.
- `<app>/`: cada app nasce como pasta irmã de `harness/`, com repositório Git próprio (ignorada por este repositório).
