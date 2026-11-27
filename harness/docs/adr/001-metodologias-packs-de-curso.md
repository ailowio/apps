# ADR 001: Guardar packs de curso em `harness/metodologias/`

- **Status:** aceito
- **Data:** 2026-11-23
- **Decisores:** usuário master
- **Tier do app:** A (harness de uso real)
- **Regras do harness relacionadas:** ARQ-08, ARQ-09, DOC-01, DOC-02

## Contexto
Packs de metodologia/curso (ex.: Promovaweb: inventário + transcripts locais) estavam em `D:\videos\_harness\base\`, misturados com packs de **bancada de vídeo** (overlays, SFX, motion). O harness em `D:\apps\harness` já concentra o FullCycle (`modules/`, `practices/`) e é o que agentes e apps herdam — mas não havia pasta clara para **outros cursos** que alimentam estudo e destilação futura. Sem mapa de provenance, "não se sabe o que é de que".

## Atributos de qualidade afetados
| Atributo | Meta | Efeito desta decisão |
|----------|------|----------------------|
| Descoberta / provenance | Qualquer pack tem `SOURCE.md` + linha no INDEX | melhora |
| Separação de responsabilidades | FullCycle ≠ metodologias externas ≠ bancada de vídeo | melhora |
| Escalabilidade | Novos cursos entram sem reinventar layout | melhora |
| Tamanho do repo | Só texto/JSON/scripts; sem mp4/mp3 versionados | mantém |

## Decisão
1. Criar `harness/metodologias/` para **packs de curso/metodologia importados** (estudo local, transcripts, inventário).
2. Cada pack: `harness/metodologias/<slug>/` com no mínimo `SOURCE.md`, `MANIFEST.md` (ou `.json`) e entrada em `metodologias/INDEX.md`.
3. **Não** misturar com `modules/` / `auloes/` (espelho FullCycle) nem com `D:\videos\_harness\base\` (bancada de vídeo/motion).
4. Migrar o pack **promovaweb** de `D:\videos\_harness\base\promovaweb\` para cá; deixar stub no destino antigo.
5. Sessão/auth (`.auth/`), áudio temporário (`_tmp/`, `*.mp3`) e `node_modules/` ficam fora do versionamento.

## Alternativas consideradas
1. **Deixar em `D:\videos\_harness\base/`** — descartada: conteúdo de estudo/agente, não de edição de vídeo; provenance fica longe do protocolo.
2. **Misturar em `harness/modules/`** — descartada: `modules/` é espelho do LMS FullCycle; misturar cursos quebraria rastreabilidade e o gate "não editar fontes brutas".
3. **Pasta irmã `D:\apps\metodologias/`** fora do harness — descartada: agentes já entram por `harness/`; packs precisam do mesmo mapa/DoD e do `check-harness` consciente da árvore.

## Consequências
- **Positivas:** um lugar óbvio para o próximo curso; INDEX + SOURCE respondem "de onde veio"; README do harness deixa de parecer "só FullCycle".
- **Negativas / custo:** pack comercial no monorepo (uso pessoal; política em SOURCE); `progress.json` precisa de paths atualizados após move.
- **Riscos e mitigação:** vazar sessão LMS → `.gitignore` em `.auth/`; material bruto demais no git → só transcripts/texto; mídia continua gitignored.
- **Como saberemos que deu certo:** `metodologias/INDEX.md` lista promovaweb; stub em videos aponta para cá; `node harness/scripts/check-harness.mjs` OK.
- **Revisão em:** ao importar o 2º curso externo (validar se o template do pack ainda cabe).
- **Revisão 2026-11-23:** 2º pack `ia-generativa-40` (Moodle IEL-CE) coube no template SOURCE+MANIFEST+INDEX; layout interno espelha FullCycle (`modules/`, `auloes/`) **dentro** do slug, sem tocar `harness/modules/`.
