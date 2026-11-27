---
id: L-0022
titulo: Apagou o tenant de teste ao fim do plano sem reconfirmar se o usuário ainda precisava dele
data: 2026-11-12
tipo: correcao-agente
gatilho: correcao-agente
severidade: S4
escopo: app:ailow-cloud
categoria: processo
regras: AUD-24, IA-05
status: em-acao
dono: usuário master (execução: agente)
prazo_acao: 2026-11-20
verificar_em: 2026-12-10
nivel_acao: orientar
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

# L-0022 — Apagou o tenant de teste ao fim do plano sem reconfirmar se o usuário ainda precisava dele

## 1. O que deveria acontecer?
Ao terminar a medição de carga (S14e), o plano mandava apagar todos os dados de teste. Mas o usuário vai trabalhar na UX/UI logo em seguida e queria o banco de produção **cheio** de dados de teste até acabar. O agente deveria ter perguntado, antes de apagar, se o tenant ainda era útil.

## 2. O que aconteceu?
- O agente seguiu o item 3 do handoff ("apagar TUDO do teste ao final") assim que a decisão sobre o RNF-02 foi tomada, na mesma hora, sem perguntar.
- Minutos depois o usuário pediu para **não apagar** e deixar a limpeza como pendência. Os dados já tinham sido removidos (transação verificada, credencial destruída).
- Impacto: o tenant e as ~5 900 vendas/864 SKUs/200 clientes sintéticos precisam ser recriados (um login do Admin com TOTP pelo usuário, mais uma rodada do k6 para repopular). Nenhum dado real, nenhum segredo exposto.

## 3. Por que houve diferença? (fatores contribuintes)
- O handoff descrevia a limpeza como passo final fixo, e o agente tratou o plano como autorização permanente, em vez de uma intenção que podia ter mudado.
- Apagar dado sintético pareceu "sem risco"; faltou perguntar o que vem depois (a fase de UX/UI que usa os dados).
- A limpeza foi feita junto com a decisão do RNF-02, sem uma pausa para confirmar o estado desejado de produção.

## 4. O que manter / o que melhorar?
- Manter: a limpeza em uma transação com verificação interna e o `shred` das credenciais; o rastro no diário privado.
- Melhorar: antes de qualquer remoção de dados (mesmo de teste, mesmo planejada), confirmar com o usuário se ainda são necessários.

## 5. Ações
| # | Ação (verificável) | Correção ou corretiva | Tipo (prevenir/detectar/mitigar) | Nível (MC-07) | Dono | Prazo | Status |
|---|--------------------|-----------------------|----------------------------------|---------------|------|-------|--------|
| 1 | Lição ativa nº 16 em `licoes-ativas.md` | corretiva | prevenir | orientar | usuário master (execução: agente) | 2026-11-13 | feita |
| 2 | Pendência no plano: recriar o tenant de teste e só apagar quando o usuário terminar UX/UI | corretiva | mitigar | documentar | usuário master | 2026-11-20 | feita (Estado de retomada) |

## 6. Verificação de eficácia (MC-10)
- Como vamos saber que funcionou: na próxima limpeza de dados de teste, o agente pergunta antes de apagar.
- Verificado em: · Evidência:

## 7. Padronização (MC-12/13)
- Mudança no harness (arquivo + entrada no CHANGELOG): `aprendizado/licoes-ativas.md` (item 16).
- Lição ativa para agentes (se comportamental): sim, item 16.
