---
id: L-0019
titulo: Espera do Postgres efemero olhava so dentro do conteiner: migrate caiu por conexao derrubada na porta publicada
data: 2026-11-12
tipo: quase-erro
gatilho: flaky
severidade: S4
escopo: app:ailow-cloud
categoria: docker
regras: TEST-12, CI-02
status: em-acao
dono: agente
prazo_acao: 2026-11-13
verificar_em: 2026-12-10
nivel_acao: automatizar
recorrencia: 2
---

# L-0019 — Espera do Postgres efemero olhava so dentro do conteiner: migrate caiu por conexao derrubada na porta publicada

## 1. O que deveria acontecer?
O script de ambiente efêmero (`scripts/lib/ambiente-efemero.sh`) só segue para as migrações quando o banco atende de fato pela porta publicada no host, que é por onde as migrações e a API falam. Rodar duas vezes seguidas dá o mesmo resultado.

## 2. O que aconteceu?
Na S13b, depois de duas execuções boas, uma execução do k6 falhou em `npm run migrate` com "Connection terminated unexpectedly", logo após o banco ficar "pronto". A espera usava `pg_isready` dentro do contêiner, que não prova que a porta publicada (proxy do Docker Desktop no Windows) já está aceitando e mantendo conexões. Em seguida, uma tentativa falhou porque o contêiner não existia (Docker oscilando depois que um processo em segundo plano foi encerrado junto com a chamada da ferramenta). Impacto: ~10 min de retrabalho; nenhum dado afetado.

## 3. Por que houve diferença? (fatores contribuintes)
- A prontidão era verificada num caminho diferente do usado depois (dentro do contêiner × porta do host).
- A correção do S13a (esperar "init process complete") resolveu uma causa e escondeu a seguinte: a falha é intermitente e só aparece em parte das execuções.
- Lançar `( ... &)` dentro de uma chamada de ferramenta não sobrevive ao fim da chamada; o correto é `run_in_background`.

## 4. O que manter / o que melhorar?
Manter: o ambiente efêmero compartilhado entre contrato e carga (uma correção vale para os dois). Melhorar: verificar prontidão pelo mesmo caminho do consumidor.

## 5. Ações
| # | Ação (verificável) | Correção ou corretiva | Tipo | Nível (MC-07) | Dono | Prazo | Status |
|---|--------------------|-----------------------|------|---------------|------|-------|--------|
| 1 | `apps/api/scripts/esperar-banco.ts` faz `SELECT 1` pela porta do host e é chamado por `ambiente_subir_postgres` (usado por contrato.sh e carga.sh) | corretiva | prevenir | automatizar | agente | 2026-11-12 | feito |
| 2 | Contrato e carga repetidos depois da mudança: verdes | detectar | detectar | — | agente | 2026-11-12 | feito |
| 3 | Se voltar a falhar no CI em 30 dias, aumentar a espera/repetir o `migrate` e reabrir esta lição | detectar | detectar | padronizar | agente | 2026-12-10 | aberto |

## 6. Verificação de eficácia (MC-10)
- Como vamos saber que funcionou: 0 falhas de `migrate` nas execuções dos jobs `contrato` e `carga-smoke` até 2026-12-10.
- Verificado em: · Evidência: (não verificado ainda; a falha era intermitente, 1 em ~6 execuções locais)

## 7. Padronização (MC-12/13)
- Mudança no harness: nenhuma (a ação está no app, no lib compartilhado).
- Lição ativa para agentes: processo em segundo plano → usar `run_in_background` da ferramenta, não `( ... &)`. Registrado nesta lição; promover a `licoes-ativas.md` se repetir.

## 8. Recorrência (2026-11-12, S14b)
`ops/backup/restore-ensaio.sh` repetiu o erro em outro lugar: esperava o Postgres descartável com `pg_isready` **dentro** do contêiner. A imagem oficial sobe um servidor temporário (só socket Unix) para inicializar e depois reinicia o definitivo; o `pg_isready` respondia no temporário e a restauração falhou com "postgres de ensaio não subiu" (flaky, 1 em 2 execuções). Corrigido esperando por **TCP** (`psql -h 127.0.0.1`), que só o servidor definitivo aceita; 3 execuções seguidas e o canário passaram. Regra que sai daqui: **toda espera de "banco pronto" tem de usar o mesmo caminho do consumidor** (TCP/porta), nunca `pg_isready` por socket; candidata a `licoes-ativas.md` se aparecer uma 3ª vez.
