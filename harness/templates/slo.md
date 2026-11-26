# SLI / SLO / Error budget: <endpoint ou jornada>

- **Serviço:** … · **Dono:** … · **Revisão:** trimestral

## Por que esta meta reflete a experiência real do usuário
(2–3 frases. Ex.: o usuário abandona o checkout se demora mais que ~1 s.)

## SLI (indicador)
> Proporção de requisições `POST /checkout` com status 2xx em < 800 ms, medida no <ponto de medição>.

## SLO (meta + janela)
> ≥ **99,5 %** em janela móvel de **30 dias**.

## Error budget
- Orçamento = 100 % − SLO = **0,5 %**.
- Volume projetado: 1.000.000 req/mês ⇒ **5.000** falhas permitidas.
- Consumo atual: __ falhas (__ %).

| SLO | Orçamento em 1M req |
|-----|---------------------|
| 99,5 % | 5.000 |
| 99,9 % | 1.000 |

## Política de orçamento (pactuada entre produto e engenharia *antes* do incidente)
- Queima acelerada (ex.: >50 % em 7 dias) ⇒ reduzir ritmo de mudanças; foco em estabilidade.
- Orçamento sobrando ⇒ margem para risco/velocidade.

## Alertas
| Alerta | Condição | Ação (runbook) |
|--------|----------|----------------|
| Queima rápida | … | `runbooks/…` |

## Métricas usadas (RED)
Contador `http_requests_total{rota,metodo,status}` · Histograma `http_request_duration_seconds{rota}` · **sem labels de alta cardinalidade**.
