# Fontes da prática de melhoria contínua (`MC`) — o que foi verificado

Pesquisa feita em 2026-11-10, a pedido do usuário: "as falhas devem virar aprendizado; o harness deve ter um mecanismo de melhoria constante".

**Legenda (obrigatória — L-0005):** ✅ verificado na fonte · 🟡 fonte secundária · ⚠️ não verificado / adaptação do harness.

| Metodologia | O que o harness usa dela | Onde entra | Fonte | Status |
|-------------|--------------------------|-----------|-------|--------|
| **Postmortem sem culpa — Google SRE** (*SRE Book*, cap. 15, Lunney & Lueder) | Gatilhos definidos antes do incidente; foco em causas contribuintes; "não dá para consertar pessoas"; "postmortem não revisado é como se não existisse"; repositório; compartilhamento (*postmortem of the month*, clubes de leitura, *Wheel of Misfortune*) | MC-01, MC-03, MC-21, MC-22 | [sre.google/sre-book/postmortem-culture](https://sre.google/sre-book/postmortem-culture/) | ✅ |
| **SRE Workbook**, cap. 10 | Ações verificáveis, com dono e prioridade; tipos prevenir/detectar/mitigar; "mudar sistemas automatizados é mais confiável que mudar comportamento humano"; "postmortem sem ação subsequente é indistinguível de nenhum postmortem" (Ben Treynor Sloss); recorrência como sinal de ação fraca | MC-06, MC-07, MC-08, MC-11 | [sre.google/workbook/postmortem-culture](https://sre.google/workbook/postmortem-culture/) | ✅ |
| **Westrum / DORA — cultura generativa** | "Falha leva à investigação" (e não a bode expiatório ou punição); "falhas tratadas como oportunidade de melhorar o sistema"; mensageiros treinados, não punidos | MC-03, MC-17 | [dora.dev/capabilities/generative-organizational-culture](https://dora.dev/capabilities/generative-organizational-culture/) | ✅ |
| **"The Infinite Hows"** — John Allspaw (2014) | Crítica aos 5 porquês (levam a uma causa linear única e à culpa); perguntar "como"; vários fatores contribuintes; racionalidade local | MC-05 | [kitchensoap.com (2014-11-14)](https://www.kitchensoap.com/2014/11/14/the-infinite-hows-or-the-dangers-of-the-five-whys/) | ✅ |
| **ISO 9001:2015 §10.2 e §10.3** | Correção ≠ ação corretiva; revisar a eficácia da ação; manter registros; melhoria contínua | MC-09, MC-10 | resumos de consultorias (ex.: The Core Solution, Amtivo) | 🟡 (norma é paga; texto literal não lido) |
| **PDCA / PDSA — Shewhart e Deming** | Estrutura do ciclo; Deming preferia "Study" a "Check" (analisar, não só inspecionar) | Ciclo da prática 14 | Wikipedia (PDCA) e páginas derivadas; o site do Deming Institute bloqueou o acesso | 🟡 |
| **AWS — Correction of Errors (COE)** | Ciclo fechado após qualquer evento significativo, mesmo sem impacto ao cliente; impedir que riscos conhecidos se repitam em outras cargas | MC-01 (quase-erro), MC-12 | [Well-Architected — COE](https://wa.aws.amazon.com/wellarchitected/2020-07-02T19-33-23/wat.concept.coe.en.html); blog AWS Cloud Operations | 🟡 (páginas da AWS vistas por busca) |
| **"Boas intenções não funcionam; mecanismos funcionam"** (ditado da Amazon, em *Working Backwards*) | Hierarquia de ações (MC-07) | MC-07 | livros/notas sobre a Amazon | 🟡 redação exata varia |
| **After Action Review** (Exército dos EUA) | As 4 perguntas: o que deveria acontecer, o que aconteceu, por que a diferença, o que manter/melhorar | MC-04, template | artigos secundários; doutrina primária (FM 7-0, *Leader's Guide to AARs*) não lida | 🟡 |
| **Retrospective Prime Directive** — Norm Kerth, *Project Retrospectives* (2001) | Abertura sem culpa das retrospectivas e revisões | MC-03, `revisao-periodica.md` | James Shore, Martin Fowler, InfoQ (citações secundárias) | 🟡 redação exata do livro não confirmada |
| **Safety-II** — Erik Hollnagel | Aprender também com o que dá certo, não só com falhas | MC-15 | artigos secundários (Intelex, Universidade de Warwick) | 🟡 |
| **Hierarquia de 5 níveis, escalonamento por recorrência, lições ativas ≤ 25, IDs `L-NNNN`, hooks** | Desenho específico do harness, combinando as fontes acima | MC-07, MC-11, MC-13 | — | ⚠️ adaptação do harness |

## O que ficou de fora (de propósito)
- **Gamificação e prêmios** (citados no *SRE Workbook*): não se aplicam a um time de 1 + agentes; reavaliar com equipe.
- **Métricas individuais**: proibidas (MC-17); as métricas são do sistema (Goodhart; OPS-01).

## Leituras recomendadas
- ★ *Site Reliability Engineering* (Google, 2016), cap. 15 · ★ *The Site Reliability Workbook* (Google, 2018), cap. 10
- ★ Allspaw, "The Infinite Hows" (2014) · Sidney Dekker, *The Field Guide to Understanding 'Human Error'*
- Norm Kerth, *Project Retrospectives* (2001) · Esther Derby & Diana Larsen, *Agile Retrospectives*
- *Accelerate* (Forsgren, Humble, Kim, 2018) — cultura generativa e desempenho
- ISO 9001:2015, cláusula 10 (Melhoria)
