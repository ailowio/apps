---
id: L-0023
titulo: Pipeline de deploy so cobre troca de versao: mesma tag e limite do db junto com a api falharam
data: 2026-11-12
tipo: falha
gatilho: rollback
severidade: S4
escopo: app:ailow-cloud
categoria: deploy
regras: OPS-04, OPS-05, OPS-11
status: verificar
dono: usuário master (execução: agente)
prazo_acao: 2026-11-20
verificar_em: 2026-12-10
nivel_acao: automatizar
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

# L-0023 — Pipeline de deploy só cobre troca de versão: mesma tag e limite do db junto com a api falharam

## 1. O que deveria acontecer?
Para uma medição pontual (S14e) a stack deveria receber limites de CPU maiores pelo mesmo pipeline do deploy e depois voltar aos originais, com o script fechando limpo e reportando o resultado verdadeiro.

## 2. O que aconteceu?
- Dois runs do `Deploy` da **mesma tag** `v1.0.1` (só para mudar limites) terminaram com "reversão NÃO confirmada" (exit 21), embora a produção estivesse de pé.
- 1º run: o limite do `db` mudou junto com o da `api`; o `db` reiniciou, a nova tarefa da `api` não resolveu o nome `db` (`EAI_AGAIN`), saiu com código 1 e o Swarm reverteu só a `api` (`rollback_completed`). Funcionou como projetado.
- 2º run: `api` e `db` já estavam como pedido, mas o script esperou 300 s: com a mesma tag o `web` não muda e nunca fica `UpdateStatus=completed`.
- Em ambos o script não tentou reverter, pois a "tag anterior" era igual à pedida, e ao ver `rollback_started` saiu sem esperar `rollback_completed`. Impacto: 3 aprovações do usuário, ~15 min, nenhuma indisponibilidade relevante nem perda de dado (backup pré-deploy a cada run).

## 3. Por que houve diferença? (fatores contribuintes)
- O `deploy.sh` e o `deploy-test.sh` foram desenhados e testados só para **troca de versão** (tag nova); mesma tag e mudança só de configuração nunca foram caso de teste.
- Nenhum teste cobre "o Swarm reverteu sozinho" nem a ordem `db` antes de `api` quando o `db` é reiniciado.
- O agente usou o pipeline para um caso fora do desenho, sem antes ler o `deploy.sh` com esse caso em mente.

## 4. O que manter / o que melhorar?
- Manter: `failure_action: rollback` do Swarm, o backup antes de cada deploy, a aprovação humana, e o registro de cada mudança manual no diário privado.
- Melhorar: o script reconhecer "mesma tag" (só reaplica e confere saúde de `api`/`web` sem exigir atualização do `web`), esperar o fim da reversão do Swarm, e reportar o estado real em vez de "não confirmada" quando `/health` está 200 na tag pedida.

## 5. Ações
| # | Ação (verificável) | Correção ou corretiva | Tipo (prevenir/detectar/mitigar) | Nível (MC-07) | Dono | Prazo | Status |
|---|--------------------|-----------------------|----------------------------------|---------------|------|-------|--------|
| 1 | Corrigir `ops/deploy/deploy.sh` com teste primeiro (casos em `scripts/deploy-test.sh`: mesma tag; reversão do Swarm; `db` e `api` em passos separados) | corretiva | prevenir | automatizar | usuário master (execução: agente) | 2026-11-20 | feita: 3 cenários (vermelho 3 falhas → verde 38/38; canário ok); o caso "`db` e `api` separados" ficou como regra documentada, não automatizada |
| 2 | Registrar a limitação e a regra "limite/imagem do `db` não vai junto com a `api`" em `rollback.md` e `deploy.md` | corretiva | mitigar | documentar | usuário master (execução: agente) | 2026-11-13 | feita (PR da S14e) |
| 3 | Lição ativa nº 17 | corretiva | prevenir | orientar | usuário master (execução: agente) | 2026-11-13 | feita |

## 6. Verificação de eficácia (MC-10)
- Como vamos saber que funcionou: o `deploy-test.sh` ganha os casos (vermelho antes, verde depois) e um deploy real de mudança só de configuração termina com exit 0.
- Verificado em: · Evidência:

## 7. Padronização (MC-12/13)
- Mudança no harness (arquivo + entrada no CHANGELOG): `aprendizado/licoes-ativas.md` (item 17); a correção do script fica no app (`ops/deploy/`).
- Lição ativa para agentes (se comportamental): sim, item 17.
