# Inventário de interfaces e integrações — <sistema>   (AUD-60..69)

| ID | Interface | Origem → Destino | Dados trafegados (e classificação) | Método/protocolo | Frequência | Autenticação · escopo da credencial · rotação | Contrato/mapeamento (link) | Dono | Criticidade |
|----|-----------|------------------|------------------------------------|------------------|-----------|-----------------------------------------------|----------------------------|------|-------------|
| I-01 | ex.: Cobrança (provedor de pagamento) | App → Provedor (e webhook de volta) | cliente, valor, status (financeiro/pessoal) | HTTPS/REST + webhook assinado | tempo real | token por ambiente · mínimo · 90d | `docs/interfaces/I-01.md` | | Alta |
| I-02 | ex.: Emissão de NF-e | App → ERP/emissor | pedido, impostos | HTTPS/REST | por pedido | | | | Alta |

## Controles de integridade por interface (AUD-62/63/65/66/67)
| ID | Controle de **completude/exatidão** (contagem, total de controle, hash) | Idempotência (chave) | Validação na entrada (schema) | Tratamento de erro/rejeitados (fila · dono · prazo) | Conciliação periódica (com quê · frequência · última evidência) | Log de execução (onde · retenção) |
|----|------------------------------------------------------------------------|----------------------|-------------------------------|-----------------------------------------------------|---------------------------------------------------------------|-----------------------------------|
| I-01 | | | | | | |

## Transformações e mapeamento de campos (AUD-61)
| Campo origem | Campo destino | Regra/conversão | Campo descartado? (por quê) |
|--------------|---------------|-----------------|-----------------------------|
| | | | |

## Fornecedor / terceiro (AUD-68)
| Terceiro | Contrato/SLA | Onde ficam os dados | Atestado de segurança (SOC 2/ISO 27001…) · validade | Plano de saída | Última reavaliação |
|----------|--------------|---------------------|-------------------------------------------------------|----------------|--------------------|
| | | | | | |
