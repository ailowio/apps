---
id: L-0014
titulo: Teste com ordem ou busca dependente de uuid/hex aleatorio (flaky achado antes do merge)
data: 2026-11-11
tipo: quase-erro
gatilho: flaky
severidade: S4
escopo: app:ailow-cloud
categoria: testes
regras: TEST-09, TEST-12
status: verificar
dono: agente
prazo_acao: 2026-11-12
verificar_em: 2026-12-10
nivel_acao: eliminar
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

# L-0014 — Teste com ordem ou busca dependente de uuid/hex aleatorio (flaky achado antes do merge)

## 1. O que deveria acontecer?
Um teste novo passa ou falha pelo motivo certo, sempre; nenhum resultado depende do sorteio de um uuid ou de um texto aleatório.

## 2. O que aconteceu?
Na S07 (Produtos), dois testes escritos por mim tinham dependência escondida de aleatoriedade, os dois achados antes do merge:
- O histórico de movimentos de estoque era comparado numa ordem fixa, mas o relógio de teste é congelado: dois movimentos tinham o **mesmo instante** e o desempate era o `id` (uuid). O teste passou na 1ª vez por sorte e falhou na rodada seguinte.
- Os testes de busca por preço ("89", "90") procuravam dígitos dentro de nomes que levavam um **sufixo hexadecimal aleatório**; um sufixo com "89" ou "90" faria o teste falhar de vez em quando. Achado ao revisar o teste, antes de falhar. É o mesmo padrão da L-0011 (PIN "1357" dentro de timestamp/uuid).
Impacto: nenhum em produção nem na `main`; retrabalho de minutos.
- **Recorrência 2 (2026-11-12, PR #26, S14a):** o `verify` do CI reprovou em `test/produtos.test.ts` (RF-PRO-07): `expect(corpo).not.toMatch(/…|4321/)` procurava o custo 4321 no texto cru da resposta, que contém uuids; um uuid com "4321" quebrou o teste. Corrigido procurando o valor só como número JSON (`:4321\b`); 3 execuções seguidas verdes. Ação de maior nível ainda pendente: regra de lint/teste que proíba literal numérico em `toMatch` sobre corpo cru.

## 3. Por que houve diferença? (fatores contribuintes)
- O relógio injetável congela o tempo, o que é bom, mas torna "ordenar por instante" ambíguo; o modelo de dados não tinha uma coluna de ordem de gravação.
- Gerar nomes únicos com `randomUUID().slice(0, 8)` é o hábito do repositório (L-0008) e serve para isolar testes, mas o alfabeto hexadecimal contém dígitos que colidem com buscas numéricas.
- Nada no harness avisa "não procure dígitos em dado aleatório"; a L-0011 estava registrada só para o teste do PIN.

## 4. O que manter / o que melhorar?
Manter: testes que só afirmam sobre dados criados por eles (L-0008) e o relógio injetável. Melhorar: ordem de histórico por coluna sequencial; sufixos aleatórios só com letras quando o teste busca números.

## 5. Ações
| # | Ação (verificável) | Correção ou corretiva | Tipo (prevenir/detectar/mitigar) | Nível (MC-07) | Dono | Prazo | Status |
|---|--------------------|-----------------------|----------------------------------|---------------|------|-------|--------|
| 1 | `movimentos_estoque.seq` (identity) e histórico ordenado por `seq`, no modelo de dados (migração 20261112180000) e nos testes | corretiva | prevenir | eliminar | agente | 2026-11-12 | feito |
| 2 | Tag aleatória dos testes de busca gerada só com letras | correção | prevenir | padronizar | agente | 2026-11-12 | feito |
| 3 | Item 11 em `aprendizado/licoes-ativas.md`: não procurar dígito em dado aleatório; ordenar por coluna sequencial | corretiva | prevenir | orientar | agente | 2026-11-12 | feito |

## 6. Verificação de eficácia (MC-10)
- Como vamos saber que funcionou: nenhuma falha intermitente nos testes de Produtos (`produtos*.test.ts`, `rls-produtos.test.ts`) no CI das próximas sessões (S08–S10) e a suíte inteira verde em 3 execuções seguidas.
- Verificado em: · Evidência:

## 7. Padronização (MC-12/13)
- Mudança no harness (arquivo + entrada no CHANGELOG): `aprendizado/licoes-ativas.md` (item 11) e `CHANGELOG.md` do harness; L-0011 com recorrência incrementada (mesmo padrão).
- Lição ativa para agentes (se comportamental): sim, item 11.

## Recorrência 3 (2026-11-16, ailow-cloud, rodada 2 de UX)
`test/paginacao.test.ts` conferia a ordem da lista do banco com `localeCompare('pt-BR')` do JavaScript: passou no Windows e reprovou no Linux do CI ("Peça" x "PECA": a collation do Postgres não é a do JS). Mesma família: a expectativa dependia do ambiente, não do comportamento. Correção: comparar com uma leitura única ordenada **pelo próprio banco**. Regra: ordem de texto se confere contra o banco (ou contra a coluna sequencial), nunca contra uma ordenação refeita no JS.

## Recorrência 4 (2026-12-01, harness, `test-hooks.mjs`)
Dois casos do `session-start` liam o registro **real** de lições: assim que uma lição venceu, o hook passou a avisar (comportamento correto) e o teste, que esperava silêncio, ficou vermelho sem nenhuma mudança de código. Outro caso ("app sem tier") passava mesmo que o motivo certo sumisse, porque o aviso de lições vencidas bastava. Mesma família: a expectativa dependia dos dados e da data. Correção (mecanismo): raiz temporária com registro controlado, casos separados "em dia" e "vencida", e o aviso conferido pelo texto; canários nas duas direções reprovaram.
