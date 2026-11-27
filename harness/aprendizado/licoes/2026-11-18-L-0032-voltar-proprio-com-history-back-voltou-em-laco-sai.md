---
id: L-0032
titulo: Voltar proprio com history.back() voltou em laço, saiu com dialog aberto e andou 2 telas no toque duplo
data: 2026-11-18
tipo: falha
gatilho: outro
severidade: S3
escopo: app:ailow-index
categoria: testes
regras: TEST-06, UXM-03, L-0006
status: verificar
dono: usuário master (execução: agente)
prazo_acao: 2026-11-18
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

# L-0032 — Voltar proprio com history.back() voltou em laço, saiu com dialog aberto e andou 2 telas no toque duplo

## 1. O que deveria acontecer?
A seta "Voltar" das páginas internas do ailow-index volta exatamente uma tela, sem laço, e o Voltar do sistema com um overlay aberto (dialog do avatar) fecha o overlay em vez de sair da página.

## 2. O que aconteceu?
Em 2026-11-18, testando o preview local antes do deploy, o usuário relatou "o voltar às vezes não funciona". A S12c reproduziu com E2E 3 defeitos (a S05 tinha testado só os caminhos home → ícone → página):
- label → "Todo o feed" (página do autor) → seta: `history.back()` voltava à label de onde o usuário saiu (laço);
- Voltar do sistema com o dialog aberto em `/apresentacao`: saía da página;
- toque duplo na seta: 2 `history.back()`, andava 2 telas.
Nada em produção (o site ainda não estava no ar). Correção no PR #21 do ailow-index.

## 3. Por que houve diferença? (fatores contribuintes)
- A regra da seta ("referrer do site ⇒ history.back()") foi desenhada para o fluxo da home e não considerou navegação entre irmãs/subpáginas.
- Overlays (dialog) entraram depois (S09) sem entrada própria no histórico; o critério de aceite do dialog não incluía o Voltar do sistema.
- Os E2E de navegação cobriam caminhos felizes; não havia uma matriz de histórico (subpágina, overlay, toque duplo, bfcache).

## 4. O que manter / o que melhorar?
- Manter: reproduzir com E2E vermelho antes de corrigir; matriz de hipóteses H1–H7 (só 3 reproduziram; as outras ficaram como guarda).
- Melhorar: todo "voltar" próprio e todo overlay novo nasce com E2E de histórico.

## 5. Ações
| # | Ação (verificável) | Correção ou corretiva | Tipo (prevenir/detectar/mitigar) | Nível (MC-07) | Dono | Prazo | Status |
|---|--------------------|-----------------------|----------------------------------|---------------|------|-------|--------|
| 1 | Seta ignora referrer que é subpágina da atual; trava de toque duplo rearmada no `pageshow`; dialog com `pushState` e `popstate` que fecha | correção | prevenir | eliminar | agente | 2026-11-18 | feito (ailow-index #21) |
| 2 | `e2e/voltar-regressao.e2e.ts` (11 cenários × 2 projetos) no job `e2e` obrigatório do CI; canário: sem a correção, 6 falhas | corretiva | detectar | automatizar | agente | 2026-11-18 | feito |

## 6. Verificação de eficácia (MC-10)
- Como vamos saber que funcionou: nenhum relato novo de Voltar no ailow-index após o deploy; gesto real de borda no Android/iOS conferido no aparelho (o Playwright só emula `goBack`).
- Verificado em: · Evidência:

## 7. Padronização (MC-12/13)
- Mudança no harness (arquivo + entrada no CHANGELOG): nenhuma por enquanto; se recorrer em outro app, vira item em `practices/` (UXM) com a matriz de histórico.
- Lição ativa para agentes (se comportamental): não (a ação 2 é automática no app).
