# Checklist · Prontidão para auditoria de sistemas (4 pilares)

> Regras em [`../practices/auditoria-governanca.md`](../practices/auditoria-governanca.md). Use **trimestralmente** (autoavaliação, AUD-92) e **antes de visita de auditor**. Para cada "sim", registre **onde está a evidência**. "Sem evidência = não aconteceu."

**Sistema/app:** ____ · **Tier:** ____ · **Período avaliado:** ____ · **Avaliador:** ____ · **Dono do sistema:** ____ · **Dono dos dados:** ____

## Pilar 1 — Acessos a programas e dados
- [ ] Inventário de sistemas/bases com dono e classificação de dados (AUD-01) — evidência: ____
- [ ] Todas as contas são nominais; nenhuma compartilhada (AUD-02) — ____
- [ ] MFA em admins e produção (AUD-02) — ____
- [ ] Matriz de acessos por perfil, com justificativa e aprovação do dono (AUD-03) — ____
- [ ] Últimas entradas/mudanças/saídas de pessoas refletidas nos acessos; nenhum acesso de ex-colaborador (AUD-04) — ____
- [ ] **Revisão de acessos feita no período**, com quem revisou, data e remoções (AUD-05) — ____
- [ ] Lista de contas privilegiadas mínima, separada do uso diário, com log (AUD-06) — ____
- [ ] Segregação de funções avaliada; onde não há, **controle compensatório** registrado (AUD-07) — ____
- [ ] Sem dados reais de produção em dev/teste sem mascaramento; acesso direto ao banco de produção aprovado e logado (AUD-08) — ____
- [ ] Inventário de credenciais de serviço/API/CI com dono e rotação (AUD-09) — ____
- [ ] Trilha de auditoria de acesso/alteração de dados e permissões, protegida e com retenção definida (AUD-10) — ____
- [ ] Autorização aplicada no servidor/banco e testada com 2+ usuários (AUD-11) — ____
- [ ] LGPD: dados pessoais mapeados, registro de tratamento, processo de incidente (AUD-12) — ____

## Pilar 2 — Gerenciamento de mudanças
- [ ] Amostra de 5 mudanças recentes: cada uma liga **issue → PR → aprovação → CI → deploy → versão** (AUD-20) — ____
- [ ] Ambientes dev/homologação/produção separados, com acessos distintos (AUD-21) — ____
- [ ] Aprovação por pessoa ≠ autor **imposta pela ferramenta** (branch protection) ou compensação registrada (AUD-22) — ____
- [ ] Evidência de testes (CI) e, se aplicável, aceite do dono do processo (AUD-23) — ____
- [ ] Produção só muda por pipeline; alterações manuais (console, SQL, painel, n8n) registradas e aprovadas (AUD-24) — ____
- [ ] Procedimento de **mudança emergencial** e revisões posteriores feitas no prazo (AUD-25) — ____
- [ ] Migrations, funções de borda, automações, IaC, config e flags passam pelo mesmo controle (AUD-26) — ____
- [ ] Registro de release (versão, data, conteúdo, aprovador, rollback) — CHANGELOG + tag (AUD-27) — ____
- [ ] **Consigo gerar a lista completa de mudanças do período e conciliar com produção** (AUD-28) — ____
- [ ] Acesso às ferramentas de mudança restrito e revisado; mudanças na proteção de branch logadas (AUD-29) — ____
- [ ] Sistemas/serviços novos passaram por aprovação de entrada em produção e avaliação de fornecedor (AUD-30/68) — ____
- [ ] Sem reescrita de histórico na branch principal; tags protegidas (AUD-31) — ____

## Pilar 3 — Rotinas computacionais
- [ ] Inventário de rotinas (cron, jobs, n8n, funções agendadas, cargas, relatórios) com dono e criticidade (AUD-40) — ____
- [ ] Quem pode agendar/alterar rotinas é restrito; alteração passa por mudança (AUD-41) — ____
- [ ] Toda rotina registra execução e **alerta em falha**; reprocesso idempotente (AUD-42) — ____
- [ ] Backup: escopo, frequência, retenção, criptografia definidos (AUD-43) — ____
- [ ] **Restauração testada no período, com evidência datada** (AUD-43) — ____
- [ ] RPO/RTO definidos e plano de continuidade testado (AUD-44) — ____
- [ ] Incidentes registrados, classificados e com postmortem (AUD-45) — ____
- [ ] Vulnerabilidades/atualizações tratadas nos prazos (AUD-46) — ____
- [ ] Runbooks das rotinas críticas (AUD-48) — ____

## Pilar 4 — Interfaces e sistemas
- [ ] Inventário de interfaces (internas e de terceiros) com dono e criticidade (AUD-60) — ____
- [ ] Contrato/mapeamento de campos versionado; mudanças controladas (AUD-61) — ____
- [ ] **Conciliação de contagem e totais** origem × destino; idempotência (AUD-62) — ____
- [ ] Falhas/rejeições alertadas e tratadas com dono e prazo; nada silencioso (AUD-63) — ____
- [ ] TLS, credencial de menor privilégio por interface, rotação (AUD-64) — ____
- [ ] Validação de dados na fronteira (AUD-65) — ____
- [ ] Conciliação periódica entre sistemas-fonte (financeiro × pagamento × NF) com tratamento de diferenças (AUD-66) — ____
- [ ] Log de execução das interfaces com retenção (AUD-67) — ____
- [ ] Fornecedores críticos avaliados (contrato/SLA, atestado de segurança, plano de saída) (AUD-68) — ____
- [ ] Fonte única da verdade definida por dado; redigitação manual listada como risco (AUD-69) — ____

## Transversal
- [ ] Todo controle tem evidência identificada (matriz controle → evidência) (AUD-90/91) — ____
- [ ] Políticas curtas e vigentes: acesso, mudança, backup, incidente, uso de IA (AUD-95) — ____
- [ ] Retenção de logs/evidências definida (AUD-94) — ____
- [ ] Agentes/IA: credenciais próprias, sem acesso permanente à produção, mudanças via PR (AUD-96) — ____
- [ ] Atendimento a auditor: exports e acesso só-leitura nominal, removido depois (AUD-93) — ____

## Fechamento
- Achados: liste cada **não conformidade** como issue com **dono e prazo** (AUD-92).
- Riscos aceitos: dono + data de revisão (PROTOCOLO §7).
- Próxima autoavaliação: ____
