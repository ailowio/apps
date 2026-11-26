# Origem do harness

## Curso

| Campo | Valor |
|-------|-------|
| Programa | Geração Tech / FullCycle — Engenharia de Software 4.0 |
| LMS | https://lms.iel-ce.org.br |
| Curso | https://lms.iel-ce.org.br/course/view.php?id=43 |
| Extração | one-shot a partir de sessão autenticada (Playwright) |
| Data do inventário inicial | 2026-11-10 |

## Uso

- Conteúdo destinado a **uso pessoal** do aluno matriculado.
- Não republicar vídeos, PDFs ou transcripts fora deste ambiente.
- Mídia de vídeo/áudio **não** é versionada: baixa temporária em `_scratch/media/`, transcreve, apaga.

## Artefatos prioritários

1. Gravações dos aulões (segundas) — `mod/book` id `6881` → `auloes/01..08` (**completo** em 2026-11-18)
2. Repositórios de aulas gravadas por módulo (M1–M3) → `modules/mN/videos/`
3. Books/pages de conteúdo e materiais extra → `modules/mN`, `modules/pages`, `modules/encerramento`
4. Bibliografia citada (ex.: *Engenharia de Software Moderna*, Tom Taulli)

## Destilação comercial

Menções a carreira/LinkedIn/mercado → pack separado `D:\fullcycle-comercial\` (não há módulo comercial no LMS).

## Outros cursos (não FullCycle)

Packs de metodologia/curso externos vivem em [`metodologias/`](metodologias/README.md) (ADR-001). Cada slug tem `SOURCE.md` próprio. A bancada de vídeo/motion permanece em `D:\videos\_harness\base\`.

## Aviso do LMS sobre aulões

> O vídeo estará disponível até a segunda-feira seguinte ao vivo.

Por isso a prioridade de rescue dos aulões é imediata (transcripts permanentes; mídia descartada).
