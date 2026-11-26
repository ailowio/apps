# Ponte FullCycle ↔ IA Generativa 4.0

> Mapa operacional para **projetos futuros** e apps existentes.  
> FullCycle = regras em `practices/` (já destilado).  
> IA Generativa = fonte em [`../metodologias/ia-generativa-40/`](../metodologias/ia-generativa-40/SOURCE.md) (**ainda não** é regra citável até destilar).

| Curso | LMS | Onde no harness | Papel |
|-------|-----|-----------------|-------|
| **FullCycle — Eng. de Software 4.0** | `id=43` | `modules/`, `auloes/`, `practices/` | Como **entregar e governar** software |
| **IA Generativa 4.0** | `id=42` | `metodologias/ia-generativa-40/` | Como **construir sobre modelos** (prompt→RAG→MCP→n8n→agentes) |

Rastreabilidade FullCycle: [`rastreabilidade-curso.md`](rastreabilidade-curso.md).  
Pack IA Gen: [`../metodologias/ia-generativa-40/MANIFEST.md`](../metodologias/ia-generativa-40/MANIFEST.md).

---

## 1. Uma frase por eixo

| Eixo | FullCycle responde | IA Generativa responde | Juntos |
|------|--------------------|------------------------|--------|
| Produto | O que entregar, fatiar, DoD | O que o modelo faz vs o que o sistema faz | Escopo de feature **com** custo de token / alucinação |
| Código | Clean Code, SOLID, testes | Prompt, API LLM, notebooks/Colab → serviço | LLM atrás de **porta** testável, não “só no chat” |
| Dados | Migrations, RLS, contratos | Embeddings, índice, retrieve, lake/ETL | Contexto recuperado = **dado de negócio** (AUD/SEC) |
| Integração | OpenAPI, filas, idempotência | Webhook vs pull, n8n, MCP | Automação com **evidência** e dono (AUD-3/4) |
| Agente / IA | IA como assistente de *dev* (`IA-*`) | Agentes de *produto* (multiagente, tools) | Dois papéis distintos — não misturar |
| Risco | SEC, threat model, supply chain | Ética UNESCO, segurança de agente, PII no prompt | Threat model cobre **modelo + ferramenta + dado** |
| Operação | CI, deploy, OBS, SLO | Pipelines, custo de API, playground→prod | RED + custo de token + taxa de falha do retrieve |

---

## 2. Mapa módulo ↔ módulo ↔ práticas atuais

Legenda de status na coluna “Práticas”:  
**já** = coberto por regra FullCycle · **ponte** = usar FullCycle + consultar pack · **destilar** = candidato a regra nova (prefixo sugerido)

| IA Gen (fonte) | Temas | FullCycle (já) | Práticas | Próximo passo |
|----------------|-------|----------------|----------|---------------|
| **M1** fundamentos, ética, prompt, APIs/tokens | LLM, few-shot, temperatura, custo, UNESCO | `ia-assistente`, SEC, IA-03/04/17 | **já** IA-* · **destilar** `GEN-prompt` / custo | Ampliar `ai-assistant.md` com tokens/custo/playground |
| **M2 U1–U3** embeddings, IR, RAG | vetor, retrieve, GPT custom ≠ RAG | docs-viva, PERF cache/filas, TEST | **ponte** · **destilar** `RAG-*` | Prática RAG (chunking, avaliação, PII no índice) |
| **M2 U4** MCP / contexto | tools, contexto de agente no IDE/produto | IA-06/07, ARQ | **ponte** · **destilar** `MCP-*` ou IA-2x | Checklist MCP (escopo de tool, secret, audit log) |
| **M3** n8n, webhooks, APIs, data lake, ETL/ELT | low-code, empurrar vs puxar, governança de dado | OPS, ENV, AUD-3/4, PERF filas | **ponte** · **destilar** `AUTO-*` | Inventário de rotinas n8n = AUD pilar 3 |
| **M4** multiagentes, segurança, integrações | autonomia, responsabilidade, tools externas | SEC, IA-01/11, AUD | **ponte** · **destilar** `AGT-*` | Threat model de agente + human-in-the-loop |
| **Aulões 01–09** | amarra módulos na prática | aulões FullCycle | consultar transcripts | Resumos curtos por aulão (opcional) |
| **Projeto final** | entrega de produto GenAI | projeto A/B FullCycle | PROC + ARQ | Mesmo rigor de tier/DoD do app alvo |

---

## 3. Padrões compostos (receitas para projeto futuro)

Usar estes nomes em ADR/issue. Cada um **exige** regras FullCycle + fonte IA Gen.

### P-RAG — “Responder com a base do produto”
1. FullCycle: contrato (DOC), testes do retrieve (TEST), segredo da API (SEC/ENV), logs sem PII (OBS/IA-04).  
2. IA Gen: M2 ebooks + vídeos RAG (`metodologias/ia-generativa-40/modules/m2/`).  
3. Aceite mínimo: pergunta conhecida → trecho citado; pergunta fora da base → recusa explícita; custo/token medido.

### P-MCP — “Ferramenta com contexto auditável”
1. FullCycle: menor privilégio (SEC), evidência de chamada (AUD), ADR da fronteira (ARQ).  
2. IA Gen: M2 U4 MCP ebook/slides.  
3. Aceite: lista fechada de tools; secret fora do prompt; log `tool + args sanitizados + resultado ok/erro`.

### P-AUTO — “Automação que empurra evento”
1. FullCycle: idempotência/DLQ (PERF), rotina no inventário AUD-3, runbook (OPS).  
2. IA Gen: M3 n8n/webhooks/pipelines.  
3. Aceite: webhook autenticado; retry seguro; dono + alerta se parar.

### P-AGT — “Agente de produto (não de IDE)”
1. FullCycle: humano dono (IA-01/11), threat model (SEC), nunca agente aprova merge (IA-12).  
2. IA Gen: M4 agentes + segurança.  
3. Aceite: escopo de autonomia escrito; ação irreversível só com confirmação humana; trilha AUD.

### P-COST — “Playground → produção”
1. FullCycle: config por env (ENV), feature flag (OPS), métrica (OBS).  
2. IA Gen: M1 APIs/tokens/playground.  
3. Aceite: limite de token/request; temperatura pinada; fallback se provider cair.

---

## 4. Aplicações nos apps já existentes

> Hipóteses de produto — **não** são backlog comprometido. Priorizar só com pedido explícito e tier do app.

### `ailow-cloud` (tier B · ERP PWA)
| Oportunidade | Padrão | FullCycle (já no app) | Fonte IA Gen | Cuidado |
|--------------|--------|------------------------|--------------|---------|
| Assistente de dúvida operacional (“como cancelar venda?”) sobre docs/runbook | P-RAG | OpenAPI, RLS, OBS | M2 RAG | Só docs públicos do tenant; IA-04 |
| Extrair itens de nota/foto → rascunha compra | P-COST + TEST | verify, Zod | M1 API | Oráculo humano; não auto-lançar |
| WhatsApp → webhook → fila de pedido | P-AUTO | AUD-4, PERF | M3 webhook/n8n | Idempotência; LGPD |
| Agente “estoquista” com tools limitadas (consultar SKU) | P-AGT + P-MCP | SEC, withEmpresa | M4 + MCP | Nunca tool de delete sem humano |

### `ailow-pulse` (telemetria MQTT · industrial)
| Oportunidade | Padrão | FullCycle | Fonte IA Gen | Cuidado |
|--------------|--------|-----------|--------------|---------|
| Explicar anomalia de sensor em linguagem natural | P-RAG sobre janela de séries + runbook | OBS, schema MQTT | M2 | Não inventar causa (IA-14) |
| Pipeline: MQTT → lake → feature store leve | P-AUTO | ENV/OPS no deploy VPS | M3 lake/ETL | Separar de n8n no SGI (já na arquitetura) |
| Alerta narrado (Slack/e-mail) com contexto | P-COST | runbook | M1 prompt | Sanitizar tópicos/IDs |

### `ailow-index` (tier A · site estático)
| Oportunidade | Padrão | FullCycle | Fonte IA Gen | Cuidado |
|--------------|--------|-----------|--------------|---------|
| Gerar rascunho de PR do changelog `/pedro` | IA-* (assistente de *dev*) | ADR 002, gates de conteúdo | M1 prompt | Humano confirma; blocklist |
| Busca semântica no portfólio (opcional futuro) | P-RAG | zero third-party até toque | M2 | Índice só de conteúdo já público |
| **Evitar** chatbot genérico na home sem política | — | DOC/SEC site | ética M1 | Tier A: sem PII, sem form |

### `sgi-copel` (fora de `D:\apps`, tier B sugerido · adoção)
| Oportunidade | Padrão | FullCycle (já forte) | Fonte IA Gen | Cuidado |
|--------------|--------|----------------------|--------------|---------|
| Copiloto de módulo v2 (explicar tela / sugerir preenchimento) | P-MCP + IA-06 | AGENTS.md, skills | MCP M2 | Nunca service_role; tenant |
| Busca em docs internos / procedimentos | P-RAG | docs/modulos | M2 | Índice sem dado financeiro cru |
| Conciliar texto de boleto/e-mail → pendência | P-COST + TEST | financeiro-v2 testado | M1/M3 | Oráculo + auditoria |
| n8n já usado no ecossistema | P-AUTO | AUD inventário rotinas | M3 | Toda rotina no inventário AUD-3 |
| Agente que “fecha” NF ou cobrança | **evitar** ou P-AGT estrito | SEC/AUD | M4 segurança | Ação irreversível = humano |

### Harness / agentes Cursor (meta)
| Oportunidade | Padrão | Notas |
|--------------|--------|-------|
| Sessão de feature GenAI | gate PROTOCOLO + esta ponte | Ler pack só nos módulos citados |
| Destilar regra nova | MC + ARQ-08 | Fonte = path no pack; ID novo; CHANGELOG |
| Skill de extração | `extrair-metodologia-curso` | Destino padrão: `metodologias/` |

---

## 5. Matriz rápida: quando abrir qual pasta

| Você vai… | Abra primeiro | Depois |
|-----------|---------------|--------|
| Escrever teste/CI/deploy/RLS | `practices/` (FullCycle) | — |
| Prompt / assistente de código | `practices/ai-assistant.md` | FullCycle `modules/m1/ia-*` |
| RAG / embedding / retrieve | **esta ponte** §P-RAG | `metodologias/ia-generativa-40/modules/m2/` |
| MCP / tools de agente | §P-MCP | pack M2 U4 + IA-04/06 |
| n8n / webhook / lake | §P-AUTO + `auditoria-governanca.md` | pack M3 |
| Multiagente de produto | §P-AGT + SEC | pack M4 |
| Decisão estrutural GenAI no app | ADR (`templates/adr.md`) | citar ponte + paths do pack |

---

## 6. Backlog de destilação (para o harness evoluir)

Ordem sugerida (maior alavancagem nos apps Ailow/SGI):

| # | Entrega | Origem pack | Amarrar a |
|---|---------|-------------|-----------|
| 1 | Ampliar `IA-*` (tokens, playground, custo, temperatura em prod) | M1 | ailow-cloud / SGI |
| 2 | Nova prática `RAG-*` (ou seção em architecture + IA) | M2 | cloud docs, SGI docs |
| 3 | Checklist MCP / tools (template) | M2 U4 | Cursor + agentes produto |
| 4 | `AUTO-*` ou extensão AUD-3 para n8n/webhooks | M3 | pulse, SGI, cloud WhatsApp |
| 5 | `AGT-*` segurança de agente de produto | M4 | só com caso real |
| 6 | Glossário GenAI (embedding, chunk, retrieve, hallucinação) | M1–M2 | `glossary.md` |

Regra: **não** promover pack → `practices/` sem (a) ID, (b) força/tier, (c) path de fonte, (d) app ou cenário de uso, (e) CHANGELOG/MC.

---

## 7. Anti-padrões da ponte

| Evitar | Por quê |
|--------|---------|
| Copiar ebook inteiro para `practices/` | Viola “pack ≠ regra”; incha o gate |
| Tratar agente de IDE e agente de produto como a mesma coisa | IA-* é *dev*; AGT é *runtime* |
| RAG sem teste de recusa / citação | Alucinação vira feature |
| n8n fora do inventário AUD | “Rotina fantasma” |
| Índice vetorial com PII sem base legal | SEC + LGPD |
| Destilar os 4 módulos de uma vez | Sem app âncora = regra morta |

---

## 8. Manutenção

- Dono: Pedro (harness).  
- Atualizar esta ponte quando: (1) destilar regra nova, (2) novo app em `D:\apps`, (3) re-inventário do pack `id=42`.  
- Revisar junto com ADR-001 (metodologias) e `metodologias/INDEX.md`.
