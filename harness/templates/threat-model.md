# Threat model (1 página): <serviço> — rev. AAAA-MM-DD

*(Tier B. Revisar quando a arquitetura, a superfície de ataque ou os dados mudarem. Uma folha por serviço, mantida — vale mais que 100 páginas esquecidas.)*

## 1. O que estamos construindo?
Descrição + diagrama de contexto (Mermaid). Ativos: dados sensíveis, credenciais, dinheiro. Fronteiras de confiança.

## 2. O que pode dar errado?
| # | Ameaça | Categoria (OWASP/STRIDE) | Probabilidade | Impacto |
|---|--------|--------------------------|---------------|---------|
| 1 | Atacante forja requisição de confirmação (webhook) | Spoofing / Injection | M | A |
| 2 | Logs vazam dados de cartão/PII | Exposição de dados | M | A |
| 3 | Dependência com vulnerabilidade conhecida | Componente vulnerável | A | M |
| 4 | Usuário B lê pedido do usuário A mudando o ID | Controle de acesso quebrado | A | A |
| 5 | Chave de serviço vaza do repositório/CI | Segredos | M | A |

## 3. O que vamos fazer a respeito?
| # | Mitigação | Regra do harness | Dono |
|---|-----------|------------------|------|
| 1 | Validar assinatura de webhook | SEC-04 | |
| 2 | Mascarar na origem; teste de log sem PII | SEC-16 | |
| 3 | SCA + Dependabot + lockfile | SEC-10 | |
| 4 | Checar dono do recurso; 404 genérico | SEC-04 | |
| 5 | Secret scan pre-commit+CI; OIDC | SEC-05/08 | |

## 4. Como saberemos que fizemos um bom trabalho?
Testes automatizados que **falham** quando a mitigação é removida (assinatura corrompida ⇒ 4xx; usuário B ⇒ 403/404) · scanners sem críticos não documentados · alertas.

## Riscos aceitos (com dono e data de revisão)
