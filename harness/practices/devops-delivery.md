# 08 · DevOps, entrega contínua e operação (`OPS`)

**Fontes:** `modules/m3/devops-cultura.md`, `devops-entrega.md`, `auloes/05–06` (lote pequeno, lead time, canário/blue-green, Sentry), `auloes/07` (deploy simples vs avançado, CD real).

## Por quê

- DevOps nasce de **incentivos desalinhados** (dev medido por velocidade, ops por estabilidade). Não é cargo, ferramenta nem time novo: criar "engenheiro DevOps" mantendo o muro é criar mais um pedaço do muro.
- **Três Caminhos** (Gene Kim): **Fluxo** (ideia→cliente, lotes pequenos, menos espera) · **Feedback** (detectar cedo: testes, monitoramento, revisão) · **Aprendizado contínuo** (ambiente seguro para errar e melhorar; cultura que pune recebe relatórios maquiados).
- **CALMS** (Edwards & Willis): **C**ultura (quem escreve código acompanha produção) · **A**utomação (deploy manual por uma pessoa = ponto único de falha) · **L**ean (eliminar desperdício, limitar WIP) · **M**edição · **S**hare.
- Velocidade e estabilidade **não são opostos**: times de elite entregam com frequência e falham pouco (DORA, *Accelerate*).

## Regras

| ID | Força | Regra | Tier |
|----|-------|-------|------|
| OPS-01 | RECOMENDADO | Acompanhar as **4 métricas DORA** *do sistema*: frequência de deploy, lead time (commit→produção, mediana), taxa de falha em mudanças, tempo para restaurar. **Nunca** para avaliar indivíduos (Goodhart). | B |
| OPS-02 | OBRIGATÓRIO | **Trunk-based**: integrar em `main` com commits/PRs pequenos e frequentes; branches de curta duração (1–2 dias). Gitflow com `develop/release/hotfix` acumula lote. | A |
| OPS-03 | OBRIGATÓRIO | **Feature flag** separa *deploy* de *release*. Toda flag tem **dono** e **data de remoção** no planejamento da feature; o caminho antigo é removido após o período de observação. | A (B: registro) |
| OPS-04 | OBRIGATÓRIO | Deploy **automatizado, repetível e serializado** (um por vez), sem passo manual escondido. | A |
| OPS-05 | OBRIGATÓRIO | Estratégia de release explícita (ver tabela) e **gatilho de reversão numérico** definido antes (ex.: erro >1% na região piloto ⇒ desligar a flag). | B |
| OPS-06 | OBRIGATÓRIO | **Rollback testado**: ensaiar em staging e registrar o tempo — "plano de reversão que nunca foi executado é suposição". Esse tempo alimenta o MTTR. | B |
| OPS-07 | OBRIGATÓRIO | **Pós-incidente sem culpa** publicado: o que aconteceu, impacto, por quê, o que mudamos (**ações com dono e prazo**; "ter mais cuidado" não é ação). Causas = condições que permitiram o erro. | B |
| OPS-08 | OBRIGATÓRIO | **Runbook por sintoma**: sintoma, como confirmar (comando/painel), mitigação em ordem, critério de escalonamento, contato. Testar em simulação; atualizar após incidente em que foi insuficiente. | B |
| OPS-09 | RECOMENDADO | Alertas **só se exigem ação**; alerta sem ação é removido (maior retorno para quem faz plantão). | B |
| OPS-10 | RECOMENDADO | Escolher complexidade de deploy pela **tolerância real a indisponibilidade**: app que pode ficar minutos fora às 21h não precisa de canário. Não exigir estratégia avançada sem necessidade. | A |
| OPS-11 | OBRIGATÓRIO | Mudanças de banco compatíveis com **duas versões convivendo** (expand → migrate → contract) quando o release for rolling/canário. | B |
| OPS-12 | RECOMENDADO | Migração/procedure pesada no banco: **testar em cenário local**, com cuidado redobrado e gatilho combinado de reversão. | A |

## Estratégias de release

| Estratégia | Como funciona | Reverter | Cuidado |
|------------|---------------|----------|---------|
| **Blue-green** | 2 cópias de produção; sobe na inativa, smoke test, troca tráfego | trocar de volta | custo de ter 2 ambientes; dados/compat |
| **Canário** | pequena % do tráfego (ex.: 1%) na versão nova; observar p95/erro; subir 10→50→100 | % = 0 | sem métrica instrumentada vira "deploy às cegas" |
| **Rolling** | instância por instância | difícil | convivência de 2 versões — código e banco toleram |
| **Feature flag** | código implantado desligado; liga por % / grupo / região | desligar flag, **sem novo deploy** | dívida de flag esquecida |
| **A/B** | experimento com grupos | — | requer medição |

Exemplo do curso: liberar frete novo por região (piloto → 2ª → 3ª); se erro >1% no piloto, flag off imediato + comunicação; código legado só sai depois do período de observação.

## Como fazer

### Diagnóstico DORA (exercício M3)
Frequência média = deploys/semana; taxa de rollback = rollbacks/deploys; lead time cresceu 9→17 dias = lote grande/espera de revisão (hipótese de **sistema**); ação mensurável: reduzir tamanho do lote e tempo em review com meta numérica.

### Postmortem (4 perguntas)
O que aconteceu? Impacto? Por quê (sequência de fatores: mudança sem teste, alerta que não disparou, runbook velho, 3 plantões seguidos)? O que mudamos? → [`../templates/postmortem.md`](../templates/postmortem.md)

### Runbook — esqueleto
Sintoma (destaque) → Confirmar → Mitigar (1,2,3) → Escalar quando → Contato. Ex.: "latência do cálculo de frete > 2 s". → [`../templates/runbook.md`](../templates/runbook.md)

### Flag — registro mínimo
Nome · dono · data de criação · critério de liberação · **data de remoção** · plano de reversão. → [`../templates/feature-flag.md`](../templates/feature-flag.md)

### Deploy contínuo vs liberação
Deploy contínuo = toda mudança que passa no pipeline *pode* ir para produção sem intervenção; **liberação** para usuários é controlada pela flag.

## Anti-padrões
- Branch de longa duração; "release train" trimestral.
- Flag esquecida há anos (dois comportamentos para sempre).
- Rollback "que a gente nunca testou".
- Bot ou pessoa única como único conhecedor do deploy.
- Culpar pessoa no postmortem.
- Mudar produção porque a IA "sugeriu uma causa plausível" (ver PERF-08).

## Checklist rápido
- [ ] Flag com dono/data? Gatilho numérico de reversão?
- [ ] Rollback ensaiado e cronometrado?
- [ ] Runbook do sintoma mais provável?
- [ ] Banco compatível com versão N e N+1?
- [ ] Pós-deploy: olhei painel e logs?
