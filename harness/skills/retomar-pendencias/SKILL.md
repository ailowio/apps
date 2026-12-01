---
name: retomar-pendencias
description: >-
  Retoma trabalho interrompido no repositório atual varrendo chats recentes do
  Cursor (agent-transcripts) e do Claude Code (~/.claude/projects), monta uma
  lista de sessões provavelmente incompletas e, após o usuário validar, devolve
  prompts coláveis no chat para reiniciar cada pendência. Use sempre que o
  usuário disser segunda-feira, retomar, retomada, pendências da sexta, chats
  interrompidos, recuperar sessão, Monday resume, work interrupted, ou pedir
  para achar o que ficou pela metade no Cursor/Claude Code/Cloud Code — mesmo
  sem citar o nome da skill.
---

# Retomar pendências

Skill **global**. Escopo: **apenas o repo do cwd/workspace atual**.

## Objetivo

Na volta (ex.: segunda após viagem), inventariar sessões recentes que parecem
interrompidas e gerar **prompts coláveis no chat** para retomar o que o
usuário marcar como válido.

## Defaults (combinados)

| Parâmetro | Default |
|---|---|
| Escopo | repo atual |
| Janela | últimos **3** dias |
| Filtro | candidatos **likely_incomplete**; usuário valida |
| Saída | **só no chat** (lista + 1 prompt colável por item) |

Overrides aceitos no pedido: `--days N`, incluir tudo (`--all`), outro path de repo.

## Pipeline (obrigatório)

### 1) Inventário determinístico

Rodar o script (Windows: `py -3`):

```bash
py -3 "%USERPROFILE%\.cursor\skills\retomar-pendencias\scripts\inventory_sessions.py" --repo "<REPO_ROOT>" --days 3
```

- JSON no **stdout** (fonte da verdade).
- Tabela humana no **stderr**.
- Se o host for Claude Code e o path Cursor não existir, usar o espelho:
  `%USERPROFILE%\.claude\skills\retomar-pendencias\scripts\inventory_sessions.py`

Não inventar sessões: só o que o script retornar.

### 2) Apresentar lista e PARAR

Mostrar candidatos numerados, compactos:

1. `[n] fonte | score | data | título`
2. 1 linha do último user / último assistant
3. sinais (ex.: `assistant_asking`, `pending_language`)

Perguntar: **quais números são válidos para retomar?**  
Não gerar prompts antes da validação explícita (números, “todos”, “só o 2 e 3”).

### 3) Após validação → prompts coláveis

Para cada item validado, ler o transcript/`path` do JSON **só o necessário**
(título, últimas trocas úteis, caminhos citados) e emitir no chat:

```markdown
### Retomada N — <título curto>
**Fonte:** cursor | claude-code · **sessão:** <id curto>
**Onde parou:** <1–3 frases factuais>
**Próximo passo:** <ação concreta>

```text
<PROMPT COLÁVEL>
```
```

O prompt colável deve:

- Funcionar numa **sessão nova** (sem depender do histórico antigo)
- Nomear o repo e paths relevantes
- Declarar o objetivo restante e o estado conhecido
- Pedir confirmação só quando houver risco (créditos, delete, push)
- Ser autocontido (copiar/colar direto)

### 4) Não fazer

- Não criar arquivos no repo (sem `.resume/`, sem `PROMPT-*.md`) salvo pedido explícito
- Não retomar/executar as pendências nesta conversa a menos que o usuário peça
- Não misturar outros repositórios
- Não gastar créditos pagos sem OK

## Heurística (o script já aplica)

Sinais de incompleto: pergunta/aguardando confirmação, linguagem de pendência,
ausência de fechamento. Sinais de done reduzem score (`fechei`, `concluído`, …).
O usuário é a autoridade final na validação.

## Smoke rápido

```bash
py -3 "%USERPROFILE%\.cursor\skills\retomar-pendencias\scripts\inventory_sessions.py" --repo "%CD%" --days 3 --quiet
```

Esperado: JSON com `candidates[]`, `cursor_project_dir` e/ou `claude_project_dir`.
