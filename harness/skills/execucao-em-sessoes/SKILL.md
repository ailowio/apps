---
name: execucao-em-sessoes
description: >
  Divide um planejamento grande em sessões numeradas encadeadas e executa cada
  sessão com escopo fechado, diário de acompanhamento e prompt de handoff para a
  próxima, gastando o mínimo de contexto para abrir cada sessão. Use SEMPRE quando
  O usuário pedir para fatiar um plano grande, executar "sessão SNN", encadear chats
  sem perder contexto, transformar um plano em várias execuções pausadas, criar
  diário de execução, ou quando o plano for grande demais para um único chat
  (migração, corte de fonte, multi-fase, backfill, worker). Também quando ele
  disser "prompt para a próxima sessão", "portão humano", "só faça a S0X" ou
  "como fizemos no ledger / Conta Azul".
---

# Execução em sessões (plano grande → vários chats)

## Propósito

Transformar um plano grande em **N sessões** (um chat por sessão). O contexto viaja
por **arquivos pequenos e um prompt curto**, não pela memória do modelo.

**Princípio de economia:** abrir uma sessão custa no máximo ~8 mil tokens de leitura
do plano (≈ 30 KB). O que passar disso é lido **sob demanda** (Grep + Read com
`offset`/`limit`), só quando a tarefa pedir. Ler "o plano inteiro" é proibido: o
custo cresce a cada sessão e é relido a cada chamada de ferramenta.

## Quando usar

- Plano com várias fases, riscos de dados ou portões humanos.
- Pedido explícito: fatiar, encadear sessões, handoff, diário.
- Continuar uma cadeia já iniciada (`Sessão SNN de M — …`).

**Não usar** para tarefa de um turno (bug pontual, pergunta, commit isolado).

## Layout dos arquivos (o que existe e quanto pode pesar)

| Arquivo | Conteúdo | Cresce? | Teto |
|---|---|---|---|
| `plano.md` | Contrato de toda sessão · tabela S01…SNN (título, escopo, pronto quando, não fazer, 🚦) · modelo de prompt · **Estado de retomada** (1 bloco) | não (só o estado muda) | ~15 KB |
| `diario/ATUAL.md` | as **3 últimas** entradas do diário | sim, com poda | ~8 KB |
| `diario/ARQUIVO-SXX-SYY.md` | entradas antigas, intactas | só recebe | sem teto, **nunca lido por padrão** |
| PR / docs do app | detalhe técnico (lista de mutações, medições, capturas) | — | — |

Regras:
- O **prompt colável de cada sessão NÃO fica gravado no plano**. O plano guarda só o
  modelo; o prompt da próxima é entregue no chat ao fechar.
- **Estado de retomada** é um bloco único que é **sobrescrito**, nunca acumulado
  (git, ambiente, portão pendente, pendências em aberto).
- Plano legado com diário dentro do mesmo arquivo: ver "Migração" no fim.

## Leitura em camadas (como abrir uma sessão)

1. **Medir antes de ler:** `wc -c plano.md diario/ATUAL.md`. Se o plano passar de
   ~20 KB, aplicar a Migração antes de seguir.
2. **L0 — sempre (≈ 3 KB):** Contrato de toda sessão · a **linha da sessão atual** na
   tabela · **Estado de retomada**. Localizar com Grep nas âncoras (`^## Contrato`,
   `^\| S07 `, `^### Estado de retomada`) e ler com `offset`/`limit`.
3. **L1 — sempre (≈ 2 KB):** a **última entrada** de `diario/ATUAL.md` (números e
   pendências que a sessão herda).
4. **L2 — sob demanda:** entradas antigas do diário (Grep por palavra-chave, ex.:
   `Grep "RN-08" diario/`), PRD (só as seções citadas), ADRs e pesquisas (só os
   arquivos que o escopo tocar). Se faltar contexto no meio da sessão, **ler mais
   então**, citando o motivo; não adiantar leitura "por garantia".

Se a sessão herdada diz algo que o L0/L1 não explica, vale Grep no arquivo
antigo antes de supor.

## Dois modos

### Modo A — Fatiar (antes da S01)

1. Ler o plano de origem (esta é a leitura inteira que se justifica).
2. Cortar em sessões **granulares** (1 entregável verificável; não misturar
   leitura + escrita massiva + UI).
3. Criar `plano.md` (layout acima): Contrato (adaptar o modelo abaixo), tabela de
   sessões com "pronto quando" e "não fazer", portões 🚦, modelo de prompt e
   Estado de retomada inicial. Criar `diario/ATUAL.md` vazio com o template.
4. Entregar no **chat** (não gravar no plano): quantas sessões, onde estão os
   portões e o **prompt da S01**.

### Modo B — Executar sessão (chat com handoff)

1. Abrir pela **leitura em camadas** (L0 + L1). Reconferir o estado real do
   repositório/ambiente (os números do handoff são dicas).
2. Executar **só** o escopo da sessão.
3. Verificar (ver Contrato).
4. **Fechar:** (a) entrada nova no diário (formato curto, abaixo); (b) **poda**: se
   `ATUAL.md` passar de 3 entradas ou ~8 KB, mover as mais antigas para
   `diario/ARQUIVO-…` sem editá-las; (c) **sobrescrever** o Estado de retomada;
   (d) detalhe técnico longo (mutações, medições) vai para a descrição do PR, não
   para o diário.
5. Responder com resumo curto + **prompt da SNN+1** (ou "aguardando portão").

## Contrato de toda sessão (colar no plano, adaptar)

1. **Abrir em camadas:** L0 + L1; o resto sob demanda. Declarar o que foi lido.
2. **Estado real:** medir antes de escrever (SQL, counts, git, portas, etc.).
3. **Proteção:** se grava dados/schema, snapshot/backup **antes**.
4. **Escopo fechado:** não adiantar a próxima sessão; respeitar o "não fazer".
5. **Verificar:** comandos de verificação do domínio, com evidência colada.
6. **Commit/push:** só com autorização explícita do usuário (ou conforme o protocolo
   git já autorizado no handoff).
7. **Fechar:** diário curto + poda + Estado de retomada sobrescrito + prompt da
   próxima (ou portão).
8. **Portões humanos:** o prompt da próxima só vale depois do "ok" do usuário.
9. Identificar a LLM no fim da resposta e na linha do diário.

## Formato da entrada do diário (curto: ≤ 2 KB, ~25 linhas)

```text
### SNN — <título> — <AAAA-MM-DD> — <LLM>
Feito: 3–6 linhas (o que existe agora, não o passo a passo).
Números (antes -> depois): só o que mudou de forma mensurável.
Decisões: o que o usuário precisa confirmar (e onde está o ADR/PR).
Pendências para a próxima: itens acionáveis.
Verificação: comandos e resultado em 1–3 linhas; link do PR/CI.
```

Fora do diário: lista de mutações, tabelas de medição, logs, capturas → PR.
Entrada que passe de 2 KB deve ser enxugada antes de gravar.

## Modelo do prompt de handoff (curto)

```text
Sessão SNN de M — <título> (plano "<nome>").
Plano: <PATH>/plano.md · Diário: <PATH>/diario/ATUAL.md
Abra em camadas (NÃO leia o plano inteiro): Contrato + linha da SNN + Estado de
retomada, e a última entrada do diário. Leia o resto só se precisar.
Skills/regras desta sessão: <lista ou "nenhuma extra">.

Escopo:
1. ...
Pronto quando: <critério objetivo>.
Não fazer: <escopo das próximas>.
Ao terminar: diário curto + poda + Estado de retomada; entregue o prompt da SNN+1
(ou "aguardando portão do usuário").
```

Números de baseline e contexto herdado **não** são repetidos no prompt: estão no
Estado de retomada e na última entrada do diário.

## Como fatiar bem

- Uma sessão = um critério de "pronto quando" testável.
- Separar: backup → medição → escrita de dados → corte de leitura → corte de
  escrita → job/worker → aceite.
- Portões humanos onde há risco irreversível ou decisão de negócio.
- Preferir 8–20 sessões a 3 monolitos; acima de ~25, agregar o que for trivial.

## Migração de um plano legado (diário no mesmo arquivo)

Fazer **numa sessão própria ou no começo da próxima**, em branch/PR separado quando
houver PRs abertos tocando o plano (evita conflito):

1. Criar `diario/ARQUIVO-S00-S<k>.md` com as entradas antigas **intactas** (copiar,
   não resumir) e `diario/ATUAL.md` com as 2–3 últimas.
2. No plano, remover os prompts colados das sessões já passadas e deixar um único
   Estado de retomada (o mais recente; o histórico fica no arquivo).
3. Deixar no plano uma linha apontando: "Diário antigo: diario/ARQUIVO-….md (ler só
   sob demanda)".
4. Conferir `wc -c plano.md` (alvo ≤ 15 KB) e que links/âncoras continuam válidos.

## Regras

- Os arquivos do plano e do diário são a **fonte de contexto** entre chats; não
  depender de transcript.
- Não inventar que uma sessão anterior terminou: ler a última entrada do diário.
- Não executar a SNN+1 no mesmo chat, salvo pedido explícito do usuário.
- Números de baseline são dicas; **sempre reconferir** o estado real.
- Se o vivo andou fora da sessão, anotar no diário ("não restaurar") em vez de
  reverter às cegas.
- Nunca apagar entrada de diário: só mover para o arquivo.

## Edge cases

| Caso | Conduta |
|---|---|
| Diário vazio e pedem S05 | Parar; pedir S01 ou preencher o que falta |
| Portão sem "ok" | Entregar o critério do gate; não liberar a próxima |
| Sessão maior que o contexto | Redividir e atualizar a tabela antes de executar |
| Só leitura pedida | Não gravar; pode registrar no diário se o usuário quiser |
| Plano sem path absoluto | Resolver o path e usar absoluto em todo handoff |
| Plano legado > 20 KB | Migração antes de começar a sessão |
| Handoff do usuário manda "ler o plano inteiro" | Seguir a leitura em camadas e avisar que o plano é grande; ler mais só se faltar contexto |

## Checagens de qualidade

- [ ] `plano.md` ≤ 15 KB e `diario/ATUAL.md` ≤ 8 KB (medidos com `wc -c`)
- [ ] Cada sessão tem "pronto quando" e "não fazer"
- [ ] Entrada do diário ≤ 2 KB, com antes→depois mensurável
- [ ] Estado de retomada **sobrescrito**, não acumulado
- [ ] Prompt da próxima cabe num único copy-paste e **não** manda ler o plano inteiro
- [ ] Nada do diário antigo foi apagado (só movido)

## Armadilhas

- Plano que acumula diário e prompts colados: cresce ~9 KB por sessão e é relido a
  cada chamada. É o principal custo de contexto da cadeia.
- Handoff que repete números e contexto que já estão no diário.
- Agente "prestativo" que fecha 3 sessões num chat e perde o diário.
- Restaurar snapshot antigo porque o vivo "passou à frente".
- Misturar critério de aceite multi-dia (sombra) com implementação na mesma sessão.
