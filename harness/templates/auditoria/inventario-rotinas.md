# Inventário de rotinas computacionais — <sistema>   (AUD-40..44)

> Rotina = tudo que roda sem alguém apertar o botão: cron, job agendado, workflow n8n, função agendada, importação/sincronização, carga, relatório automático, backup.

| ID | Rotina | Finalidade | Dono | Onde roda (ferramenta) | Agenda | Entradas → Saídas | Criticidade | Quem pode alterar/agendar | Como sei que rodou (log) | Alerta em falha? (p/ quem) | Reprocessável? (idempotente) | Runbook |
|----|--------|-----------|------|------------------------|--------|-------------------|-------------|---------------------------|--------------------------|----------------------------|------------------------------|---------|
| R-01 | ex.: Backup diário do banco | Recuperação | | | 02:00 | DB → storage cifrado | Alta | | log do job | sim (equipe) | n/a | link |
| R-02 | ex.: Sync de extrato bancário | Conciliação | | | 1h/1h | API banco → razão | Alta | | tabela `sync_runs` | sim | sim (chave idem.) | link |

## Backups e continuidade (AUD-43/44)
| Sistema | Escopo | Frequência | Retenção | Cifrado? | Local (separado?) | **Último teste de restauração (data + evidência)** | RPO | RTO |
|---------|--------|-----------|----------|----------|-------------------|-----------------------------------------------------|-----|-----|
| | | | | | | | | |

## Revisão
- Revisado por: … em AAAA-MM-DD · Rotinas sem dono ou sem alerta: … (⇒ issue com prazo)
