---
id: L-0015
titulo: Rótulo de botão cortado em 360 px só aparece no navegador (botões lado a lado)
data: 2026-11-11
tipo: falha
gatilho: outro
severidade: S3
escopo: app:ailow-cloud
categoria: testes
regras: TEST-01, CODE-01
status: em-acao
dono: usuário master (execução: agente)
prazo_acao: 2026-11-16
verificar_em: 2026-12-10
nivel_acao: automatizar
recorrencia: 4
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

# L-0015 — Rótulo de botão cortado em 360 px só aparece no navegador (botões lado a lado)

## 1. O que deveria acontecer?
Toda tela cabe em 360 × 640 sem texto cortado (DS: alvos ≥ 48 px, nome nunca truncado), já na primeira versão.

## 2. O que aconteceu?
- S07: o rótulo "Continuar" do assistente era cortado (padding do botão). Achado só na conferência com Playwright.
- S08: "Gerar PDF" (ícone + dois botões de largura igual) e o par "Novo produto" + "Etiquetas" lado a lado tinham o rótulo cortado em 360 px. `verify` verde; achado só pela medição `scrollWidth > clientWidth` no navegador (script fora do repositório). Corrigido antes do commit (botões empilhados / botão principal com a sobra da linha).
- Impacto: retrabalho; nenhum usuário afetado.
- **Recorrência 3 (2026-11-20, `app:ailow-index`, F0):** a home ganhou frase + botão; o E2E existente "6 ícones inteiros em 360x640" passou com a 2ª fileira escondida atrás do rodapé, porque só comparava o fim do ícone com a altura da janela. Achado no screenshot, antes do commit. O mesmo aconteceu na moldura do desktop (título em `vw` dentro de uma moldura de largura fixa).
- **Recorrência 4 (2026-11-20, `app:ailow-index`, V14):** a seção nova "IA no seu negócio" pôs o nome inteiro no título do cabeçalho (`.app-titulo`, 164 px livres em 360 px): 226 px de texto, cortado com reticências. Os E2E de rolagem horizontal e de "nada passa do contêiner" passaram (o corte é interno, por `text-overflow`). Achado no screenshot; o primeiro nome curto ("IA no negócio", 173 px) foi escolhido sem medir e só o E2E novo da V14 pegou. Corrigido para "IA por setor", medido antes.

## 3. Por que houve diferença? (fatores contribuintes)
- Testes do web são de regras puras (vitest/jsdom): não medem layout.
- A medição de 360 px roda num script descartável no scratchpad, a cada sessão, não no CI.
- Mantine `Group grow` divide a largura igualmente e o rótulo é cortado com reticências invisíveis (sem erro, sem aviso).
- Padrão "dois botões lado a lado" parece caber no desktop em que a tela é escrita.

## 4. O que manter / o que melhorar?
- Manter: a medição no navegador nos 2 temas pegou os 3 casos antes do commit.
- Melhorar: tornar a medição um teste do repositório que reprova sozinho.

## 5. Ações
| # | Ação (verificável) | Correção ou corretiva | Tipo (prevenir/detectar/mitigar) | Nível (MC-07) | Dono | Prazo | Status |
|---|--------------------|-----------------------|----------------------------------|---------------|------|-------|--------|
| 1 | Corrigir os 3 rótulos cortados da S08 (PR da S08) | correção | mitigar | — | agente | 2026-11-11 | feito |
| 2 | E2E Playwright no repositório (S13): percorre as telas em 360 × 640 nos 2 temas e reprova com texto cortado, rolagem horizontal ou alvo < 48 px | corretiva | detectar | automatizar | usuário master (execução: agente) | 2026-11-16 | aberta |
| 3 | Até a ação 2: lição ativa "botões lado a lado em 360 px" | corretiva | prevenir | orientar | agente | 2026-11-11 | feito |
| 4 | ailow-index: E2E que mede o fim de cada ícone contra o **fim da área visível do conteúdo e o topo do rodapé** (não contra a janela), em 360x640 e 1280x800 (`e2e/f0-trilha-rapida.e2e.ts`); vermelho antes da correção (628 > 584 px; 728 > 704 px) | corretiva | detectar | automatizar | agente | 2026-11-20 | feito |
| 5 | Regra para a lição ativa 12: "dentro da janela" não é "visível"; medir contra o contêiner que recorta e contra o que fica por cima (rodapé, barra fixa) | corretiva | prevenir | orientar | agente | 2026-11-20 | feito |
| 6 | ailow-index V14: E2E "o título do cabeçalho cabe inteiro" (`scrollWidth ≤ clientWidth` do `.app-titulo` em 360 px) nas páginas da V14; vermelho com "IA no negócio" (173 > 164) | corretiva | detectar | automatizar | agente | 2026-11-20 | feito |
| 7 | ailow-index: estender a guarda da ação 6 a todas as páginas com o layout `App` (todos os ids de `apps.ts`), para que seção nova com nome longo reprove sozinha | corretiva | prevenir | automatizar | agente (sessão de UI seguinte, V15) | 2026-11-27 | aberta |

## 6. Verificação de eficácia (MC-10)
- Como vamos saber que funcionou: a S09/S10 não registram rótulo cortado achado só na conferência manual; o E2E da S13 reprova com uma mutação (rótulo longo plantado).
- Verificado em: · Evidência:

## 7. Padronização (MC-12/13)
- Mudança no harness (arquivo + entrada no CHANGELOG): lição registrada; E2E é do app (S13).
- Lição ativa para agentes (se comportamental): item 12 de `licoes-ativas.md`.
