# D:\apps — monorepo pessoal de aplicativos

Este workspace é governado pelo **harness de engenharia** em `harness/` (destilado do curso FullCycle 4.0 / Geração Tech).
**Onboarding:** se a pessoa digitar `/comecar`, `/start`, `//começar` ou "começar", siga `harness/onboarding/comecar.md` (comandos em `.claude/skills/`; `AGENTS.md` traz o mesmo para outras ferramentas).

## Protocolo (carregado automaticamente em toda sessão)

@harness/PROTOCOLO.md

## Lições ativas (falhas reais que viraram orientação — siga-as)

@harness/aprendizado/licoes-ativas.md

> Os arquivos acima são importados para o contexto no início da sessão. As práticas (`harness/practices/`), checklists e templates **não** são importados: leia só os que a tabela de roteamento (§2) indicar.

## Antes de QUALQUER trabalho (app novo, feature, bugfix, refator, infra, banco, CI, docs, incidente)

1. Cumpra o protocolo importado acima (releia-o se o contexto tiver sido compactado).
2. Cumpra o **gate de leitura** (§1): classifique o trabalho pela tabela de roteamento (§2), declare o **tier S/A/B** (§3), liste os **IDs de regra** aplicáveis e os **critérios de aceite mensuráveis**.
3. Leia só os arquivos de `harness/practices/` que a tabela indicar e use o checklist correspondente em `harness/checklists/`.
4. Siga o ciclo de vida (§4) e a Definition of Done (§5). Templates prontos em `harness/templates/`.

Se começar a implementar sem cumprir 1–3, pare e refaça o gate.

## Regras que valem sempre (resumo; detalhes no protocolo)

- **Test-first**; nunca altere um teste para ele passar; mudança mínima e cirúrgica; não refatore sem testes.
- Nunca leia, cole ou commite `.env`/segredos/PII; `.env.example` só com nomes.
- Verifique biblioteca/método/versão na documentação oficial antes de usar (IA inventa APIs).
- Decisão estrutural ⇒ **ADR** com alternativas; ofereça alternativas e contraponto, não "a melhor".
- Push, deploy, migração em produção, `reset --hard`, `down -v`, rotação de chave: **só com pedido explícito**. Não commite sem pedido.
- IA comenta em PR; **humano aprova**. Reporte resultados com honestidade (teste falhando, passo pulado, dúvida pendente).
- Divergir de uma regra OBRIGATÓRIA ⇒ protocolo de exceção (§7): local, justificada, com data.
- **Melhoria contínua (MC):** quando algo falhar, quase falhar ou o usuário corrigir você, depois de resolver registre a lição (`node harness/scripts/licoes.mjs nova "<título>"`, ou incremente a recorrência de uma existente) seguindo `harness/checklists/aprendizado.md`: análise sem culpa e ação no maior nível possível (eliminar > automatizar > padronizar > documentar > orientar). Depois de mexer no harness: `node harness/scripts/check-harness.mjs`.
- **Auditoria (4 pilares: acessos · mudanças · rotinas computacionais · interfaces):** criar/alterar/remover acesso, mudança em produção, rotina agendada ou integração exige ler `harness/practices/auditoria-governanca.md`, atualizar os inventários (`harness/templates/auditoria/`) e **deixar evidência** ("sem evidência, não aconteceu"). O agente não altera produção fora de PR aprovado por humano nem cria/amplia acessos, rotinas ou integrações sem pedido explícito.

## Layout

```
D:\apps\
  harness\
    PROTOCOLO.md, practices/, checklists/, templates/   # regras que apps herdam
    modules/, auloes/, bibliography/                    # espelho FullCycle (não editar)
    metodologias/                                       # outros cursos (INDEX + SOURCE por slug)
    reference/ponte-fullcycle-ia-generativa.md          # ligação FullCycle ↔ IA Gen ↔ apps
    docs/adr/                                           # ADRs do harness
    aprendizado/, reference/, adoption/
  <app>\        # irmão do harness (nunca dentro dele); herda as regras
  _scratch\     # temporário (gitignored): mídia para transcrição
```

Novo app: `harness/checklists/novo-app.md` + `harness/templates/app-CLAUDE.md`.
Novo curso externo: `harness/metodologias/<slug>/` + linha em `metodologias/INDEX.md` (ADR-001).
Bancada de vídeo/motion: `D:\videos\_harness\base\` (não misturar com metodologias).

Não copie material bruto do LMS para dentro de apps; cite o harness.
