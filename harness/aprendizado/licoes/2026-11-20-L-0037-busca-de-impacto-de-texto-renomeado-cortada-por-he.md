---
id: L-0037
titulo: Busca de impacto de texto renomeado cortada por head escondeu testes dependentes
data: 2026-11-20
tipo: quase-erro
gatilho: quase-erro
severidade: S4
escopo: app:ailow-index
categoria: testes
regras: TEST-09, IA-02
status: verificar
dono: agente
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

# L-0037 — Busca de impacto de texto renomeado cortada por head escondeu testes dependentes

## 1. O que deveria acontecer?
Antes de renomear texto visível (V09 do ailow-index: "feed"/"portfólio" → "Diário de obra"), a busca nos testes lista todos os que dependem do texto antigo, e eles mudam com comentário no mesmo passo.

## 2. O que aconteceu?
A busca (`grep ... test e2e scripts | head -60`) devolveu 60 linhas de testes do changelog que só usam a palavra "feed" em nomes de variável; os 3 E2E que dependiam do texto ("Todo o feed" em 2 arquivos, "sem entrada no feed" em 1) ficaram depois do corte. A 1ª rodada da suíte inteira deu 8 E2E vermelhos (2 projetos). Nada foi commitado vermelho: a suíte inteira antes do commit pegou.

## 3. Por que houve diferença? (fatores contribuintes)
- `head` corta em silêncio: a saída não diz que havia mais linhas.
- O padrão juntava termos genéricos ("feed" é nome de variável nos testes) com as frases exatas renomeadas.
- A conclusão "nenhum teste depende" foi tirada da saída cortada.

## 4. O que manter / o que melhorar?
Manter: rodar a suíte inteira antes do commit (L-0026) pegou. Melhorar: buscar a frase exata renomeada, sem `head`, ou contar antes (`-c`/`files_with_matches`).

## 5. Ações
| # | Ação (verificável) | Correção ou corretiva | Tipo (prevenir/detectar/mitigar) | Nível (MC-07) | Dono | Prazo | Status |
|---|--------------------|-----------------------|----------------------------------|---------------|------|-------|--------|
| 1 | Os 3 testes atualizados com comentário V09 no mesmo PR | correção | mitigar | orientar | agente | 2026-11-20 | feito |
| 2 | Ao renomear texto: busca pela frase exata, sem `head`, e conferir a contagem de arquivos | corretiva | prevenir | orientar | agente | 2026-11-20 | feito (registrado aqui) |

## 6. Verificação de eficácia (MC-10)
- Como vamos saber que funcionou: próxima sessão que renomear texto visível não tem E2E vermelho por texto antigo na 1ª rodada.
- Verificado em: · Evidência:

## 7. Padronização (MC-12/13)
- Mudança no harness (arquivo + entrada no CHANGELOG): nenhuma (recorrência 1; se repetir, vira item em `licoes-ativas.md`).
- Lição ativa para agentes (se comportamental): não por enquanto.
