# Registro de feature flag

| Campo | Valor |
|-------|-------|
| Nome | `FLAG_NOVO_CALCULO_FRETE` |
| Dono | … |
| Criada em | AAAA-MM-DD |
| Objetivo | Separar deploy de release do novo cálculo de frete |
| Padrão (default) | desligada |
| Escopo de liberação | região piloto → 2ª região → todas (ou % de usuários) |
| Critério para avançar | erro < 1 % e p95 ≤ X por Y horas |
| **Gatilho de reversão** | erro > 1 % na região piloto ⇒ desligar flag (sem novo deploy) + avisar |
| Observação mínima antes de remover o código antigo | N dias após 100 % |
| **Data de remoção (flag + caminho antigo)** | AAAA-MM-DD |
| Testes | casos com flag ligada **e** desligada |

Regras: toda flag tem dono e data de remoção (OPS-03). Flag esquecida = dívida (dois comportamentos por anos, casos de teste multiplicados).

```ts
const flags = { novoCalculoFrete: process.env.FLAG_NOVO_FRETE === "true" };
export const calcularFrete = (p: Pedido) => flags.novoCalculoFrete ? calcularFreteV2(p) : calcularFreteV1(p);
```
