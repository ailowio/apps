# 01 · Processo ágil e fluxo de trabalho (`PROC`)

**Fontes:** `auloes/02` (Ágil, Scrum/Kanban, issues, board, PRs), `auloes/05` (lead time de PR), `auloes/06` (lote pequeno), `modules/m3/devops-cultura.md`, `modules/m3/devops-entrega.md`.

## Por quê

- Ágil = **microentregas**, não "fazer nas coxas": o software funcionando tem prioridade sobre documentação que bloqueia código (aulão 02). Sprint curta (1–2 semanas, no máximo 2).
- Scrum/Kanban vieram de outros campos (como design patterns vieram da arquitetura civil): são **modelos**, adapte ao contexto (aulão 02).
- DevOps (M3): o primeiro caminho é **fluxo** — lotes pequenos e menos espera. "Lote de 3 meses é difícil de testar, implantar e reverter."
- Mesmo trabalhando **sozinho**, simular um squad (backlog → board → PR → review) cria o hábito e o histórico rastreável. Em entrevistas, quem demonstra coordenar board e fluxo se destaca (aulão 07).

## Regras

| ID | Força | Regra | Tier |
|----|-------|-------|------|
| PROC-01 | OBRIGATÓRIO | Todo trabalho começa com **problema + critério de aceite** escritos (issue/card/PR), antes de código. | A |
| PROC-02 | OBRIGATÓRIO | Definir **atributos de qualidade com número e unidade** quando relevantes (p95, disponibilidade, divergência máxima tolerada). "Rápido" sem número não é meta. | B |
| PROC-03 | OBRIGATÓRIO | Declarar o **tier** (S/A/B) do app/feature e reavaliar quando o contexto muda. *(adaptação do harness)* | S |
| PROC-04 | RECOMENDADO | Trabalho em **lotes pequenos**: uma tarefa ≈ 1 dia ideal; tarefa que não cabe em 2 dias deve ser fatiada. | A |
| PROC-05 | RECOMENDADO | Limitar **WIP** (trabalho em andamento). Terminar antes de começar (Lean — CALMS). | A |
| PROC-06 | OBRIGATÓRIO | Backlog separado do que está "em sprint"; ideias em *draft* não viram tarefa até terem critério de aceite. | A |
| PROC-07 | RECOMENDADO | Board com colunas mínimas: Backlog → Em andamento → Em review (PR) → Feito. Toda tarefa em review aponta para um PR. | A |
| PROC-08 | OBRIGATÓRIO | **Definition of Done** do harness aplica-se a toda tarefa (PROTOCOLO §5). Entregar "pronto" ≠ "compila". | A |
| PROC-09 | RECOMENDADO | Medir **lead time de PR** (abertura→merge). Se cresce, o gargalo é a revisão — ferramenta nenhuma resolve sozinha. | B |
| PROC-10 | EVITAR | Estimativa como promessa. Estimar (ex.: *planning poker*) serve para **conversar risco**, não para punir. | A |
| PROC-11 | OBRIGATÓRIO | Retrospectiva leve (mesmo solo): o que aconteceu, o que atrasou, o que mudar na próxima semana — sobre **sistema**, não pessoas. | A |
| PROC-12 | RECOMENDADO | Em equipe: `CONTRIBUTORS.md` + histórico de commits real; quem não aparece no histórico não é avaliado (regra do projeto final do curso). | A |

## Como fazer

### Papéis (mesmo solo, você alterna chapéus)
- **Product Owner**: dono do backlog; escreve a história com regras e critérios de aceite.
- **Dev**: pega a task, abre branch, abre PR.
- **Revisor**: lê o PR, comenta, aprova.
- Em solo com IA: você é PO + revisor; a IA é o dev júnior ultrarrápido ("estagiário que leu toda a documentação da internet, sem o contexto do seu negócio").

### Issue → Projeto → PR (GitHub)
1. Criar **issue** (ou *draft* e converter) com: contexto, regra de negócio, critério de aceite, risco.
2. Vincular ao **Projeto/Board**; status `Backlog`.
3. Mover para `Em andamento` ao abrir branch `feature/…`/`fix/…`.
4. PR referencia a issue (`Closes #N`); coluna `Em review`.
5. Após merge: `Feito`; atualizar docs/flag/ADR.

### Fatiar uma entrega (lote pequeno)
- Fatiar por **comportamento observável**, não por camada técnica ("cadastrar produto com validação", não "criar tabela").
- Cada fatia deve poder ser **deployada desligada** (flag) e **revertida** sozinha.
- Trabalho grande: sessões numeradas encadeadas com handoff (padrão do `erp-referencia`) — ver skill `execucao-em-sessoes`.

### Retrospectiva sem culpa (3 perguntas)
O que aconteceu? O que nos atrasou? O que mudamos na próxima semana (ação com dono e prazo)?

## Anti-padrões
- Métrica como alvo (regra de Goodhart): premiar nº de deploys/commits faz o time inflar o número.
- Ágil como pretexto para não documentar decisões — ver ARQ/DOC (ADR é leve e obrigatório em decisão estrutural).
- Board desatualizado: pior que não ter board.
- "Projeto final só para mim" sem repo organizado: perde-se o valor de portfólio (aulão 05–07).

## Checklist rápido
- [ ] Issue com critério de aceite?
- [ ] Cabe em ≤2 dias? Senão, fatiei?
- [ ] PR vinculada à issue e ao board?
- [ ] Retro da semana registrada?
