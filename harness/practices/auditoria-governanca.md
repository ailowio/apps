# 13 · Auditoria de sistemas e governança de TI (`AUD`)

**Origem:** NÃO vem do curso FullCycle — vem de pesquisa externa (ver [`../reference/auditoria-fontes.md`](../reference/auditoria-fontes.md), que diz o que foi verificado e o que não foi). Motivação: visita do auditor de sistemas Lucas Batista, que pediu alinhamento a **4 pilares**:

1. **Acessos** a programas e dados
2. **Gerenciamento de mudanças** (versionamento, Git etc.)
3. **Rotinas computacionais** (operação: jobs, backups, monitoramento)
4. **Interfaces e sistemas** (integrações e transferência de dados entre sistemas)

Esses pilares correspondem ao que a literatura chama de **controles gerais de TI (ITGC)** — *acesso a programas e dados*, *mudanças em programas*, *operações de computador* (e *desenvolvimento de programas*) — mais os **controles de interface** (camada de aplicação). A ISA 315 (Revisada 2019) trata as três primeiras como os processos de TI que o auditor deve entender: **gerenciar acesso, gerenciar mudanças e gerenciar operações de TI**.

## Por quê

- O auditor **não confia em palavra, confia em evidência**. Vale a regra: **"se não tem evidência, não aconteceu"**.
- Se os ITGC falham, **todo controle automático que depende deles perde confiabilidade** (o auditor passa a testar tudo à mão).
- Boa parte do que o harness já exige (PR, CI, branch protegida, logs, ADR, backups, menor privilégio) **é** controle de auditoria. O que esta prática acrescenta: **inventários, aprovações rastreáveis, revisões periódicas e evidência guardada**.
- Governança ≠ burocracia: o objetivo é conseguir **responder** — *quem tem acesso a quê? o que mudou em produção, quando e quem aprovou? o que roda sozinho e como sei que rodou? o que entra e sai de cada sistema e como sei que chegou completo?*

## As 4 perguntas do auditor (guia de bolso)

| Pilar | Pergunta central | Prova que você deve conseguir entregar |
|-------|------------------|----------------------------------------|
| Acessos | Quem pode ver/alterar programas e dados? Quem aprovou? Quando foi revisado? | Matriz de acessos + registro de concessão/remoção + última revisão periódica + logs |
| Mudanças | Toda mudança em produção foi pedida, testada, aprovada e é rastreável? | Lista completa de mudanças do período (git/deploy) com PR, aprovação e resultado de CI de cada uma |
| Rotinas | O que roda automaticamente? Rodou? Falhou? O backup restaura? | Inventário de rotinas + logs de execução + alertas + teste de restauração datado |
| Interfaces | Os dados que passam entre sistemas chegam completos e corretos? E se falhar? | Inventário de interfaces + conciliações + tratamento de rejeitados/erros |

## Regras — Pilar 1: Acessos a programas e dados

| ID | Força | Regra | Tier |
|----|-------|-------|------|
| AUD-01 | OBRIGATÓRIO | **Inventário de sistemas e repositórios de dados**, cada um com **dono**, classificação dos dados (pessoais? financeiros?) e criticidade. | A |
| AUD-02 | OBRIGATÓRIO | **Contas nominais** (uma pessoa = uma conta). Proibido login compartilhado. **MFA** para administradores e para acesso a produção. | A (MFA: B) |
| AUD-03 | OBRIGATÓRIO | **Matriz de acessos por perfil/função** (RBAC) com **menor privilégio** e justificativa; concessão **aprovada pelo dono** do sistema/dado e registrada. Template: [`../templates/auditoria/matriz-acessos.md`](../templates/auditoria/matriz-acessos.md). | A |
| AUD-04 | OBRIGATÓRIO | **Ciclo entrada–mudança–saída (joiner/mover/leaver)**: acesso concedido por solicitação aprovada; **removido ou ajustado quando a pessoa muda de função ou sai**, em prazo definido pelo dono. | A |
| AUD-05 | OBRIGATÓRIO | **Revisão periódica de acessos** (recomendado: trimestral para privilegiados/produção, semestral para o restante), com **evidência** (quem revisou, quando, o que foi removido). Template: [`../templates/auditoria/revisao-acessos.md`](../templates/auditoria/revisao-acessos.md). | B (A: semestral) |
| AUD-06 | OBRIGATÓRIO | **Acesso privilegiado** (admin, `service_role`, root, console de nuvem, banco de produção): lista mínima, contas separadas das de uso diário, **registrado em log e revisado**. Acesso de emergência ("break-glass") com revisão posterior. | A |
| AUD-07 | OBRIGATÓRIO | **Segregação de funções**: quem desenvolve não aprova **nem** publica a própria mudança em produção sempre que possível. Onde não houver gente suficiente (ex.: time de 1), registrar o risco e adotar **controles compensatórios**: branch protegida + gates automáticos + log imutável de deploy + revisão posterior por outra pessoa. | B (A: registrar) |
| AUD-08 | OBRIGATÓRIO | **Dados de produção não vão para desenvolvimento/teste sem mascaramento/anonimização**; acesso direto ao banco de produção é exceção, **aprovada e logada**. | A |
| AUD-09 | OBRIGATÓRIO | **Inventário de credenciais não-humanas** (chaves de API, tokens, contas de serviço, segredos de CI): dono, escopo, data de criação, **rotação** definida. Ver SEC-06..08. | B |
| AUD-10 | OBRIGATÓRIO | **Trilha de auditoria**: log de **quem acessou/alterou o quê e quando** (dados sensíveis, configurações, permissões), protegido contra adulteração, com **retenção definida** (OBS-04: sem segredo/PII no log). | B (A: logs de login e de alteração de permissão) |
| AUD-11 | OBRIGATÓRIO | Controle de acesso aplicado **no servidor/banco** (RLS, regras de autorização) e **testado com 2+ usuários** (TEST-17). | A |
| AUD-12 | OBRIGATÓRIO | **LGPD:** mapear dados pessoais tratados, limitar acesso à finalidade, **registrar operações de tratamento** (art. 37), aplicar medidas de segurança técnicas e administrativas (art. 46) e ter processo de **comunicação de incidente** (art. 48). | A (com dados pessoais) |

## Regras — Pilar 2: Gerenciamento de mudanças (inclui versionamento/Git)

| ID | Força | Regra | Tier |
|----|-------|-------|------|
| AUD-20 | OBRIGATÓRIO | **Rastreabilidade ponta a ponta:** toda mudança em produção liga **solicitação (issue) → PR → aprovação → resultado de CI → deploy → versão/tag**. Sem elo, é mudança não autorizada. | A |
| AUD-21 | OBRIGATÓRIO | **Ambientes separados** (dev / teste-homologação / produção) com acessos distintos; promover o **mesmo artefato** entre eles (ENV-03). | A (B: acessos distintos) |
| AUD-22 | OBRIGATÓRIO | **Aprovação por pessoa diferente do autor, imposta pela ferramenta** (branch protection com aprovação obrigatória) — não por combinado verbal. Sem outra pessoa: controle compensatório (AUD-07) registrado. | B |
| AUD-23 | OBRIGATÓRIO | **Evidência de teste anexada** à mudança (link do CI) e, quando a mudança afeta o negócio, **aceite do dono do processo** (UAT) registrado. | B |
| AUD-24 | OBRIGATÓRIO | **Produção só muda por pipeline/procedimento aprovado.** Alteração manual (console, SQL direto, edição de workflow no editor, variável em painel) é **mudança também**: passa por registro e aprovação, e é logada. | A |
| AUD-25 | OBRIGATÓRIO | **Mudança emergencial** permitida, porém com procedimento: quem autoriza, registro imediato e **revisão posterior em prazo definido** (ex.: ≤ 2 dias úteis). | B |
| AUD-26 | OBRIGATÓRIO | O controle de mudanças cobre **tudo que altera comportamento ou dados**: código, **migrations/schema, funções de borda, automações (n8n etc.), infraestrutura (IaC), configuração, flags e permissões**. | A |
| AUD-27 | OBRIGATÓRIO | **Registro de release**: versão (SemVer), data, conteúdo, aprovador, plano de rollback. O `CHANGELOG` + tag + PR servem de evidência. Template: [`../templates/auditoria/registro-mudanca.md`](../templates/auditoria/registro-mudanca.md). | A |
| AUD-28 | OBRIGATÓRIO | **Poder produzir a população completa** de mudanças de um período (ex.: `git log`/tags + log de deploy) e **conciliar com o que está em produção**. O auditor sorteia amostras dessa lista — lista incompleta é o achado mais comum. | B |
| AUD-29 | OBRIGATÓRIO | **Acesso às ferramentas de mudança** (admin do repositório, segredos do CI, credenciais de deploy, proteção de branch) é restrito, **revisado** (AUD-05) e **mudanças na própria proteção são logadas**. | B |
| AUD-30 | OBRIGATÓRIO | **Desenvolvimento/aquisição de sistemas novos** segue o ciclo do harness (PROTOCOLO §4): requisitos, projeto/ADR, testes, **aprovação de entrada em produção**. Compra/uso de SaaS novo: avaliar fornecedor (AUD-68). | A |
| AUD-31 | OBRIGATÓRIO | **Histórico imutável:** proibido reescrever histórico da branch principal; tags de release protegidas (GIT-07/10/11). | A |

## Regras — Pilar 3: Rotinas computacionais (operação)

| ID | Força | Regra | Tier |
|----|-------|-------|------|
| AUD-40 | OBRIGATÓRIO | **Inventário de rotinas automáticas** (cron, jobs agendados, workflows n8n, funções agendadas, importações/sincronizações, cargas, relatórios): finalidade, **dono**, agenda, entradas/saídas, criticidade. Template: [`../templates/auditoria/inventario-rotinas.md`](../templates/auditoria/inventario-rotinas.md). | A |
| AUD-41 | OBRIGATÓRIO | **Alterar agenda ou lógica de rotina é mudança** (AUD-24/26); quem pode **agendar, iniciar ou alterar** rotinas é restrito e revisado. | A |
| AUD-42 | OBRIGATÓRIO | **Monitoramento de execução**: toda rotina registra início/fim/volume/erro; falha **gera alerta com dono** (nada de falha silenciosa); procedimento de **reprocessamento idempotente** (PERF-07). | A (alerta: B) |
| AUD-43 | OBRIGATÓRIO | **Backup** com escopo, frequência, retenção e local definidos, criptografado; **teste de restauração periódico com evidência datada** — backup nunca restaurado não conta. | A |
| AUD-44 | OBRIGATÓRIO | **Continuidade/recuperação de desastre**: definir **RPO** e **RTO** por sistema crítico e testar o plano (ao menos anualmente). | B |
| AUD-45 | OBRIGATÓRIO | **Gestão de incidentes**: registro, classificação, resolução, comunicação e postmortem (OPS-07/08; incidente com dado pessoal → LGPD art. 48). | A |
| AUD-46 | OBRIGATÓRIO | **Gestão de vulnerabilidades e atualizações** com prazos por severidade e evidência de aplicação (SEC-10). | A |
| AUD-47 | RECOMENDADO | **Capacidade e disponibilidade monitoradas** (OBS-*/SLO); falhas de infraestrutura tratadas como incidente. | B |
| AUD-48 | RECOMENDADO | **Runbooks** de operação para as rotinas críticas e para o reinício do sistema (OPS-08). | B |

## Regras — Pilar 4: Interfaces e sistemas

| ID | Força | Regra | Tier |
|----|-------|-------|------|
| AUD-60 | OBRIGATÓRIO | **Inventário de interfaces** (internas e com terceiros — pagamento, NF-e, ERP, bancos, automações): origem, destino, dados, protocolo, frequência, autenticação, **dono**, criticidade. Template: [`../templates/auditoria/inventario-interfaces.md`](../templates/auditoria/inventario-interfaces.md). | A |
| AUD-61 | OBRIGATÓRIO | **Contrato versionado** de cada interface (OpenAPI/schema/layout de arquivo), com mapeamento de campos e transformações documentado (campos descartados, conversões). Mudança de contrato = mudança controlada (AUD-26). | A (B: verificado em CI, DOC-05) |
| AUD-62 | OBRIGATÓRIO | **Integridade da transferência — completude e exatidão:** **conciliação de contagem de registros e totais de controle** entre origem e destino; **chave de idempotência** para não duplicar; **nada some e nada dobra**. | A |
| AUD-63 | OBRIGATÓRIO | **Erro tratado, nunca silencioso:** falhas e rejeições **detectadas, alertadas e enfileiradas** (fila de rejeitados/DLQ) com **dono e prazo para tratar**; reprocesso rastreável (PERF-07). | A |
| AUD-64 | OBRIGATÓRIO | **Transporte e credenciais seguros**: TLS, credencial de **menor privilégio** por interface, rotação, segredo fora do código (SEC-01/07/08). | A |
| AUD-65 | OBRIGATÓRIO | **Validação na fronteira:** dados recebidos são validados (schema, tipos, faixas) antes de gravar; rejeitar > corrigir às escondidas. | A |
| AUD-66 | OBRIGATÓRIO | **Conciliação periódica entre sistemas-fonte** (ex.: razão financeiro × provedor de pagamento × nota fiscal), com **evidência** e tratamento das diferenças. | B (A: nas interfaces financeiras) |
| AUD-67 | OBRIGATÓRIO | **Log de execução das interfaces**: quando rodou, volume, erros, `request_id` (OBS-02); retenção definida. | A |
| AUD-68 | OBRIGATÓRIO | **Gestão de fornecedores:** para cada terceiro crítico, registrar contrato/SLA, onde ficam os dados, **relatório/atestado de segurança** (SOC 2, ISO 27001 etc.) e **plano de saída**; reavaliar anualmente. | B |
| AUD-69 | RECOMENDADO | **Fonte única da verdade** por dado (qual sistema é o mestre); evitar redigitação manual entre sistemas — onde existir, listar como risco com controle. | A |

## Regras transversais

| ID | Força | Regra | Tier |
|----|-------|-------|------|
| AUD-90 | OBRIGATÓRIO | **Todo controle tem evidência guardada** (o quê, onde, por quanto tempo). Tabela controle → evidência no template [`../templates/auditoria/matriz-controles.md`](../templates/auditoria/matriz-controles.md). | A |
| AUD-91 | OBRIGATÓRIO | **Matriz risco–controle–evidência por sistema** (tier B), com **dono do sistema** e **dono dos dados** nomeados (RACI). | B |
| AUD-92 | OBRIGATÓRIO | **Autoavaliação periódica** (trimestral) com o checklist [`../checklists/auditoria.md`](../checklists/auditoria.md); achados viram issues com **dono e prazo** e são acompanhados até o fechamento. | B |
| AUD-93 | OBRIGATÓRIO | **Atendimento a auditor:** entregar **evidências/exports e acesso somente-leitura nominal**, nunca credencial compartilhada; acesso do auditor **registrado e removido ao fim**. | A |
| AUD-94 | OBRIGATÓRIO | **Retenção** de logs e evidências por período definido (exigência legal/contratual), respeitando a minimização da LGPD. | B |
| AUD-95 | OBRIGATÓRIO | **Políticas curtas e vigentes** (acesso, mudança, backup, incidente, uso de IA) com dono, data e revisão anual. | B |
| AUD-96 | OBRIGATÓRIO | **IA e agentes são atores sujeitos aos mesmos controles** *(adaptação do harness)*: credencial própria de escopo mínimo, **sem acesso permanente a produção**, mudanças só via PR aprovado por humano, ações relevantes registradas e rastreáveis a quem as solicitou. | A |

## Mapeamento para frameworks (para conversar com o auditor)

| Pilar | ITGC / ISA 315 | COBIT 2019 | ISO/IEC 27001:2022 Annex A* | NIST SP 800-53 r5* | SOC 2 (TSC 2017) |
|-------|----------------|------------|----------------------------|--------------------|------------------|
| Acessos | Gerenciar acesso | DSS05 (serviços de segurança) / APO13 | 5.15, 5.18, 8.2, 8.3, 8.5 | AC-2, AC-5, AC-6, IA | CC6 |
| Mudanças | Gerenciar mudanças em programas | **BAI06 (mudanças de TI)** | 8.32 (+ 8.31 ambientes) | CM-3, CM-5, SA-10 | CC8 |
| Rotinas | Gerenciar operações de TI | DSS01 (operações), DSS04 (continuidade) | 8.13 (backup), 8.15 (logs), 5.30 | CP-9, CP-4, AU, SI | CC7, A1 |
| Interfaces | Controles de interface (aplicação) | DSS06 (controles de processos) / APO10 (fornecedores) | 5.19–5.22 (fornecedores), 8.26 | CA-3, SC-8, SA-9 | CC9, PI1 |

\* IDs de ISO/NIST/COBIT: **COBIT BAI06 e os nomes de objetivos foram confirmados na ISACA; os demais IDs vêm de fontes secundárias ou conhecimento geral — confirmar no texto oficial (normas ISO são pagas) antes de citar em relatório formal.** Ver [`../reference/auditoria-fontes.md`](../reference/auditoria-fontes.md).

## Como fazer

### Pacote de evidências mínimo (o que o auditor vai pedir)
1. **Inventário de sistemas, rotinas e interfaces** (AUD-01/40/60).
2. **Matriz de acessos** + **última revisão** + lista de contas privilegiadas e de serviço (AUD-03/05/06/09).
3. **Lista de mudanças** do período com link para PR, aprovação e CI de cada uma (AUD-20/28).
4. **Políticas** vigentes (acesso, mudança, backup, incidente, IA) (AUD-95).
5. **Logs de execução** de rotinas/interfaces e **alertas** de falha (AUD-42/67).
6. **Teste de restauração de backup** datado e plano de continuidade (AUD-43/44).
7. **Conciliações** entre sistemas e tratamento das diferenças (AUD-62/66).
8. **Registros de incidentes** e postmortems (AUD-45).

### Como o harness já produz boa parte da evidência
| Evidência | Já vem de |
|-----------|-----------|
| Aprovação + CI de cada mudança | Branch protection + PR + CI (GIT-07, CI-08) |
| Versão e conteúdo da release | SemVer + tags + CHANGELOG (GIT-13, DOC-10) |
| Decisões e justificativas | ADRs (ARQ-08/09) |
| Trilha de execução | Logs JSON com `request_id` (OBS-01/02) |
| Procedimento de falha/recuperação | Runbooks e postmortems (OPS-07/08) |
| Contratos de interface | OpenAPI verificado em CI (DOC-03/05) |

### Dev solo / time pequeno (realidade do dia a dia)
Segregação de funções total é impossível com 1 pessoa. O auditor aceita **controle compensatório bem documentado**: (1) proteção de branch com gates automáticos; (2) deploy só por pipeline com log imutável; (3) **revisão posterior** periódica por outra pessoa (sócio/consultor) de uma amostra de PRs e do log de deploy; (4) alertas de mudança em produção fora do pipeline. Registre isso como **risco aceito com dono e data de revisão**.

## Anti-padrões
- "Acesso é pedido por WhatsApp" — sem registro, sem dono, sem revisão.
- Login admin compartilhado; ex-funcionário com acesso ativo.
- Alterar produção direto no console/SQL "só dessa vez" sem registro.
- Job que falha há semanas sem ninguém saber; backup que nunca foi restaurado.
- Integração que "dá certo" sem conciliação: ninguém sabe quantos registros se perderam.
- Evidência feita **depois**, às pressas, quando o auditor avisa a visita.
- Planilha de acessos desatualizada (pior que não ter).

## Checklist rápido
- [ ] Inventários de sistemas, rotinas e interfaces atualizados, com dono?
- [ ] Matriz de acessos aprovada e revisada no período? Contas privilegiadas mínimas e logadas?
- [ ] Toda mudança em produção tem solicitação → PR → aprovação → CI → versão? Consigo listar a população do período?
- [ ] Rotinas monitoradas com alerta; backup restaurado com evidência datada?
- [ ] Interfaces com conciliação, tratamento de rejeitados e log?
- [ ] Autoavaliação trimestral feita; achados com dono e prazo?
