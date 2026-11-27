---
id: L-0035
titulo: Fonte oficial em página por JS ou PDF ficou ilegível e o requisito virou não verificado
data: 2026-11-20
tipo: quase-erro
gatilho: quase-erro
severidade: S4
escopo: app:ailow-index
categoria: ia
regras: IA-02, IA-05
status: aberta
dono: usuário master (execução: agente)
prazo_acao: 2026-12-04
verificar_em: 2026-12-18
nivel_acao: padronizar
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

# L-0035 — Fonte oficial em página por JS ou PDF ficou ilegível e o requisito virou não verificado

## 1. O que deveria acontecer?
Na V04 do ailow-index (`/educacao`), ler na fonte oficial (site da entidade) os requisitos de credenciamento do Sistema S antes de escrever qualquer requisito na página.

## 2. O que aconteceu?
O WebFetch das páginas do Sebrae devolveu só o rodapé (conteúdo montado por JS) e o edital em PDF veio sem texto legível (sem `pdftoppm` nem Python na máquina). A busca trouxe só títulos e resumos de editais, que não contam como leitura. Resultado correto, mas pobre: o requisito ficou "não verificado" e a página diz só "consulte a sua instituição". Nada errado foi publicado.

## 3. Por que houve diferença? (fatores contribuintes)
- O WebFetch não executa JS; portais grandes (Sebrae) montam o conteúdo no navegador.
- Sem leitor de PDF instalado (pdftoppm, Python) e sem receita no harness para extrair texto de PDF baixado.
- O Playwright do próprio app (Chromium) renderiza página com JS, mas não havia receita pronta para usá-lo como leitor de fonte oficial; com o tempo da sessão, a escolha foi omitir.

## 4. O que manter / o que melhorar?
- Manter: omitir em vez de afirmar; registrar URLs tentadas e a data no PR; teste que trava `FONTES_CREDENCIAMENTO_LIDAS = []` e proíbe "credenciado".
- Melhorar: ter uma receita de leitura de fonte oficial que renderize JS e extraia PDF.

## 5. Ações
| # | Ação (verificável) | Correção ou corretiva | Tipo (prevenir/detectar/mitigar) | Nível (MC-07) | Dono | Prazo | Status |
|---|--------------------|-----------------------|----------------------------------|---------------|------|-------|--------|
| 1 | Script `harness/scripts/ler-fonte.mjs <url>` que abre a página no Chromium do Playwright (espera a rede parar) e imprime o texto visível, com a data; PDF via `pdfjs-dist` se o usuário aprovar a dependência | corretiva | prevenir | padronizar | usuário master (execução: agente) | 2026-12-04 | aberta |

## 6. Verificação de eficácia (MC-10)
- Como vamos saber que funcionou: a próxima sessão que precisar de fonte oficial (credenciamento, V14) lê a página do Sebrae/SENAI com o script e cita trecho + URL + data no PR.
- Verificado em: · Evidência:

## 7. Padronização (MC-12/13)
- Mudança no harness (arquivo + entrada no CHANGELOG): pendente (ação 1).
- Lição ativa para agentes (se comportamental): não por ora (o comportamento certo, omitir, aconteceu; falta a ferramenta).
