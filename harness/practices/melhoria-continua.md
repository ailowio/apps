# 14 · Melhoria contínua — falhas viram aprendizado (`MC`)

**Origem:** NÃO vem do curso — pesquisa externa (ver [`../reference/melhoria-continua-fontes.md`](../reference/melhoria-continua-fontes.md)), conectada ao que o curso já ensina sobre postmortem sem culpa (OPS-07), métricas DORA (OPS-01) e "aprendizado contínuo" como terceiro caminho do DevOps.

## Por quê

- **"Um postmortem sem ação subsequente é indistinguível de nenhum postmortem"** (Ben Treynor Sloss, citado no *SRE Workbook*, Google). Registrar não basta: o aprendizado só existe quando **muda o sistema**.
- **Cultura generativa: "a falha leva à investigação"** — e não a bode expiatório (patológica) nem a punição por regra (burocrática). É a tipologia de Westrum que o DORA associa a melhor desempenho de entrega.
- **"Não dá para consertar pessoas"** (*SRE Book*): melhora-se o sistema e o processo. Por isso a análise é **sem culpa** e as ações preferem **mecanismos** a boas intenções — "mudar sistemas automatizados é mais confiável que mudar comportamento humano" (*SRE Workbook*).
- **Correção ≠ ação corretiva** (ISO 9001, §10.2): corrigir o sintoma agora **e** remover a causa para não repetir, **verificando se a ação funcionou**.
- **Um harness que não aprende envelhece**: regras que ninguém cumpre, lacunas que se repetem, agentes que cometem o mesmo erro em sessões diferentes. Este arquivo é o motor que mantém o harness vivo.

## O ciclo (PDSA aplicado ao harness)

```
  DETECTAR ─► REGISTRAR ─► ANALISAR ─► AGIR ─► VERIFICAR ─► PADRONIZAR
  (gatilho)    (≤1 dia)   (sem culpa)  (mecanismo) (eficácia)  (harness + lições ativas)
      ▲                                                              │
      └──────────── revisões periódicas e métricas ◄─────────────────┘
```

| Etapa PDSA (Deming) | No harness |
|---------------------|------------|
| **Plan** | Analisar a lição e planejar ações (dono, prazo, nível, verificação) |
| **Do** | Implementar a ação (teste, gate, hook, template, regra) |
| **Study** | Verificar eficácia na data marcada — a falha voltou? o teste pega? |
| **Act** | Padronizar: mudar o harness (regra/checklist/template/hook), atualizar `CHANGELOG`, promover a "lição ativa" |

## Regras

| ID | Força | Regra | Tier |
|----|-------|-------|------|
| MC-01 | OBRIGATÓRIO | **Gatilhos — todo sinal de falha gera registro de lição:** incidente · bug que chegou à produção · `main` com CI vermelho · teste flaky · rollback · **correção do usuário ao agente** · regra do harness violada ou exceção repetida · achado de auditoria · **quase-erro** (pego antes de causar dano) · documentação do harness que se mostrou errada. | S |
| MC-02 | OBRIGATÓRIO | **Registrar rápido** (em até 1 dia útil), mesmo incompleto: `node harness/scripts/licoes.mjs nova "<título>"`. Melhor um registro curto hoje que uma análise perfeita nunca. | S |
| MC-03 | OBRIGATÓRIO | **Sem culpa.** Linguagem neutra e factual; foco em **condições do sistema**, não em pessoas. Partir da *Prime Directive* (Kerth): todos fizeram o melhor possível com o que sabiam, as habilidades, os recursos e a situação. "Erro humano" (ou "erro da IA") **nunca é causa final** — é o ponto de partida da investigação. | S |
| MC-04 | OBRIGATÓRIO | **Analisar com as 4 perguntas do After Action Review:** o que deveria acontecer? o que aconteceu? por que houve diferença? o que manter e o que melhorar? | A |
| MC-05 | RECOMENDADO | **Perguntar "como", não só "por quê"** (Allspaw): buscar **vários fatores contribuintes** e como a decisão fazia sentido para quem a tomou com a informação que tinha. "5 porquês" só para problemas simples e lineares; não parar na primeira causa satisfatória. | A |
| MC-06 | OBRIGATÓRIO | **Toda lição gera ≥1 ação concreta, verificável, com um dono e prazo** — ou é encerrada como `sem-acao` com justificativa explícita (ex.: já coberta por regra existente). Verbos vagos ("melhorar", "ter mais cuidado") são proibidos. | S |
| MC-07 | OBRIGATÓRIO | **Hierarquia de ações — preferir mecanismos a boas intenções:** (1) **eliminar** a possibilidade; (2) **automatizar** (teste, gate de CI, hook, lint, validação); (3) **padronizar** (template, checklist); (4) **documentar** regra; (5) **orientar** (lição ativa/instrução). Escolher nível 4–5 exige justificar por que 1–3 não cabem. | A |
| MC-08 | OBRIGATÓRIO | Classificar cada ação como **prevenir**, **detectar** ou **mitigar** — e ter ao menos uma de prevenção ou detecção quando a severidade for S1/S2. | A |
| MC-09 | OBRIGATÓRIO | **Correção ≠ ação corretiva:** registrar separadamente o conserto imediato (sintoma) e a ação que remove a causa (recorrência). | A |
| MC-10 | OBRIGATÓRIO | **Verificar eficácia** antes de encerrar: data `verificar_em` + evidência (teste que agora falha quando o problema é reintroduzido, métrica, ausência de recorrência no período). Sem evidência, a lição fica em `verificar`. | A |
| MC-11 | OBRIGATÓRIO | **Recorrência escala o nível da ação** *(adaptação do harness)*: se uma lição da mesma categoria se repete, a nova ação deve **subir um degrau** na hierarquia (ex.: de "documentar" para "automatizar"). Recorrência é o sinal de que a ação anterior foi fraca ou o problema era outro. | A |
| MC-12 | OBRIGATÓRIO | **Lição generalizável muda o harness** (regra, checklist, template, hook ou script) **por PR**, com entrada no [`../CHANGELOG.md`](../CHANGELOG.md). Lição específica de um app fica no app (`docs/licoes/`), com o mesmo template. | A |
| MC-13 | OBRIGATÓRIO | **Lições comportamentais para agentes** vão para [`../aprendizado/licoes-ativas.md`](../aprendizado/licoes-ativas.md) (no máximo 25 itens, no formato "quando X → faça Y (L-NNNN)"), **carregado em toda sessão**. O item sai quando vira mecanismo automático ou na revisão trimestral. *(adaptação do harness)* | S |
| MC-14 | OBRIGATÓRIO | **Correção do usuário ao agente é gatilho (MC-01):** depois de resolver, o agente registra a lição (ou atualiza a recorrência de uma existente) **antes de encerrar a sessão** e propõe a ação de maior nível possível. | S |
| MC-15 | RECOMENDADO | **Aprender também com o que dá certo** (Safety-II): registrar como `acerto` a prática que evitou um problema ou acelerou muito uma entrega, para replicá-la. | A |
| MC-16 | OBRIGATÓRIO | **Cadências:** no evento (registro) · **semanal** (retro de 15 min, sem culpa) · **mensal** (revisão do harness: status, ações vencidas, recorrências, métricas) · **trimestral** (poda de regras e de lições ativas). Template: [`../templates/revisao-periodica.md`](../templates/revisao-periodica.md). | A |
| MC-17 | OBRIGATÓRIO | **Métricas de aprendizado** (do sistema, nunca de pessoas): lições abertas · ações vencidas · % de ações concluídas no prazo · recorrências por categoria · % de ações em nível "automatizar" ou "eliminar" · DORA (taxa de falha em mudanças, tempo de restauração). | B (A: as 3 primeiras) |
| MC-18 | OBRIGATÓRIO | **Ciclo de vida das regras do harness:** proposta → ativa → revisada → aposentada. Regra que ninguém cumpre ou que não evita nada **vira automação ou é removida** — o harness também se poda. | A |
| MC-19 | OBRIGATÓRIO | **Consultar o passado antes de agir:** ao começar uma tarefa numa categoria (ex.: deploy, hooks, banco), olhar as lições daquela categoria (`licoes.mjs status`, ou busca por `categoria:`). | A |
| MC-20 | OBRIGATÓRIO | **Lições sem segredo nem dado pessoal** (SEC-01, SEC-16, IA-04) — descrever sem colar `.env`, tokens, CPF ou logs crus. | S |
| MC-21 | OBRIGATÓRIO | **Incidente em produção:** o postmortem completo (OPS-07, `templates/postmortem.md`) **gera lição(ões) no registro** apontando para ele; ações do postmortem são rastreadas no registro até o fim. | B |
| MC-22 | RECOMENDADO | **Reler e treinar:** na revisão mensal, reler 1 lição antiga relevante; quando houver equipe, simular um incidente passado ("roda do infortúnio", *Wheel of Misfortune*). | B |

## Como fazer

### 1. Registrar (2 minutos)
```bash
node harness/scripts/licoes.mjs nova "CI da main quebrou após atualizar lib X" 
```
Isso cria `harness/aprendizado/licoes/AAAA-MM-DD-L-NNNN-<slug>.md` a partir do [template](../templates/licao-aprendida.md). Preencha **pelo menos** o cabeçalho (`tipo`, `gatilho`, `severidade`, `categoria`, `dono`) e a pergunta 2 (o que aconteceu).

### 2. Analisar (sem culpa)
As 4 perguntas do AAR. Na pergunta 3, liste **fatores contribuintes** (ambiente, ferramenta, informação disponível, pressão de prazo, lacuna no harness), não culpados.

### 3. Agir — escolher o nível mais alto possível
| Nível | Exemplo |
|-------|---------|
| 1 · Eliminar | remover a funcionalidade/configuração que permitia o erro |
| 2 · Automatizar | teste que reproduz · gate de CI · hook · lint · script de validação |
| 3 · Padronizar | item novo em checklist · template corrigido |
| 4 · Documentar | regra nova/ajustada em `practices/` |
| 5 · Orientar | item em `licoes-ativas.md` (o agente lê em toda sessão) |

### 4. Verificar e encerrar
Na data de `verificar_em`: a ação está feita? a falha voltaria se reintroduzida? Se sim → `encerrada`. Se não → nova ação de nível superior (MC-11).

### 5. Padronizar
Generalizável → PR no harness + linha no `CHANGELOG.md`. Comportamento de agente → `licoes-ativas.md`.

### Severidade
| Nível | Critério |
|-------|----------|
| S1 | Perda de dados, vazamento, dinheiro, sistema crítico parado |
| S2 | Usuários afetados, degradação séria, rollback |
| S3 | Falha interna (CI, desenvolvimento) ou retrabalho relevante |
| S4 | Quase-erro, atrito pequeno, doc imprecisa |

### Estados
`aberta` → `em-acao` → `verificar` → `encerrada` (ou `sem-acao`, com justificativa). Recorrência: incrementar `recorrencia` na lição original e abrir nova ação de nível superior.

### Ferramentas
- `node harness/scripts/licoes.mjs status` — painel: abertas, vencidas, recorrências por categoria.
- `node harness/scripts/licoes.mjs check` — sai com erro se houver ação vencida (para CI ou revisão).
- `node harness/scripts/check-harness.mjs` — valida links, IDs de regra e o cabeçalho das lições.
- Hooks: no início da sessão o agente recebe o resumo do registro; quando sua mensagem indica uma falha ou correção, o agente é lembrado de registrar a lição.

## Anti-padrões
- Postmortem/retro que termina em "vamos ter mais cuidado".
- Lição registrada e esquecida (sem dono, sem prazo, sem verificação).
- Caçar culpado; "foi erro humano" como conclusão.
- Corrigir o sintoma e encerrar (sem ação corretiva).
- Repetir a mesma ação fraca a cada recorrência.
- `licoes-ativas.md` inchado com 100 itens (ninguém lê) — automatize e pode.
- Regras do harness que só crescem e nunca são revistas.

## Checklist rápido
- [ ] Houve gatilho (MC-01)? Lição registrada em ≤ 1 dia?
- [ ] Análise sem culpa, 4 perguntas, vários fatores?
- [ ] Ação verificável, com dono e prazo, no **maior nível** possível?
- [ ] Correção e ação corretiva separadas?
- [ ] Data de verificação de eficácia marcada?
- [ ] Generalizável → PR no harness + CHANGELOG; comportamento de agente → lição ativa?
