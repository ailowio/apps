# Registro de mudança / release — <sistema> — v<X.Y.Z>   (AUD-20..28)

> Na prática, este registro **é a combinação de**: issue + PR (com template) + CI + tag + CHANGELOG. Use este arquivo só quando a mudança **não** passar por PR (ex.: mudança emergencial, ajuste manual em produção, mudança de configuração/painel). Tudo que muda produção precisa deixar este rastro.

| Campo | Valor |
|-------|-------|
| ID / link da solicitação (issue) | |
| Tipo | ☐ código ☐ migration/schema ☐ função de borda ☐ automação (n8n) ☐ infra/IaC ☐ configuração ☐ permissão ☐ **emergencial** |
| Descrição e motivo de negócio | |
| Solicitante · Dono do processo | |
| Autor da mudança | |
| **Aprovador (≠ autor)** · data | |
| Link do PR / commit / tag / versão | |
| Evidência de testes (link do CI) | |
| Aceite do dono do processo (se impacto de negócio) | |
| Ambiente(s) de teste/homologação usados | |
| Data/hora do deploy em produção · executor | |
| Plano de rollback · testado? | |
| Verificação pós-deploy (smoke/painel) · resultado | |
| Impacto em contrato/interface/dados? | |

## Se emergencial (AUD-25)
- Quem autorizou: … · Motivo/urgência: … · Registro feito em: …
- **Revisão posterior** (por outra pessoa) até AAAA-MM-DD: ☐ feita — conclusão: …

## Se mudança manual em produção (AUD-24)
- Comando/ação exata executada (colar o SQL/ação): …
- Backup/ponto de restauração antes: …
- Log/print comprovando a execução: …
