---
id: L-0025
titulo: E2E so contra o banco de dev acumulado escondeu falhas do ambiente do CI (catalogo so em dev, dados ausentes, limite de login)
data: 2026-11-13
tipo: falha
gatilho: flaky
severidade: S3
escopo: app:ailow-cloud
categoria: testes
regras: TEST-09
status: em-acao
dono: usuário master (execução: agente)
prazo_acao: 2026-11-20
verificar_em: 2026-12-13
nivel_acao: automatizar
recorrencia: 2
---

# L-0025 — E2E so contra o banco de dev acumulado escondeu falhas do ambiente do CI

## 1. O que deveria acontecer?
Todo teste E2E passa tanto contra o dev quanto no ambiente efêmero do CI (`scripts/e2e.sh`: banco limpo, build de produção), e não depende de dados acumulados nem de rotas que só existem em dev.

## 2. O que aconteceu?
Durante a rodada UX mobile (S01–S15), os sub-agentes validaram os E2E só contra o banco de dev. Resultado:
- Testes dependiam do volume de dados: com centenas de "Peça E2E…" a lista de Produtos truncava em 200 e 7 testes de `produtos-crud` falharam; já no banco limpo, o teste de paginação de Etiquetas não achava itens suficientes.
- 6 testes (`grade-popup`) abriam `/?catalogo`, rota que só existe no build de dev; só o `e2e.sh` (bundle de produção) revelou, depois da S14, com 9 falhas de 115.
- O limite de 10 logins/min da API derrubava a suíte completa; foi corrigido no `dev-api` (limite alto só fora de produção) e documentado no `e2e/README.md`.
- Paginar uma lista quebrou testes antigos que a percorriam sem buscar.
Impacto: retrabalho (S16) e risco de abrir o PR com o CI vermelho. Nada chegou ao CI.

**Recorrência 2 (2026-11-18, app:ailow-index):** o 1º CI da `main` falhou no `verify`: `test/conteudo-paginas.test.ts` varre `src/content/`, pasta que só existia vazia no disco local (o git não versiona pasta vazia). Mesma família: o dev tinha um estado que o checkout limpo do CI não tem. Correção: `src/content/prs/.gitkeep` (PR #1 do ailow-index), com a falha reproduzida antes apagando a pasta local. Ação de nível mais alto possível: rodar o `verify` num clone limpo (`git clone` local + `npm ci`) antes do 1º push de um app novo; candidato a item do `checklists/novo-app.md` se recorrer de novo.

## 3. Por que houve diferença? (fatores contribuintes)
- A prova limpa (`e2e.sh`) pesa na máquina (Docker, ~8 min, muita memória); foi morta por falta de memória na S14a e o Docker caiu depois, então a rodada foi empurrada para o fim.
- Cada sessão rodava a suíte contra o dev por ser mais rápido e disponível.
- Não havia regra explícita de que os testes devem criar os dados de que precisam, com nomes únicos, e buscar por eles.
- O catálogo de componentes (`?catalogo`) é conveniente para testar, mas não existe em produção.

## 4. O que manter / o que melhorar?
- Manter: E2E que conferem a persistência pela API; `e2e.sh` como prova do ambiente do CI.
- Melhorar: rodar o `e2e.sh` (ou um build de produção local) a cada duas ou três sessões, não só no fim; testes criam seus dados com prefixo único e filtram por ele; nada de depender de rotas só de dev.

## 5. Ações
| # | Ação (verificável) | Correção ou corretiva | Tipo (prevenir/detectar/mitigar) | Nível (MC-07) | Dono | Prazo | Status |
|---|--------------------|-----------------------|----------------------------------|---------------|------|-------|--------|
| 1 | S16: reescrever os testes que dependem de `/?catalogo` e de dados acumulados; provar no `e2e.sh` | Corretiva | Prevenir | Padronizar | agente | 2026-11-14 | em andamento |
| 2 | Item 19 em `licoes-ativas.md`: E2E precisa passar no ambiente do CI; criar os próprios dados; não usar rotas só de dev | Corretiva | Prevenir | Orientar | agente | 2026-11-13 | feito |
| 3 | Lint/gate simples: falhar se um `*.e2e.ts` contiver `?catalogo` (grep no `verify` ou no CI) | Corretiva | Detectar | Automatizar | usuário master | 2026-11-30 | proposta |

## 6. Verificação de eficácia (MC-10)
- Como vamos saber que funcionou: o job `e2e` do PR roda verde no primeiro push, sem reexecução.
- Verificado em: · Evidência:

## 7. Padronização (MC-12/13)
- Mudança no harness (arquivo + entrada no CHANGELOG): `aprendizado/licoes-ativas.md`, item 19.
- Lição ativa para agentes (se comportamental): sim, item 19.
