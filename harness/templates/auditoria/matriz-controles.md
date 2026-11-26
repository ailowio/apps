# Matriz risco–controle–evidência — <sistema>   (AUD-90/91; tier B)

- **Dono do sistema:** … · **Dono dos dados:** … · **Revisão:** trimestral · **Última:** AAAA-MM-DD

| Pilar | Risco | Controle (como mitigamos) | Regra do harness | Tipo (preventivo/detectivo · manual/automático) | Frequência | **Responsável** | **Evidência (o quê e onde fica)** | Retenção | Último teste do controle |
|-------|-------|---------------------------|------------------|--------------------------------------------------|------------|-----------------|------------------------------------|----------|--------------------------|
| Acessos | Ex-colaborador mantém acesso | Revisão trimestral de contas + remoção na saída | AUD-04/05 | detectivo · manual | trimestral | | `docs/auditoria/revisao-acessos/AAAA-Qn.md` + export | 5 anos | |
| Acessos | Usuário lê dado de outro cliente | RLS + teste A×B no CI | AUD-11, TEST-17 | preventivo · automático | a cada PR | | log do CI | 1 ano | |
| Mudanças | Mudança não autorizada em produção | Branch protegida + aprovação ≠ autor + deploy só por pipeline | AUD-22/24 | preventivo · automático | a cada mudança | | PR + CI + log de deploy | 5 anos | |
| Mudanças | Alteração manual não registrada | Alerta de mudança fora do pipeline + registro obrigatório | AUD-24 | detectivo · automático | contínua | | alerta + `registro-mudanca.md` | 5 anos | |
| Rotinas | Backup inútil (nunca restaurado) | Teste de restauração semestral | AUD-43 | detectivo · manual | semestral | | relatório do teste datado | 5 anos | |
| Rotinas | Job falha em silêncio | Alerta de falha com dono | AUD-42 | detectivo · automático | por execução | | log + alerta | 1 ano | |
| Interfaces | Registros perdidos/duplicados entre sistemas | Conciliação de contagem/total + idempotência | AUD-62/66 | detectivo · automático | diária | | relatório de conciliação | 5 anos | |
| Interfaces | Falha de integração ignorada | Fila de rejeitados com dono e prazo | AUD-63 | detectivo · automático | contínua | | painel/fila + tickets | 1 ano | |

> Prazos de retenção acima são **exemplos**: definir com a obrigação legal/contratual do negócio (e a minimização da LGPD).
