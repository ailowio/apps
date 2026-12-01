---
id: L-0028
titulo: Transicao UXM-07 com stroke-dash em path evenodd nao parece a marca
data: 2026-11-17
tipo: falha
gatilho: correcao-agente
severidade: S3
escopo: app:ailow-cloud
categoria: processo
regras: UXM-07, UXM-08, TEST-08, MC-07
status: em-acao
dono: agente
prazo_acao: 2026-11-17
verificar_em: 2026-11-24
nivel_acao: automatizar
recorrencia: 3
---

# L-0028 — Transicao UXM-07 com stroke-dash em path evenodd nao parece a marca

## 1. O que deveria acontecer?
A transição UXM-07 e o chrome usam a **marca oficial Ailow** (mesma do vídeo Remotion / `brand/logo-ailow.svg`: 5 paths CorelDRAW) e a animação LogoA (contorno → preenchimento).

## 2. O que aconteceu?
Três tentativas “corrigiram” só a fonte do path (`hardcoded` → `logo.svg?raw`), mas o SVG do app era um **aproximado evenodd de 1 path**. Stroke-dash nele desenha cápsulas soltas; a marca do vídeo nunca entrou no app. O usuário apontou a animação em `D:/videos`.

## 3. Por que houve diferença?
- Asset errado tratado como “fonte única” (logo.svg simplificado ≠ brand).
- Correções no sintoma (de onde vem o `d`), sem comparar com a marca do vídeo.
- Stroke-dash em path evenodd composto é anti-padrão visual; no Remotion funciona porque são **5 paths sólidos**.

## 4. O que manter / o que melhorar?
Manter: teste E2E que exige 5 paths e prefixo `M7200` (LogoA). Melhorar: ao animar marca, partir do asset de brand/vídeo, não de um SVG desenhado à mão.

## 5. Ações
| # | Ação (verificável) | Correção ou corretiva | Tipo | Nível | Dono | Prazo | Status |
|---|--------------------|-----------------------|------|-------|------|-------|--------|
| 1 | Substituir `public/logo.svg` pelos 5 paths oficiais; Logo + TransicaoUsuario + CSS LogoA; E2E 5 paths/`M7200` | Corretiva | Prevenir+Detectar | Automatizar | agente | 2026-11-17 | feita |
| 2 | Item em licoes-ativas: marca/animação → conferir brand/vídeo antes de “fix de path” | Corretiva | Prevenir | Orientar | agente | 2026-11-17 | proposta |

## 6. Verificação de eficácia (MC-10)
- E2E `transicao.e2e.ts` 6/6 com assert de 5 paths + `M7200`; screenshot Playwright da transição com A oficial.
- Verificado em: 2026-11-17 · Evidência: testes locais + frames em Temp.

## 7. Padronização (MC-12/13)
- App: `logo.svg` oficial + `extrairPathsMarca` + animação Remotion em CSS.
- Lição ativa: proposta (item 2).
