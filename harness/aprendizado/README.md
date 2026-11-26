# Aprendizado — registro de lições do harness

Aqui as falhas viram melhoria (prática [`../practices/melhoria-continua.md`](../practices/melhoria-continua.md), regras `MC-*`).

| Item | O que é |
|------|---------|
| [`licoes/`](licoes/) | Uma lição por arquivo (`AAAA-MM-DD-L-NNNN-slug.md`), com cabeçalho estruturado e as 4 perguntas do After Action Review |
| [`licoes-ativas.md`](licoes-ativas.md) | Até 25 orientações curtas para agentes, **carregadas em toda sessão** |
| [`../CHANGELOG.md`](../CHANGELOG.md) | Mudanças do harness, cada uma ligada à lição ou decisão que a motivou |

## Comandos
```bash
node harness/scripts/licoes.mjs status          # painel
node harness/scripts/licoes.mjs nova "<título>" # registrar
node harness/scripts/licoes.mjs check           # erro se houver ação/verificação vencida
node harness/scripts/check-harness.mjs          # consistência do harness
```

## Fluxo em uma linha
gatilho → registrar (≤ 1 dia) → analisar sem culpa → ação no maior nível possível (eliminar > automatizar > padronizar > documentar > orientar) → verificar eficácia → padronizar no harness / lição ativa → revisões semanal, mensal e trimestral.

Lições de um app específico ficam no próprio app (`docs/licoes/`, mesmo template). As generalizáveis sobem para cá.
