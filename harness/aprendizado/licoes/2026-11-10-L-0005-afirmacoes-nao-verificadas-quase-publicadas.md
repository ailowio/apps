---
id: L-0005
titulo: Afirmações não verificadas quase entraram na documentação como fato
data: 2026-11-10
tipo: quase-erro
gatilho: quase-erro
severidade: S3
escopo: harness
categoria: ia
regras: IA-05, DOC-07, IA-13
status: verificar
dono: usuário master (execução: agente)
prazo_acao: 2026-11-10
verificar_em: 2026-12-10
nivel_acao: padronizar
recorrencia: 3
---

# L-0005 — Afirmações não verificadas quase entraram na documentação como fato

## 1. O que deveria acontecer?
Toda afirmação do harness sobre fontes externas (normas, livros, repositórios) deveria ser verificável — ou marcada como não verificada.

## 2. O que aconteceu?
Na pesquisa de auditoria, resultados de busca atribuíam a lista de "4 áreas de ITGC" a um documento da SEC que não pôde ser lido. No diagnóstico do `erp-referencia`, a ausência de `dependabot.yml` quase foi descrita como "sem SCA" (os alertas podem estar ativos na plataforma) e skills pessoais quase foram descritas como sendo do repositório. Os três casos foram pegos na revisão antes da entrega e reescritos com o status correto.

## 3. Por que houve diferença? (fatores contribuintes)
- Resumos de busca apresentam afirmações secundárias com tom de certeza.
- Fontes primárias bloqueadas (403, PDF ilegível) criam a tentação de "completar" com o que parece plausível.
- Ausência de evidência local (um arquivo que não existe) é facilmente lida como evidência de ausência (o controle não existe).

## 4. O que manter / o que melhorar?
- Manter: revisão final orientada a "o que eu realmente verifiquei?".
- Melhorar: tornar obrigatório o status de verificação em toda lista de fontes.

## 5. Ações
| # | Ação (verificável) | Correção ou corretiva | Tipo | Nível | Dono | Prazo | Status |
|---|--------------------|-----------------------|------|-------|------|-------|--------|
| 1 | Reescrever os trechos com o status correto ("não verificado", "verificar na plataforma") | correção | mitigar | — | agente | 2026-11-10 | feito |
| 2 | Legenda ✅/🟡/⚠️ obrigatória em todo arquivo de fontes do harness (`reference/*-fontes.md`) | corretiva | prevenir | padronizar | agente | 2026-11-10 | feito |
| 3 | Lição ativa para agentes: não afirmar o que não foi lido; ausência de arquivo ≠ ausência de controle | corretiva | prevenir | orientar | agente | 2026-11-10 | feito |

## 6. Verificação de eficácia
- Como saber: na revisão mensal (2026-12-10), conferir se documentos novos com fontes externas usam a legenda e não trazem afirmação sem status.
- Verificado em: — · Evidência: —

## 7. Padronização
- Harness: `reference/auditoria-fontes.md` e `reference/melhoria-continua-fontes.md` usam a legenda.
- Lição ativa: item 5 de `aprendizado/licoes-ativas.md`.

## Recorrência (2026-11-12, S14b)
Ao escrever o job `stack` do CI, coloquei o SHA de `actions/setup-node` de memória (`53b83947…`, "v6.3.0"), que não existe no repositório; o arquivo já fixava o SHA correto (`949feb24…`, v7.1.0). Pego ao reler antes de publicar. Regra: SHA/versão de action só se copia do que já está no arquivo ou da fonte oficial, nunca da memória (CI-18).

## Recorrência (2026-11-12, S14b, PR #27)
Escolhi a tag `nginx-unprivileged:1.29.3-alpine3.22` conferindo só que **existia** (`docker manifest inspect`), não se estava **atualizada**; vinha com Alpine 3.22.2 e 64 CVEs HIGH/CRITICAL. Quem pegou foi o gate `imagem` (Trivy) do CI, não eu. Regra: "a tag existe" não é "a tag é boa"; ao fixar imagem base, listar as tags recentes (Docker Hub) e rodar o Trivy local **antes** do push, com o mesmo `--severity CRITICAL,HIGH --ignore-unfixed` do CI.
