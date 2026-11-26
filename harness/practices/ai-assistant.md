# 12 · IA no desenvolvimento (`IA`)

**Fontes:** `modules/m1/ia-assistente.md`, `ia-aprofundamento.md`, `ia-taulli-slides.md`, `modules/m2/testes-ia-conteudo.md`, `quality-gates.md` §5, `modules/m3/performance-incidentes.md`, `modules/m4/docs-ia.md`, `auloes/03` (onde a IA ajuda/atrapalha, contexto, contraditório, "Edna" reviewer), `auloes/07` (OpenCode, plano de infra).

> **Curso irmão (ainda não destilado em IDs):** IA Generativa 4.0 — RAG, MCP, n8n, multiagentes de *produto*. Para feature GenAI no app, use a ponte [`../reference/ponte-fullcycle-ia-generativa.md`](../reference/ponte-fullcycle-ia-generativa.md) (não confundir agente de IDE / `IA-*` com agente de runtime).

## Por quê

- LLM **prevê o próximo token**; não consulta banco de fatos nem executa o código que escreve. Daí: código convincente, funções inexistentes, respostas diferentes ao refazer a pergunta. Só "sabe" o que está na **janela de contexto**.
- Metáfora do curso: *estagiário ultrarrápido que leu a internet e não conhece seu negócio* — excelente rascunho, exige revisão técnica rigorosa.
- Temperatura baixa = repetível, **não** = correto ("erro determinístico continua erro").
- **A IA substitui parte da digitação, não a Engenharia.** Decidir o que construir, como dividir, quais riscos aceitar e quando dizer não continua humano.
- Taulli (via curso): IA como "nova camada de abstração"; níveis de autonomia de Quinn Slack (0 manual → 1 completamento → 2 criação sob supervisão → 3 tarefas compostas supervisionadas → 4 proativo → 5 autônomo). **O harness opera no nível 2–3: sempre com revisão humana.**

## Regras

| ID | Força | Regra | Tier |
|----|-------|-------|------|
| IA-01 | OBRIGATÓRIO | **Humano tem a propriedade** do merge, da segurança e das decisões. Revisão humana de todo código gerado que vai para produção. | S |
| IA-02 | OBRIGATÓRIO | **Se você não consegue explicar a linha, ela não entra.** (Checklist: explica linha a linha? complexidade adequada, O(n) vs O(n²)? segue o padrão do projeto? parece copiado com licença incompatível?) | A |
| IA-03 | OBRIGATÓRIO | **Prompt estruturado** com Papel · Contexto · Tarefa · Restrições · Formato (ver template). Prompt vago produz resposta genérica; o que falta, o modelo **adivinha** — e adivinhar é onde nascem alucinações. | A |
| IA-04 | OBRIGATÓRIO | **Nunca enviar** chaves, senhas, tokens, PII, `.env` inteiro ou código proprietário crítico a serviço sem contrato de retenção/uso (Enterprise/zero-retention). **Sanitize antes de colar**: placeholders no lugar de valores reais. | S |
| IA-05 | OBRIGATÓRIO | **Validar dependências e APIs** sugeridas na documentação oficial **na versão do projeto**: IA inventa métodos e pacotes (dependências fantasmas) e sugere versões antigas. | S |
| IA-06 | OBRIGATÓRIO | **Regras do projeto em arquivo de contexto versionado** (`CLAUDE.md`/`AGENTS.md`/`.cursorrules`): verificáveis ("não use `any`"), revisadas em PR e mantidas. Regra desatualizada faz o time corrigir o assistente em vez de usá-lo. Template: [`../templates/app-CLAUDE.md`](../templates/app-CLAUDE.md). | A |
| IA-07 | OBRIGATÓRIO | **Ciclo:** (1) contexto (interfaces, entidades, testes) → (2) rascunho focado em **uma** mudança → (3) verificação contra testes, padrão do projeto e sua compreensão. | A |
| IA-08 | OBRIGATÓRIO | **Testes gerados são auditados** por quem vai manter: oráculo calculado à mão (anti-tautologia), edge cases reais; **mutação manual** (`<`→`<=`) prova que a suíte reage. | A |
| IA-09 | OBRIGATÓRIO | **IA nunca "conserta" teste mudando a expectativa.** Refatoração preserva comportamento; mudar teste muda contrato ⇒ decisão humana. | A |
| IA-10 | OBRIGATÓRIO | Legado: **explicar antes de reescrever** (confirme o entendimento) → testes de caracterização → só então a mudança estrutural com "todos os testes devem continuar passando". | A |
| IA-11 | OBRIGATÓRIO | **Decisão arquitetural não é delegável.** Dê **contexto, equipe, prazo e restrições** e **peça alternativas e contraponto — não "a melhor"**. A escolha é sua (baseada em experiência/contexto) e vira ADR. Se a IA "decide por você", é sinal de que você não avaliou: estude o ponto. | A |
| IA-12 | OBRIGATÓRIO | **IA em PR comenta, não aprova** (CI-12). O processo documenta a separação. | A |
| IA-13 | OBRIGATÓRIO | **Documentação por IA: a IA redige, o código prova.** Insumos restritos (router, schemas, testes); instrução "use apenas o que está nos arquivos; liste dúvidas". Auditar alegações sem fonte. | A |
| IA-14 | OBRIGATÓRIO | **Diagnóstico com IA:** sintoma estruturado (o quê/desde quando/onde/o que mudou) + logs **sanitizados e recortados** (janela, severidade, request_id) + separar **fato × hipótese × teste**. Correlação não é causa. | A |
| IA-15 | OBRIGATÓRIO | **Mensagem de commit/PR gerada**: revisar o *porquê* — o modelo descreve o *quê*. | A |
| IA-16 | OBRIGATÓRIO | **Licenças/direitos:** código de produção passa por verificação de licença do fornecedor/plataforma; trecho longo e específico merece busca do texto exato. | B |
| IA-17 | RECOMENDADO | Temperatura **baixa** para código/correção; **alta** só para brainstorm de alternativas. | S |
| IA-18 | RECOMENDADO | Política escrita (3 linhas) do que pode/não pode ir para assistentes. Manter com o tier do app. | A |
| IA-19 | RECOMENDADO | **Pós-incidente assistido:** IA monta linha do tempo e perguntas não respondidas; humano valida cronologia e causas (a IA pode inverter eventos e inventar causa sem log). | B |
| IA-20 | EVITAR | **Over-engineering por IA**: dar à IA o prazo/equipe/complexidade aceitável; recusar "solução bonita e impossível". | A |

## Como fazer

### Anatomia do prompt (5 partes)
**Papel** (calibra nível de detalhe, não substitui contexto) · **Contexto** (stack+versões, arquivos, decisões já tomadas, o que já tentou) · **Tarefa** (verbo imperativo, uma frase) · **Restrições** (libs proibidas, padrões, limites) · **Formato** (um arquivo por bloco; lista de riscos com severidade).

Técnicas: **few-shot** (1–2 exemplos de entrada/saída — padroniza nome de teste, commit, DTO) · **passo a passo** (listar etapas e casos de borda antes do código) · peça **justificativa de decisões** ("para cada validação, qual risco ela evita?"), não "raciocínio como prova".

### Onde a IA ajuda × atrapalha
| Ajuda | Atrapalha |
|-------|-----------|
| Explicar código/erro; stack trace + trecho + versões do runtime | **Decidir** (arquitetura/padrão) |
| Rascunho de testes e edge cases; simular 503/timeout | Inventar APIs que não existem; sugerir versão antiga |
| Modernizar sintaxe (callback→async/await; JS→TS) | Aceitar sem entender → débito invisível |
| Commit convencional, OpenAPI/Mermaid a partir do diff | Preencher lacunas de doc com o sistema "plausível" |
| Scripts YAML de pipeline, boilerplate | Aprovar PR sozinha |
| Plano de infra / provisionamento (acelera muito; lógica, latência e segurança seguem as mesmas) | Superengenharia sem restrições de prazo/equipe |

### Contexto sobre restrição
"Eu tenho 2 pessoas, 3 semanas, e preciso de X" produz outra arquitetura que "faça um sistema de X". Peça alternativas por critério (performance? comunidade? simplicidade?) e decida.

### Ferramentas (panorama do curso)
Copilot (inline na IDE) · Cursor e IDEs nativas de IA (contexto do repo, refatoração multi-arquivo, `@Codebase`) · CodeWhisperer (AWS) · Tabnine (privacidade/on-prem) · ChatGPT/Claude (planejamento, contexto longo) · agentes de terminal (OpenCode, Claude Code). Revisor "de sintaxe" em legado vs revisor semântico em código novo é uma escolha legítima de política.

### Regras de sessão (agente) — resumo operacional
Ver PROTOCOLO §6 e [`../checklists/sessao-ia.md`](../checklists/sessao-ia.md): gate de leitura → test-first → mudança mínima → verificar deps → segredos fora → ações irreversíveis só com pedido → relatar com honestidade → handoff.

## Anti-padrões
- Copiar-e-colar sem entender; "a IA disse que está ok".
- `.env` inteiro no chat; log de produção sem sanitizar.
- IA aprovando PR; IA mudando o teste para ficar verde.
- Doc/OpenAPI gerada "do nada" sem prova.
- Arquivo de regras da IA desatualizado.

## Checklist rápido
- [ ] Prompt com papel/contexto/tarefa/restrições/formato?
- [ ] Algo sensível no prompt? Sanitizei?
- [ ] Verifiquei libs/métodos na doc oficial da versão?
- [ ] Entendo cada linha? Testes auditados (tautologia, mutação)?
- [ ] Decisão estrutural tomada por mim, com alternativas, registrada em ADR?
