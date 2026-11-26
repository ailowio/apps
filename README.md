# apps

Monorepo pessoal de aplicativos da [Ailow](https://ailow.com.br). O **harness** de engenharia (protocolo, práticas com ID, checklists, templates) vive em [`harness/`](harness/README.md).

> **Público com cuidado:** este repositório publica só o harness **destilado** (regras, checklists, templates, aprendizado). Espelhos brutos de curso (`modules/`, `auloes/`, `metodologias/`, etc.) e apps com repo próprio (`ailow-cloud`, `ailow-index`, `ailow-pulse`) **não** entram aqui — ficam só no disco local / nos repositórios respectivos.

## Layout

```text
apps/
  CLAUDE.md         # instrução para agentes: ler harness/PROTOCOLO.md antes de qualquer trabalho
  harness/          # práticas destiladas (sem espelho LMS / packs de curso)
  .cursor/rules/    # regras Cursor herdadas por todo app neste workspace
  <nome-do-app>/    # cada aplicativo novo nasce aqui, como irmão do harness (repos próprios)
```

## Como nascer um app

1. Leia [`harness/PROTOCOLO.md`](harness/PROTOCOLO.md) (gate de leitura, tiers S/A/B).
2. Crie `D:\apps/<nome-do-app>/` (não dentro de `harness/`) e siga [`harness/checklists/novo-app.md`](harness/checklists/novo-app.md), usando os [templates](harness/templates/).
3. Cite práticas do harness (`TEST-07`, `SEC-03`…); não copie material bruto de curso para dentro do app.

## Como trabalhar numa feature

[`harness/checklists/nova-feature.md`](harness/checklists/nova-feature.md) — do critério de aceite ao pós-deploy.

## Origem do conhecimento

Ver [`harness/SOURCE.md`](harness/SOURCE.md). Material de curso matriculado permanece local e não é republicado neste repositório.
