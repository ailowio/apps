---
name: from-harness-new-app
description: >-
  Use when creating a new application under D:\apps, adding a feature/bugfix to an
  existing app, or when the user asks to scaffold/work on an app using the FullCycle
  harness practices.
---

# Novo app / trabalho a partir do harness

1. Ler `harness/PROTOCOLO.md` (gate de leitura, tiers S/A/B, ciclo de vida, DoD).
2. **Novo app:** criar `D:\apps/<nome>/` (irmão de `harness/`, nunca dentro) e percorrer `harness/checklists/novo-app.md`, copiando de `harness/templates/` (README, `CLAUDE.md` do app, CI, Docker/Compose, `.env.example`, `.gitignore`).
3. **Feature/bugfix/refator:** usar `harness/checklists/nova-feature.md`; declarar tier, IDs de regra e critérios de aceite antes de implementar.
4. No README do app: tier + quais práticas do harness foram adotadas e quais foram puladas (com motivo).
5. Não copiar transcripts/HTML do LMS para dentro do app.
6. Segredos só em `.env` gitignored; `.env.example` com nomes.
7. Sessão com IA: `harness/checklists/sessao-ia.md`.
