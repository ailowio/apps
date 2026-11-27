---
name: prompt-structuring
description: Use esta skill quando o usuário colar uma transcrição bruta de áudio — Telegram voice note, WhatsApp áudio, Whisper ou qualquer voz-para-texto — e quiser transformá-la num prompt estruturado pronto para enviar a qualquer LLM. Ativa com frases como "estrutura isso", "monta um prompt com essa transcrição", "organiza essa fala pra eu mandar pro Claude", "isso aqui é uma transcrição", "limpa isso e faz um prompt", "pega essa fala e estrutura". Também ativa automaticamente quando o texto colado tem marcas claras de fala humana — repetições, "né", "certo", circunlóquios, autocorreções no meio — e o objetivo é criar um prompt para enviar adiante, não responder diretamente. Não use esta skill quando o usuário quer uma resposta à pergunta que está fazendo; use apenas quando ele quer um prompt estruturado como produto final.
---

# Prompt Structuring

## Propósito

Transformar transcrições brutas de áudio em prompts estruturados, enxutos e prontos para qualquer LLM — preservando 100% da intenção, removendo ruído de fala e explicitando o que estava implícito.

A skill **não responde** à demanda. Ela estrutura o prompt para que outro LLM (ou a próxima conversa) responda. Se começar a resolver o problema em vez de estruturar, ela falhou.

## Inputs

- **Obrigatório**: transcrição bruta colada diretamente
- **Opcional**: indicação de destino ("vai pro Claude Code", "pro GPT-4o", "pro Gemini") — afeta o nível de formalidade do output

## Workflow (executar na ordem)

### Etapa 1 — Limpeza

Remover muletas de fala, repetições literais e redundância — sem remover conteúdo.

**Remove**: "né", "certo", "tipo assim", "é isso", "então", "bom", "ah", "ã", repetições de frase inteira, autocorreções do tipo "na verdade esquece isso"

**Preserva integralmente**: quantidades, nomes próprios, números, nuances, condicionais, qualquer dado factual — mesmo que dito de forma desorganizada

A distinção importante: cortar ruído ≠ resumir. Se a fala menciona "3 pedidos, sendo 2 urgentes e 1 normal", os três entram. Fiel ao conteúdo, impiedoso com o ruído.

---

### Etapa 2 — Classificação de tipo

Identificar a intenção dominante e classificar:

| Sinal na fala | Tipo |
|---|---|
| "como funciona", "me explica o fluxo", "qual é a lógica" | Mapeamento |
| "por que isso acontece", "qual o problema", "o que está errado" | Análise |
| "como resolver", "o que eu faço", "qual o próximo passo" | Solução |
| "qual é melhor", "A ou B", "me ajuda a decidir" | Decisão |
| "estou pensando certo", "me provoca", "desafia minha hipótese" | Provocação |
| "como montar do zero", "desenha isso", "cria a estrutura" | Design |

Se houver mais de uma intenção, marcar principal + secundário (ex: `Análise + Decisão`).

**Sobre confirmar antes de prosseguir**: a classificação automática é o elo mais frágil — fala humana mistura intenções. O comportamento padrão é:
- Se o sinal for claro e inequívoco → prosseguir diretamente, declarando a premissa no output
- Se houver ambiguidade (dois tipos com força similar) → apresentar a classificação com 1-2 linhas de evidência da fala e aguardar confirmação antes de entregar o prompt final

---

### Etapa 3 — Extração de campos

Varrer o texto limpo e preencher os campos do formato de saída. Regra crítica:

- **Fato declarado** → entra no campo correspondente
- **Campo sem informação** → `[não informado]` — nunca inventar, nunca inferir além do que foi dito
- **Dado dito indiretamente** → vai para Etapa 4

---

### Etapa 4 — Explicitação de implícitos

Premissas e restrições ditas indiretamente viram texto explícito no campo `[RESTRIÇÕES/PREMISSAS]`:

- "os pedidos são recorrentes a cada 15 dias" → `Operação tem ritmo recorrente — mudanças não podem interromper esse ciclo`
- "não posso mudar o ERP agora" → `Restrição de sistema: ERP atual é imutável no curto prazo`
- "o cliente é muito sensível a preço" → `Decisão de preço tem impacto direto na retenção do cliente`

O objetivo é que a LLM seguinte não precise inferir — o que era subentendido vira explícito.

---

### Etapa 5 — Detecção de contexto já documentado

Se a transcrição mencionar um projeto, empresa ou domínio que já tem uma skill de contexto instalada (ex.: uma skill `<projeto>-context`, ou o `CLAUDE.md`/`AGENTS.md` do app):

- **Não re-descrever** o projeto no prompt — o contexto estrutural já existe como skill ou arquivo separado
- No campo `[CONTEXTO]`, incluir a referência: `Ver: <nome-da-skill-de-contexto>`
- Descrever apenas a situação específica da fala (o que é novo, o que muda, o que é particular deste prompt)

Isso evita replicar contexto que a LLM já terá disponível via skill — e economiza tokens significativos.

---

### Etapa 6 — Montagem

Montar o output no formato padrão. Omitir campos não-aplicáveis — não preencher com enchimento. `[ESCOPO]` e `[INDICADORES DE SUCESSO]` são opcionais; incluir só se houver informação real da fala.

### Etapa 7 — Persistência em prompts-history

Após montar o prompt, salvar o arquivo em `prompts-history/` dentro da pasta da skill (ex.: `~/.claude/skills/prompt-structuring/prompts-history/`). Essa pasta é pessoal: não a publique nem a copie para a central de skills.

**Nome do arquivo**: `YYYY-MM-DD_HHMM_TIPO_assunto.md`
- Data e hora locais no momento da geração (ex: `2026-06-10_1430`)
- TIPO = classificação principal em minúsculas, sem acento, sem espaço (ex: `analise`, `solucao`, `decisao`, `mapeamento`, `provocacao`, `design`)
- ASSUNTO = slug de 2 a 4 palavras extraído do campo `[META]` — minúsculas, sem acento, palavras separadas por hífen; remover artigos, preposições e verbos auxiliares; preservar substantivos e adjetivos que identificam o tema
- Exemplo completo: `2026-06-10_1430_analise_gargalo-pcp-grafico.md`

**Conteúdo do arquivo**: o prompt estruturado completo, precedido de um cabeçalho mínimo:

```
---
data: YYYY-MM-DD HH:MM
tipo: <classificação completa, ex: Análise + Decisão>
---

[META]
...restante do prompt...
```

Salvar o arquivo **antes** de exibir o output ao usuário — se a escrita falhar por qualquer motivo, exibir o output normalmente e avisar que a persistência não ocorreu (nunca bloquear a entrega do prompt por falha de I/O).

## Formato de output

```
[META]
<o que você quer da LLM, em 1 frase — verbo de ação + entregável específico>

[TIPO]
<classificação principal> [+ <secundária se houver>]

[CONTEXTO]
<3-5 linhas: o que é, por que agora, qual o pano de fundo>
[Ver: <skill-de-contexto> — quando aplicável]

[SITUAÇÃO ATUAL]
- <bullet do estado atual das coisas>
- <bullet 2>
- ...

[PROBLEMA/QUESTÃO]
<o que precisa ser resolvido ou respondido — direto, sem rodeios>

[RESTRIÇÕES/PREMISSAS]
- <o que não pode mudar>
- <o que se assume como verdade>
- <implícitos agora explicitados>

[ESCOPO] (omitir se não aplicável)
Dentro: <...>
Fora: <...>

[INDICADORES DE SUCESSO] (omitir se não aplicável)
- <como saber que funcionou>
```

## Regras de conduta (invioláveis)

1. **Não inventa.** Lacuna vira `[não informado]` — nunca preencher com suposição ou inferência não ancorada na fala.
2. **Não resolve.** A skill estrutura o prompt; a LLM seguinte responde. Se começar a resolver, parar e reestruturar.
3. **Não resume a ponto de perder dado.** Quantidades, nomes, números e nuances são preservados integralmente.
4. **Não troca o tipo.** Se o usuário pediu "me provoca", entregar Provocação — não Mapeamento porque parece mais seguro.
5. **Não acrescenta preâmbulo.** O output começa direto no `[META]` — sem "aqui está seu prompt estruturado" ou frases de abertura.

## Edge cases

- **Múltiplos assuntos misturados**: se houver dois prompts distintos embutidos, perguntar qual priorizar — ou entregar dois blocos separados se forem curtos e claramente delimitáveis.
- **Correção total na fala** ("esquece tudo, na verdade quero X"): descartar o bloco anterior, usar apenas X.
- **Meta-instrução embedded** ("isso vai pro Claude", "usa o contexto do projeto X"): capturar como diretiva de destino/contexto, não como conteúdo do prompt.
- **Dado numérico ambíguo** ("uns 3 a 4 pedidos"): preservar a ambiguidade — `3-4 pedidos (estimativa)`.
- **Erro de STT** (palavra deformada pelo reconhecimento): fazer a correção óbvia; quando incerto, preservar e marcar `[transcrição incerta: "palavra"]`.
- **Transcrição em inglês ou mista**: manter o idioma dominante da fala; se o destino for LLM em inglês, adaptar — declarar a mudança de idioma.
