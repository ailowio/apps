# Matriz de acessos — <sistema>   (AUD-01/03/06)

- **Dono do sistema:** … · **Dono dos dados:** … · **Classificação dos dados:** pessoais? financeiros? · **Última atualização:** AAAA-MM-DD

## 1. Perfis (papéis) e o que cada um pode fazer
| Perfil | Descrição / função | Dados e telas acessíveis | Pode alterar? | Privilegiado? | Justificativa (menor privilégio) |
|--------|--------------------|--------------------------|---------------|---------------|----------------------------------|
| ex.: financeiro-leitor | consulta de lançamentos | contas a pagar/receber | não | não | precisa conciliar, não lançar |
| ex.: admin-db-prod | administração do banco | todo o banco | sim | **sim** | só o responsável técnico |

## 2. Quem tem qual perfil
| Pessoa (nome/e-mail) | Função | Perfil(is) | Concedido em | Solicitado por | **Aprovado por (dono)** | MFA? | Próxima revisão |
|----------------------|--------|------------|--------------|----------------|-------------------------|------|-----------------|
| | | | | | | | |

## 3. Contas privilegiadas e de serviço (AUD-06/09)
| Conta / credencial | Tipo (admin, service_role, token CI, API) | Dono | Escopo | Criada em | Rotação (prazo/última) | Onde é guardada |
|--------------------|-------------------------------------------|------|--------|-----------|------------------------|-----------------|
| | | | | | | |

## 4. Regras
- Conta nominal; sem compartilhamento. Concessão só com aprovação do dono registrada aqui (ou no ticket linkado).
- Saída/mudança de função ⇒ ajuste/remoção em até **__ dia(s)** (definir).
- Acesso de emergência: quem autoriza, como é registrado, revisão em até **__ dias**.
