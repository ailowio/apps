---
id: L-0040
titulo: Pagina que le arquivos do repo no build quebrou o Docker (contexto allowlist)
data: 2026-11-24
tipo: falha
gatilho: ci-main-vermelho
severidade: S4
escopo: app:ailow-index
categoria: docker
regras: CI-01
status: verificar
dono: agente
prazo_acao: 2026-11-24
verificar_em: 2026-12-24
nivel_acao: automatizar
recorrencia: 1
---

# L-0040 — Pagina que le arquivos do repo no build quebrou o Docker (contexto allowlist)

## 1. O que deveria acontecer?
Todo passo que roda no `npm run build` local rodar igual no `docker build` (o build da imagem de produção).

## 2. O que aconteceu?
A página `/como-e-feito` (V16) lê `scripts/orcamentos-peso.json` e conta arquivos de `test/` e `e2e/` durante o build do Astro. Local, `verify` e E2E passaram. No PR, o job `imagem` falhou (ENOENT): o `.dockerignore` é allowlist e o Dockerfile só copia `src`, `public` e poucos arquivos. Sem impacto em produção (pego no PR).

## 3. Por que houve diferença? (fatores contribuintes)
- O `verify` e o E2E rodam na raiz do repositório; só o `docker build` tem um contexto reduzido. Nada local exercita esse contexto.
- A allowlist do Docker é uma decisão boa (menos superfície), mas o acoplamento "página lê arquivo fora de `src/`" não era visível no momento de escrever a página.
- O Docker estava disponível na máquina e não foi usado antes de abrir o PR.

## 4. O que manter / o que melhorar?
Manter: allowlist no `.dockerignore` e o job `imagem` no PR (foi ele que pegou). Melhorar: provar a imagem antes do PR quando o build passar a ler arquivo novo.

## 5. Ações
| # | Ação (verificável) | Correção ou corretiva | Tipo | Nível (MC-07) | Dono | Prazo | Status |
|---|--------------------|-----------------------|------|---------------|------|-------|--------|
| 1 | Dockerfile copia `scripts/orcamentos-peso.json`, `test`, `e2e` para o estágio de build; `.dockerignore` libera | correção | mitigar | padronizar | agente | 2026-11-24 | feita |
| 2 | `test/v16-como-e-feito.test.ts` reprova se o Dockerfile ou o `.dockerignore` perder essas entradas | corretiva | detectar | automatizar | agente | 2026-11-24 | feita |
| 3 | Quando um passo do build ler arquivo fora de `src/` e `public/`: rodar `docker build .` local antes do PR | corretiva | prevenir | orientar | agente | contínuo | aberta |

## 6. Verificação de eficácia (MC-10)
- Como vamos saber que funcionou: job `imagem` verde no PR da V16 e nenhum PR seguinte com `imagem` vermelho por ENOENT de arquivo do repositório.
- Verificado em: · Evidência:

## 7. Padronização (MC-12/13)
- Mudança no harness (arquivo + entrada no CHANGELOG): nenhuma (ação 2 é mecanismo do app).
- Lição ativa para agentes (se comportamental): não promovida (recorrência 1).
