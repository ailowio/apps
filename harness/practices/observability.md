# 09 · Observabilidade, SLI/SLO e alertas (`OBS`)

**Fontes:** `modules/m3/logs-metricas.md`, `performance-incidentes.md`, `auloes/06–07` (Sentry, erros normais vs desconhecidos), `modules/m4/latencia-cache.md` (percentis).

## Por quê

- **Monitoramento** responde perguntas *conhecidas* (CPU alta, erro >1%, fila >1000). **Observabilidade** responde as que você **não previu** ("por que clientes de uma região têm timeout só às quintas?") — exige telemetria rica **sem** precisar subir código novo no meio do incidente.
- Painel todo verde prova apenas que as falhas **previstas** não ocorreram.
- "Estourar exceção é normal; anormal é **desconhecer de onde vem e por quê**" (aulão 06).

## Regras

| ID | Força | Regra | Tier |
|----|-------|-------|------|
| OBS-01 | OBRIGATÓRIO | **Logs estruturados (JSON)** no **stdout**, uma linha por evento, com campos pesquisáveis. Coleta/rotação é da plataforma. | A |
| OBS-02 | OBRIGATÓRIO | **`request_id`** gerado na borda, propagado por cabeçalho e presente **em toda** linha de log do fluxo (e entre serviços). | A |
| OBS-03 | OBRIGATÓRIO | **Níveis com critério:** `DEBUG` diagnóstico · `INFO` marcos · `WARNING` desvio contornado · `ERROR` **só** falha que exige intervenção humana. Se tudo é ERROR, nada é prioridade. | A |
| OBS-04 | OBRIGATÓRIO | **Nunca** logar segredo, token, senha, PII (CPF, e-mail completo, cartão). | S |
| OBS-05 | OBRIGATÓRIO | Métricas dos 3 tipos: **contador** (só sobe), **gauge** (sobe/desce), **histograma** (latência). | B |
| OBS-06 | OBRIGATÓRIO | Serviços de requisição: método **RED** (Rate, Errors, Duration). Recursos de infra: método **USE** (Utilization, Saturation, Errors). | B |
| OBS-07 | OBRIGATÓRIO | **Latência por percentil** (p50/p95/p99), **nunca média**. Média de 200 ms esconde 5% dos usuários >3 s. | B |
| OBS-08 | OBRIGATÓRIO | **Baixa cardinalidade** nos rótulos de métrica (rota, método, status). **Nunca** `user_id`/`request_id` como label — vai para log/trace. | B |
| OBS-09 | RECOMENDADO | **Traces com OpenTelemetry** (padrão aberto, independente de fornecedor); auto-instrumentação para HTTP/DB + **spans manuais** para operações de negócio. | B |
| OBS-10 | OBRIGATÓRIO | Definir **SLI** (experiência real), **SLO** (meta + janela) e **error budget** para os endpoints críticos. | B |
| OBS-11 | OBRIGATÓRIO | **Alertas acionáveis** baseados em SLO/queima de budget; alerta sem ação é removido. | B |
| OBS-12 | RECOMENDADO | **Rastreamento de erros** (ex.: Sentry) desde cedo — barato e mostra origem da exceção. | A |
| OBS-13 | OBRIGATÓRIO | Todo release mudou algo observável ⇒ deve ser possível, **em produção**, dizer se funciona (dashboard/consulta/log). | A |
| OBS-14 | RECOMENDADO | Instrumentar o que importa para os SLOs, **não tudo**. | B |

## Como fazer

### Log estruturado
```python
def registrar(evento: str, **campos):
    sys.stdout.write(json.dumps({"ts": time.time(), "evento": evento, **campos}, ensure_ascii=False) + "\n")
registrar("pedido_recebido", request_id=rid, usuario_id=42, valor=189.90)
registrar("gateway_timeout", request_id=rid, gateway="cartao", tentativa=2)
```
(`usuario_id` em **log** é ok; em **label de métrica** não.)

### SLI / SLO / budget — exemplo e conta
- **SLI:** proporção de checkouts com sucesso em < 800 ms.
- **SLO:** 99,5% em janela móvel de 30 dias.
- **Budget:** 0,5%. Com 1.000.000 req/mês → **5.000** falhas permitidas (SLO 99,9% → 1.000). 3.000 falhas sob 99,5% = **60%** consumido, restam 2.000.
- Budget queimando rápido ⇒ reduzir ritmo de mudanças e focar estabilidade; sobrando ⇒ margem para risco. Transforma "o sistema está instável" em decisão objetiva, pactuada **antes** do incidente. Template: [`../templates/slo.md`](../templates/slo.md)

### Sintoma bem descrito (4 dimensões)
**O que** está errado · **desde quando** · **onde** (serviço/rota/região) · **o que mudou**. Ex.: "p95 de `/checkout` de 300 ms → 2,4 s desde 14h10, só região Sul, após deploy 2.7.1". Dado ao humano ou à IA, é o insumo do diagnóstico.

### Quem usa o quê
| Pergunta | Pilar |
|----------|-------|
| "Quantos / quão rápido / alerta?" | **Métricas** (baratas, agregadas) |
| "O que aconteceu naquele pedido?" | **Logs** (+ `request_id`) |
| "Onde o tempo foi gasto entre serviços?" | **Traces** |

Profiler de CPU **não** vê espera por I/O (banco/rede) — para isso, tracing (PERF-09).

### Instrumentação mínima por app (tier A → B)
A: logs JSON + `request_id` + erro com origem (Sentry) + `/health`. B: + contador/histograma RED + SLO do endpoint crítico + alerta + trace OTel.

## Anti-padrões
- `print`/texto livre ("Erro ao processar pedido").
- Média como indicador de latência.
- Alerta que dispara toda hora (será ignorado).
- Dashboard cheio e ninguém sabe qual pergunta ele responde.
- Cardinalidade explosiva por label dinâmico.

## Checklist rápido
- [ ] JSON no stdout, `request_id` em tudo, sem PII?
- [ ] p95/p99 (não média)? labels de baixa cardinalidade?
- [ ] SLI/SLO/budget do endpoint crítico (B)?
- [ ] Alerta → ação clara (runbook)?
- [ ] Sei dizer em produção se a mudança funciona?
