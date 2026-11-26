# Postmortem (sem culpa): <título curto> — AAAA-MM-DD

- **Severidade:** … · **Duração:** hh:mm · **Detecção:** alerta / usuário / acaso · **Redator:** …
- **Princípio:** investigamos *condições do sistema*, não pessoas.

## 1. O que aconteceu
Resumo em 3–5 frases.

## 2. Impacto
Quem/quantos foram afetados, por quanto tempo; dinheiro/dados/SLO (error budget consumido: __%).

## 3. Linha do tempo (UTC-3)
| Hora | Evento |
|------|--------|
| 14:10 | Deploy 2.7.1 |
| 14:12 | p95 de /checkout sobe de 300 ms para 2,4 s |
| … | … |
*(Se rascunhada por IA: um humano validou a ordem e as causas.)*

## 4. Por que aconteceu (cadeia de condições)
Fatores que permitiram o erro: mudança sem teste · alerta que não disparou · runbook desatualizado · cansaço/plantões… Não pare na primeira causa.

## 5. O que deu certo / o que deu sorte

## 6. Perguntas que ficaram sem resposta
*(Cada uma costuma revelar lacuna de instrumentação.)*

## 7. Ações
| # | Ação (concreta, verificável) | Dono | Prazo | Regra/Runbook/Alerta |
|---|------------------------------|------|-------|----------------------|
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
*(Mínimo 3. "Ter mais cuidado" não é ação.)*

## 8. Lição para o harness (MC-21)
- Lição(ões) registradas no registro: `L-____` (`node harness/scripts/licoes.mjs nova "<título>"`)
- Nível das ações (MC-07): eliminar · automatizar · padronizar · documentar · orientar — justificar se ficou em documentar/orientar
- Verificação de eficácia em: AAAA-MM-DD
- Mudança no harness (PR + `CHANGELOG.md`): …
