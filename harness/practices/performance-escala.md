# 11 · Performance, escala e consistência (`PERF`)

**Fontes:** `modules/m4/latencia-cache.md`, `carga-consistencia.md`, `modules/m3/performance-incidentes.md`, `auloes/07` (k6, "um efeito por vez").

## Por quê

- Desempenho se **mede**; otimizar sem medir é a forma mais eficiente de desperdiçar tempo de engenharia.
- Em sistemas distribuídos **a cauda se acumula**: 5 chamadas sequenciais com p99 de 200 ms ⇒ alta chance de pelo menos uma estourar.
- Cache, fila e réplica **trocam** latência por consistência/complexidade — a troca é decisão de negócio (ADR).

## Regras

| ID | Força | Regra | Tier |
|----|-------|-------|------|
| PERF-01 | OBRIGATÓRIO | Definir **meta numérica com unidade** (ex.: p95 < 200 ms com 50 req simultâneas) **antes** de otimizar; sem meta, nenhuma otimização está "concluída". | B |
| PERF-02 | OBRIGATÓRIO | **Medir antes e depois com o mesmo método**; mudar **uma coisa por vez** e medir cada efeito isolado. | A |
| PERF-03 | OBRIGATÓRIO | Avaliar por **percentis** (p50/p95/p99) — a cauda é onde o cliente sofre. | B |
| PERF-04 | OBRIGATÓRIO | **Banco primeiro:** `EXPLAIN ANALYZE`, índice no padrão de acesso (composto, ordem certa), eliminar **N+1** (join/batch), trocar `OFFSET` profundo por **paginação por cursor**. Índice não usado é custo; confirmar uso com EXPLAIN. | A |
| PERF-05 | OBRIGATÓRIO | **Cache não corrige query ruim** — só mascara até o 1º *miss*. Otimizar a consulta; cachear o que continuar caro. | A |
| PERF-06 | OBRIGATÓRIO | Todo cache declara: **tolerância à defasagem**, **estratégia de invalidação** (TTL é a mais simples) e mitigação de **stampede** (TTL com jitter, lock de recarga, refresh antecipado). Saldo/estoque crítico no momento da compra **não** tolera defasagem. | A |
| PERF-07 | OBRIGATÓRIO | **Filas:** consumidor **idempotente** (chave única por operação — evita cobrança dupla em reentrega *at-least-once*), **backpressure**/limites (fila sem limite = falha adiada), **DLQ** para mensagens que falham repetidamente. | B |
| PERF-08 | OBRIGATÓRIO | **Correlação ≠ causa.** Confirmar causa com experimento que poderia refutá-la (pausar o job em homologação, desviar fração de tráfego). Não aplicar mudança em produção só porque a IA/painel sugeriu algo plausível. | A |
| PERF-09 | OBRIGATÓRIO | **Profiler** responde *onde* (CPU), não *por quê*; **espera de I/O não aparece** no profiler de CPU ⇒ usar tracing distribuído. | B |
| PERF-10 | EVITAR | **Escalar sem diagnóstico** (mais instâncias para um app esperando banco só pressiona mais o banco). Escala horizontal exige app **stateless** (sessão/upload/cache em camada compartilhada). | B |
| PERF-11 | OBRIGATÓRIO | **Teste de carga com k6** versionado, em ambiente **representativo** (não na máquina do dev com banco local), com **thresholds** que reprovam o CI. Registrar hardware/ambiente no relatório. | B |
| PERF-12 | OBRIGATÓRIO | Distinguir tipos: **smoke** (roda? script ok?) → **load** (pico estimado) → **stress** (até quebrar; como degrada) → **soak** (horas; vazamento de memória/conexão/disco). "Teste de 2 minutos" não prova estabilidade. | B |
| PERF-13 | OBRIGATÓRIO | Aumento de limite arbitrário (pool, threads, memória) apenas **desloca** o gargalo: medir o efeito isolado de cada alteração. | A |
| PERF-14 | OBRIGATÓRIO | Consistência é **decisão de negócio** documentada (ver ARQ-12): CAP (em partição: C ou A) e **PACELC** (sem partição: latência × consistência). | B |
| PERF-15 | RECOMENDADO | Usar IA para **hipóteses** (fato × hipótese × teste que confirma/refuta), nunca como diagnóstico conclusivo. | A |

## Como fazer

### Roteiro "encontrar e corrigir gargalo" (exercício M4)
1. Meta (p95 < 200 ms @ 50 concorrentes) 2. Dados sintéticos (≥500 mil linhas) 3. Medir: `EXPLAIN ANALYZE` mostra *Seq Scan* 4. Índice composto → medir 5. `OFFSET` → cursor (página 1.000 estável) 6. Corrigir N+1 7. Relatório antes/depois, mesmo método.
```sql
EXPLAIN ANALYZE SELECT id,status,total FROM pedidos
 WHERE cliente_id = 42 ORDER BY criado_em DESC LIMIT 10;
CREATE INDEX idx_pedidos_cliente_data ON pedidos (cliente_id, criado_em DESC);
```

### Cache-aside
```python
def obter_produto(pid):
    k = f"produto:{pid}"
    v = cache.get(k)
    if v is not None: return v
    v = repo.buscar_produto(pid)
    cache.set(k, v, ttl=300 + jitter())     # jitter evita stampede
    return v
```

### k6 em 3 estágios (modelo)
```js
export const options = {
  stages: [{duration:"1m",target:50},{duration:"5m",target:50},{duration:"1m",target:0}],
  thresholds: { http_req_duration:["p(95)<200"], http_req_failed:["rate<0.01"] },
};
```
Template: [`../templates/k6-smoke.js`](../templates/k6-smoke.js).

### Escalar
Vertical: simples, com teto. Horizontal: LB + stateless. **Antes**: identificar o gargalo real.

### Sintoma → hipótese → teste (com IA ou sem)
Dados: p95/min 13h–15h, rota `/checkout`, região Sul, versões 2.6.9→2.7.1. Pedir: 1) descrever a mudança sem interpretar; 2) 3 hipóteses com evidência a favor/contra; 3) medição que confirma/descarta cada uma. Curva que cresce com conexões ativas ⇒ suspeitar de pool; com tamanho de payload ⇒ serialização — **como ponto de partida**, não conclusão.

### N+1
```python
# ruim: 1 + N consultas
for p in repo.listar_pedidos(): p.cliente = repo.buscar_cliente(p.cliente_id)
# bom: 1 consulta com junção
pedidos = repo.listar_pedidos_com_cliente()
```

## Anti-padrões
- "Parece lento" sem número; otimização por palpite.
- Cache como band-aid de query ruim; cache sem invalidação nem dono.
- Fila sem DLQ/limite/idempotência.
- Média como métrica; teste de carga na própria máquina.
- Mudar três coisas de uma vez e atribuir o ganho à que preferimos.

## Checklist rápido
- [ ] Meta numérica + baseline medido?
- [ ] Gargalo isolado (EXPLAIN/profiler/trace) antes de agir?
- [ ] Mudança isolada + remedição, mesmo método?
- [ ] Cache: defasagem, invalidação, stampede? Fila: idempotência, backpressure, DLQ?
- [ ] k6 com thresholds no CI (B); ambiente representativo?
