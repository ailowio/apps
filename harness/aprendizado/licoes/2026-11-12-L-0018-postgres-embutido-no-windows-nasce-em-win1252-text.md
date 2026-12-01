---
id: L-0018
titulo: Postgres embutido no Windows nasce em WIN1252: texto com emoji dava 500 só nos testes locais
data: 2026-11-12
tipo: achado-auditoria
gatilho: outro
severidade: S3
escopo: app:ailow-cloud
categoria: testes
regras: TEST-12, ENV-02
status: em-acao
dono: usuário master
prazo_acao: 2026-11-16
verificar_em: 2026-12-10
nivel_acao: eliminar
recorrencia: 1
---
<!--
Campos (MC-01..MC-11):
  tipo:        falha | quase-erro | acerto | achado-auditoria | correcao-agente
  gatilho:     incidente | bug-producao | ci-main-vermelho | flaky | rollback | correcao-agente |
               violacao-regra | achado-auditoria | quase-erro | doc-errada | outro
  severidade:  S1 (dados/dinheiro/vazamento/parado) · S2 (usuários afetados) · S3 (interno/retrabalho) · S4 (quase-erro/atrito)
  escopo:      harness | app:<nome>
  categoria:   testes · hooks · docker · ci · seguranca · docs · deploy · dados · ia · auditoria · processo · outro
  regras:      IDs relacionados, separados por vírgula (ex.: TEST-09, SEC-01)
  status:      aberta | em-acao | verificar | encerrada | sem-acao
  datas:       AAAA-MM-DD
  nivel_acao:  eliminar | automatizar | padronizar | documentar | orientar   (MC-07: o mais alto possível)
Sem culpa (MC-03). Sem segredos/PII (MC-20).
-->

# L-0018 — Postgres embutido no Windows nasce em WIN1252: texto com emoji dava 500 só nos testes locais

## 1. O que deveria acontecer?
Os testes de integração e o `dev:db` deveriam rodar num Postgres parecido com o de produção (Docker, UTF-8), para que "bug só aqui" não esconda nem invente falha com texto real (nome de cliente com acento, emoji, caractere fora do Latin-1).

## 2. O que aconteceu?
Na S13a, ao escrever um teste para o caractere nulo (U+0000) que o Schemathesis fez a API devolver 500, um teste de controle com texto normal ("Sutiã 😀") também deu 500. O Postgres embutido (`embedded-postgres`) do Windows foi criado com a codificação do sistema (`WIN1252`) e recusa o emoji (`character with byte sequence 0xf0 0x9f 0x98 0x80 in encoding "UTF8" has no equivalent in encoding "WIN1252"`). Em produção e no CI o Postgres é o do Docker (UTF-8), então o defeito só existia na máquina local. Nenhum dado real foi afetado; os testes locais é que não representavam a produção para texto fora do Latin-1.

## 3. Por que houve diferença? (fatores contribuintes)
- O `initdb` herda a codificação e o locale do sistema operacional; o `embedded-postgres` não define nada por padrão.
- Nenhum teste usava caractere fora do Latin-1, então ninguém viu a diferença por oito sessões.
- O harness pede Postgres real nos testes (TEST-12) e versões iguais (ENV-02), mas não pedia igualar codificação e collation.
- O achado só apareceu porque um teste de controle usou emoji; o fuzz não o gera de forma determinística.

## 4. O que manter / o que melhorar?
Manter: Postgres real nos testes, e o teste de controle com texto "normal" ao lado do caso de erro. Melhorar: o cluster embutido precisa nascer em UTF-8 com collation que trate acento (a unicidade do app usa `lower(btrim(nome))`).

## 5. Ações
| # | Ação (verificável) | Correção ou corretiva | Tipo (prevenir/detectar/mitigar) | Nível (MC-07) | Dono | Prazo | Status |
|---|--------------------|-----------------------|----------------------------------|---------------|------|-------|--------|
| 1 | `INITDB_FLAGS` (`--encoding=UTF8 --locale-provider=icu --icu-locale=pt-BR --locale=C`) em `test/global-setup.ts` e `scripts/dev-db.ts`; teste `entrada-segura` com "Sutiã 😀" passa; 753 testes da API verdes | Correção | Prevenir | Eliminar | usuário master | 2026-11-12 | feito |
| 2 | Recriar o cluster do `dev:db` (a flag só vale para cluster novo): apagar `.dev-data/pg` e rodar `dev:seed` | Corretiva | Prevenir | Eliminar | usuário master | 2026-11-16 | aberta (decisão do usuário: apaga dados de dev) |

## 6. Verificação de eficácia (MC-10)
- Como vamos saber que funcionou: o teste com emoji passa no Windows e no CI; `SHOW server_encoding` do cluster novo é `UTF8`.
- Verificado em: 2026-11-12 (cluster de teste novo) · Evidência: 753 testes da API verdes; o teste de controle "Sutiã 😀" passou de 500 para 201. O `dev:db` existente continua em WIN1252 até ser recriado (ação 2).

## 7. Padronização (MC-12/13)
- Mudança no harness (arquivo + entrada no CHANGELOG): nenhuma; a regra de paridade já cobre o caso, e a correção é mecanismo no app (`apps/api/scripts/embedded-flags.ts`).
- Lição ativa para agentes (se comportamental): não aplicável (a ação é eliminar, não orientar).
