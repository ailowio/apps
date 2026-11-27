# ADR 002: Onboarding multiferramenta com fonte única e central de skills curada

- **Status:** proposto
- **Data:** 2026-11-26
- **Decisores:** usuário master
- **Tier do app:** A (harness de uso real, público)
- **Regras do harness relacionadas:** ARQ-08, ARQ-09, DOC-01, DOC-09, IA-05, IA-06, IA-16, SEC-01, MC-07
- **Spec:** [`../specs/2026-11-26-onboarding-e-central-de-skills-design.md`](../specs/2026-11-26-onboarding-e-central-de-skills-design.md)

## Contexto

O repo `ailowio/apps` ficou público em 2026-11-26 para compartilhar o harness com iniciantes. Cada CLI de IA carrega comandos e instruções de um lugar diferente:
- Claude Code: `.claude/skills`, `CLAUDE.md`
- Codex: `.agents/skills`, `AGENTS.md`
- Cursor: `.agents`, `.cursor` ou `.claude/skills`
- Gemini: `.gemini/commands/*.toml`, `GEMINI.md`, e foi substituído pelo Antigravity CLI em 2026-06-18

O usuário master também quer reunir as skills que usa em todos os repos num lugar só. Hoje a fonte é `~/.cursor/skills`, com stubs no Claude.

## Atributos de qualidade afetados

| Atributo | Meta | Efeito |
|---|---|---|
| Descoberta para iniciante | `/comecar` funciona sem configuração em Claude Code e Codex; reserva em linguagem natural em todas | melhora |
| Manutenção | Mudar o roteiro = editar 1 arquivo | melhora |
| Privacidade do repo público | 0 termo privado em arquivo publicado (checado por script) | melhora |
| Ambiente do usuário master | Nenhuma mudança de comportamento sem `--dry-run` aprovado | mantém |

## Decisão

1. O roteiro de onboarding mora em `harness/onboarding/`. Os arquivos de cada ferramenta só apontam para ele.
2. Nomes de comando ASCII: `comecar`, `start`, `preparar-ambiente`, `proximo-passo`.
3. `AGENTS.md` novo (com gatilho em linguagem natural) e `GEMINI.md` apontando para ele. `CLAUDE.md` ganha só a linha do gatilho.
4. Central de skills em `harness/skills/`, **curada por uso medido, licença e privacidade**:
   - públicas: skill própria, de uso geral, com ≥13 chamadas em ≥3 repos e licença clara;
   - de terceiros: só por referência (`terceiros.json`);
   - de domínio, ou sem licença clara: em `_privadas/`, gitignored.
   - O `CATALOGO.md` não cita as privadas.
5. `harness/scripts/skills.mjs instalar` copia a central para as pastas de usuário das três ferramentas, tornando o harness a fonte canônica.

## Alternativas consideradas

1. **Copiar o roteiro inteiro em cada ferramenta.** Descartada: quatro cópias divergem, e mudança de mecanismo (como a do Gemini) exigiria reescrever conteúdo.
2. **Só `AGENTS.md` com gatilho em linguagem natural, sem comandos nativos.** Descartada como solução única porque não aparece no menu `/` e depende do modelo reconhecer o gatilho. Mantida como reserva.
3. **Commitar todas as skills em `.claude/skills` e `.agents/skills` do repo.** Descartada: só funcionariam dentro de `apps/` e duplicariam conteúdo no repo.
4. **Publicar as ~100 skills encontradas.** Descartada a pedido do usuário master: ruído para o iniciante, licenças de terceiros e skills de domínio privado.
5. **Repo privado separado para a central.** Descartada: duas fontes para manter. `_privadas/` gitignored resolve com uma.

## Consequências

- **Positivas:**
  - o iniciante tem um comando de entrada;
  - Codex e Gemini passam a ler o protocolo;
  - as skills do usuário master têm uma fonte única e versionada.
- **Negativas / custo:**
  - 4 conjuntos de arquivos finos por comando;
  - o `.gitignore` da raiz passa a ignorar pastas de primeiro nível novas;
  - a inversão da fonte canônica das skills exige uma migração cuidadosa.
- **Riscos e mitigação:** ver §6 da spec.
- **Como saberemos que deu certo:**
  - clone limpo + `/comecar` no Claude Code chega à etapa 1;
  - `check-harness.mjs` reprova os canários (link para pasta ignorada, termo privado em skill pública);
  - o amigo do usuário master sai com um PRD.
- **Revisão em:** após o primeiro iniciante real completar o onboarding, ou se alguma das 4 ferramentas mudar o mecanismo de comandos.
