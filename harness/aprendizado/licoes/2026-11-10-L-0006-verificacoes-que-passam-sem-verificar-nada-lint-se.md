---
id: L-0006
titulo: Verificacoes que passam sem verificar nada (lint sem regras, mutacao sem executar)
data: 2026-11-10
tipo: quase-erro
gatilho: quase-erro
severidade: S4
escopo: app:ailow-cloud
categoria: testes
regras: TEST-08, CI-09, IA-05
status: em-acao
dono: usuário master (execução: agente)
prazo_acao: 2026-11-14
verificar_em: 2026-12-10
nivel_acao: automatizar
recorrencia: 2
---

# L-0006 — Verificacoes que passam sem verificar nada (lint sem regras, mutacao sem executar)

## 1. O que deveria acontecer?
Cada verificação do `verify` e dos testes deveria **poder falhar**: o lint deveria acusar problemas e o teste de mutação (enfraquecer a política RLS e ver os testes quebrarem) deveria de fato aplicar a mutação.

## 2. O que aconteceu?
Na S03 do Ailow Cloud, dois casos de verificação "verde" sem verificar nada, ambos percebidos a tempo, antes do commit:
1. `biome migrate --write` (sugerido pela própria ferramenta) converteu `"recommended": true` em `"preset": "none"`. O `npm run lint` passou a reportar "No fixes applied" e **zero regras ativas**. Percebido ao reler o `biome.json` migrado; corrigido para `"preset": "recommended"` e confirmado que o lint voltou a acusar o aviso pré-existente do web.
2. O teste de mutação usou `python` para editar a migração, mas `python` não existe na máquina (só o alias da loja). A mutação não foi aplicada e os 10 testes continuaram verdes — que seria lido como "testes fortes". Percebido porque `grep -c "USING (true)"` retornou 0; refeito com `sed`: 5 testes falharam, como esperado.

## 3. Por que houve diferença? (fatores contribuintes)
- A ferramenta de migração de configuração mudou a semântica sem avisar (migração automática ≠ equivalência garantida).
- O comando de mutação encadeava passos e seguia adiante após o erro do `python` (o erro apareceu só como texto, não interrompeu o fluxo).
- "Passou na primeira" não é sinal suspeito por padrão: nada no processo exigia provar que a verificação consegue falhar.
- Lacuna no harness: TEST-08 fala de não alterar teste para passar, mas não pede um **canário** (prova de que o gate detecta defeito).

## 4. O que manter / o que melhorar?
- Manter: ler o diff de qualquer arquivo de config gerado/migrado por ferramenta; conferir o resultado da mutação com um comando independente (`grep -c`); o CI "falha de verdade" (o job `imagem` bloqueou 10 HIGH no 1º run — exatamente o comportamento desejado).
- Melhorar: transformar "o gate consegue falhar?" em verificação automática, não em atenção do agente.

## 5. Ações
| # | Ação (verificável) | Correção ou corretiva | Tipo (prevenir/detectar/mitigar) | Nível (MC-07) | Dono | Prazo | Status |
|---|--------------------|-----------------------|----------------------------------|---------------|------|-------|--------|
| 1 | `biome.json` com `preset: recommended` e mutação refeita com `sed` (5 testes falharam) | correção | mitigar | documentar | agente | 2026-11-10 | feito |
| 2 | Canário no `verify` do Ailow Cloud: arquivo de fixture com violação conhecida que o lint **deve** reprovar (teste falha se o lint passar); idem para uma política RLS enfraquecida em teste de mutação reproduzível (script, sem depender de python) | corretiva | detectar | automatizar | agente (sessão S13) | 2026-11-14 | aberto |
| 3 | Item em `licoes-ativas.md`: ao migrar config de ferramenta ou quando uma verificação passar de primeira, provocar uma falha proposital antes de confiar | corretiva | prevenir | orientar | agente | 2026-11-10 | feito |
| 4 | Recorrência na S06 (2026-11-11): a mutação mostrou que os 2 testes de concorrência do estorno (disparados com `Promise.all`) continuavam verdes sem o `FOR UPDATE`, porque a corrida não acontecia de fato. Teste reescrito para segurar a 1ª transação aberta (determinístico); visto vermelho com o `FOR UPDATE` removido. Ainda no mesmo PR: o detector do teste de fronteira acusava o import legítimo, achado por teste do próprio detector | correção | detectar | padronizar | agente | 2026-11-11 | feito |

## 6. Verificação de eficácia (MC-10)
- Como vamos saber que funcionou: o canário existe no `verify`/CI e falha quando a configuração do lint é enfraquecida (testar trocando o preset por `none` numa branch descartável).
- Verificado em: · Evidência:

## 7. Padronização (MC-12/13)
- Mudança no harness (arquivo + entrada no CHANGELOG): avaliar acrescentar à prática de testes (TEST-*) a recomendação "todo gate novo tem um canário que prova que ele reprova" — depois do resultado da ação 2.
- Lição ativa para agentes (se comportamental): item 6 de `aprendizado/licoes-ativas.md`.
