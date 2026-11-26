# Glossário do harness

Termos do curso e do harness. Fonte entre parênteses quando relevante.

## Processo e git
| Termo | Definição |
|-------|-----------|
| **Aulão** | Aula ao vivo de segunda; gravação no Drive, janela curta (book 6881) |
| **Backlog / Sprint backlog** | Fila de trabalho a fazer / recorte comprometido para a sprint |
| **Sprint** | Janela fixa (1–2 sem) de entrega |
| **Kanban** | Quadro de fluxo (a fazer → fazendo → feito); limitar WIP |
| **WIP** | Work in progress — trabalho em andamento simultâneo |
| **Lead time** | Tempo de commit (ou abertura de PR) até produção/merge |
| **DoD** | Definition of Done — critério de "pronto" |
| **Conventional Commits** | `tipo(escopo): descrição` — `feat`→MINOR, `fix`→PATCH, `!`→MAJOR |
| **SemVer** | `MAJOR.MINOR.PATCH` — versão comunica o **contrato** |
| **Trunk-based** | Integração frequente na branch principal, PRs curtos |
| **Squash merge** | Transforma a PR em um único commit na `main` |
| **HEAD** | Ponteiro para o commit/branch atual |

## Código e design
| Termo | Definição |
|-------|-----------|
| **Clean Code** | Código legível como prosa: nomes, funções pequenas, erros explícitos |
| **Boy Scout Rule** | Deixar o código mais limpo do que encontrou |
| **Code smell** | Sintoma de design ruim (Long Method, Feature Envy, Data Clumps…) |
| **SOLID** | SRP, OCP, LSP, ISP, DIP |
| **KISS / DRY / SoC** | Simples · Não repetir regra · Separar preocupações |
| **Strategy / Factory** | Padrões: comportamento intercambiável / criação centralizada |
| **Clean Architecture** | Camadas concêntricas; dependências apontam para dentro |
| **Over-engineering** | Mais engenharia do que o problema pede |
| **Invariante** | Condição que sempre deve valer para o objeto ser válido |
| **Linguagem ubíqua** | Vocabulário único entre negócio, código e doc (DDD) |
| **Bounded context** | Fronteira onde um termo tem um único significado |

## Testes e qualidade
| Termo | Definição |
|-------|-----------|
| **Pirâmide de testes** | Muitos unit, menos integração, poucos E2E |
| **AAA** | Arrange–Act–Assert |
| **TDD** | Red → Green → Refactor |
| **Test double** | Stub (resposta fixa), mock/spy (verifica chamada), fake (impl. simples) |
| **Teste tautológico** | Calcula o esperado com a mesma lógica da implementação |
| **Teste de caracterização** | Captura o comportamento atual do legado (Feathers) |
| **Teste de mutação** | Altera o código e verifica se algum teste falha |
| **Flaky** | Teste intermitente |
| **Coverage não-regressiva** | Gate: cobertura não cai vs `main` |
| **Quality gate** | Condição objetiva que bloqueia merge/deploy |
| **Lei de Goodhart** | Quando a medida vira alvo, deixa de ser boa medida |

## CI/CD, DevOps e segurança
| Termo | Definição |
|-------|-----------|
| **CI / CD** | Integração contínua / entrega (ou deploy) contínuo |
| **Feature flag** | Condicional por configuração; separa deploy de release |
| **Canário / Blue-green / Rolling** | Estratégias de liberação gradual/reversível |
| **DORA** | Frequência de deploy, lead time, taxa de falha, tempo de restauração |
| **CALMS** | Cultura, Automação, Lean, Medição, Compartilhamento |
| **Postmortem sem culpa** | Revisão pós-incidente focada em condições, com ações |
| **Runbook** | Passo a passo por sintoma |
| **12-factor** | Manifesto de apps em nuvem (config no ambiente, logs em stream, paridade…) |
| **IaC / GitOps** | Infra como código / Git como fonte da verdade do estado desejado |
| **Shift-left** | Segurança desde o início do fluxo |
| **SAST / SCA / SBOM** | Análise estática / de dependências / inventário de componentes |
| **Menor privilégio** | Só as permissões necessárias à função |
| **OIDC (CI)** | Token de curta duração no lugar de chave estática |
| **Supply chain** | Risco em dependências, imagens e ações de terceiros |

## Observabilidade e performance
| Termo | Definição |
|-------|-----------|
| **Observabilidade** | Capacidade de explicar o sistema por logs/métricas/traces, inclusive o imprevisto |
| **`request_id`** | Identificador de correlação gerado na borda |
| **RED / USE** | Rate-Errors-Duration (serviços) / Utilization-Saturation-Errors (recursos) |
| **SLI / SLO / Error budget** | Indicador / meta / margem de falha tolerada |
| **p50/p95/p99** | Percentis de latência |
| **Cardinalidade** | Nº de séries distintas por métrica; label dinâmica a explode |
| **OpenTelemetry** | Padrão aberto de telemetria |
| **N+1** | Uma consulta por item de uma lista |
| **Cache-aside / stampede** | Padrão de cache / avalanche quando chave quente expira |
| **Idempotência / DLQ / Backpressure** | Repetir sem efeito duplicado / fila de falhas / sinal de saturação |
| **CAP / PACELC** | Trade-offs de consistência em sistemas distribuídos |
| **k6 (smoke/load/stress/soak)** | Ferramenta e tipos de teste de carga |

## Arquitetura e documentação
| Termo | Definição |
|-------|-----------|
| **Big Ball of Mud** | Sistema sem estrutura perceptível |
| **Monólito modular** | Uma unidade de deploy, módulos com contratos e dados próprios |
| **Richardson (níveis 0–3)** | Maturidade REST; nível 2 é o alvo comum |
| **C4** | Contexto, Contêineres, Componentes, Código |
| **ADR** | Architectural Decision Record (contexto, decisão, alternativas, consequências; imutável) |
| **OpenAPI / contract-first** | Contrato máquina-legível da API / contrato escrito antes do código |
| **Docs como código** | Documentação no repo, revisada em PR, validada no CI |

## IA
| Termo | Definição |
|-------|-----------|
| **LLM / token / janela de contexto** | Modelo de linguagem / unidade de previsão / o que o modelo "enxerga" |
| **Temperatura** | Controle de aleatoriedade; baixa = repetível, não = correta |
| **Few-shot / CoT** | Exemplos no prompt / pedir passos antes da resposta |
| **Alucinação / dependência fantasma** | Resposta inventada / pacote ou método inexistente |
| **Arquivo de contexto** | `CLAUDE.md`/`AGENTS.md`/`.cursorrules` com regras do projeto |
| **Embedding / vetor** | Representação numérica de texto para similaridade (curso IA Gen M2) |
| **RAG** | Retrieval-Augmented Generation: retrieve contexto → gerar resposta (IA Gen M2) |
| **MCP** | Model Context Protocol — tools/contexto padronizados para o modelo (IA Gen M2 U4) |
| **Agente de produto** | Autonomia em *runtime* do app (tools, multiagente) — distinto do assistente de *dev* (`IA-*`) |
| **P-RAG / P-MCP / P-AUTO / P-AGT / P-COST** | Padrões compostos da [`reference/ponte-fullcycle-ia-generativa.md`](reference/ponte-fullcycle-ia-generativa.md) |

## Auditoria e governança
| Termo | Definição |
|-------|-----------|
| **ITGC** | Controles gerais de TI: acesso a programas e dados, mudanças em programas, operações de computador (e desenvolvimento de programas) |
| **Controle de interface** | Controle de aplicação que garante completude e exatidão dos dados transferidos entre sistemas |
| **Evidência de auditoria** | Registro verificável de que o controle operou (PR, log, export, relatório datado) |
| **Segregação de funções (SoD)** | Quem desenvolve não aprova/publica a própria mudança; sem gente suficiente → controle compensatório |
| **Controle compensatório** | Controle alternativo que reduz o mesmo risco quando o ideal é inviável |
| **Joiner–Mover–Leaver** | Ciclo de entrada, mudança de função e saída de pessoas nos acessos |
| **Revisão de acessos** | Verificação periódica de quem tem acesso a quê, com remoções comprovadas |
| **Acesso privilegiado / break-glass** | Acesso administrativo / acesso de emergência com revisão posterior |
| **População (de mudanças)** | Lista completa de mudanças do período, da qual o auditor sorteia a amostra |
| **Conciliação** | Comparação de contagens/totais entre sistemas para provar que nada se perdeu ou duplicou |
| **RPO / RTO** | Perda máxima de dados tolerada / tempo máximo para restaurar |
| **COBIT 2019** | Framework de governança e gestão de TI da ISACA (40 objetivos; BAI06 = mudanças de TI) |
| **ISA 315 / NBC TA 315 (R2)** | Norma de avaliação de riscos do auditor; trata acesso, mudanças e operações de TI |
| **LGPD** | Lei 13.709/2018 — segurança (art. 46), registro de operações (art. 37), incidente (art. 48) |

## Melhoria contínua
| Termo | Definição |
|-------|-----------|
| **Lição (L-NNNN)** | Registro de uma falha, quase-erro, correção ou acerto, com análise e ações — em `aprendizado/licoes/` |
| **Lição ativa** | Orientação curta para agentes ("quando X → faça Y"), carregada em toda sessão; no máximo 25 |
| **Quase-erro (near miss)** | Falha pega antes de causar dano — também gera lição |
| **Sem culpa (blameless)** | Análise focada em condições do sistema, não em culpados |
| **After Action Review (AAR)** | 4 perguntas: o que deveria acontecer, o que aconteceu, por que a diferença, o que manter/melhorar |
| **PDSA / PDCA** | Ciclo Plan–Do–Study(Check)–Act de Shewhart/Deming |
| **Correção × ação corretiva** | Conserto imediato do sintoma × remoção da causa para não repetir (ISO 9001 §10.2) |
| **Verificação de eficácia** | Prova, numa data marcada, de que a ação corretiva funcionou |
| **Hierarquia de ações** | eliminar > automatizar > padronizar > documentar > orientar — "mecanismos > boas intenções" |
| **Recorrência** | Mesma falha/categoria de novo: obriga subir o nível da ação |
| **Cultura generativa** | Westrum: "a falha leva à investigação" (DORA) |
| **Prime Directive** | Abertura de retrospectiva (Kerth): todos fizeram o melhor possível com o que sabiam |

## Harness
| Termo | Definição |
|-------|-----------|
| **Harness** | Base de práticas, checklists e templates em `D:\apps\harness` herdada por todo app |
| **Tier S/A/B** | Níveis de rigor do harness: spike / uso real / produção séria |
| **Gate de leitura** | Passos obrigatórios antes de agir (PROTOCOLO §1) |
| **Regra com ID** | `PREFIXO-NN` citável em plano/PR/review |
| **Protocolo de exceção** | Como divergir de regra OBRIGATÓRIA (PROTOCOLO §7) |
| **Ponte FullCycle↔IA Gen** | Mapa entre os dois cursos Geração Tech e apps — `reference/ponte-fullcycle-ia-generativa.md` |
| **Pack / metodologia** | Curso externo em `metodologias/<slug>/` (estudo; vira regra só após destilação) |
