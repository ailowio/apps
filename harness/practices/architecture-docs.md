# 10 · Arquitetura, decisões e documentação viva (`ARQ` / `DOC`)

**Fontes:** `modules/m4/maturidade.md`, `modelagem-c4.md`, `docs-viva.md`, `docs-ia.md`, `bibliography/engsoft-moderna-notas.md`, `auloes/07` (C4, ADR, projeto final).

## Por quê

- **Arquitetura = decisões estruturais difíceis de reverter** e como elas afetam custo e velocidade de evolução. A pergunta certa não é "qual padrão?" mas **"o que precisa ser fácil de mudar nos próximos dois anos?"**.
- Um monólito modular bem isolado pode ser mais manutenível que microsserviços com banco compartilhado e chamadas síncronas em cadeia.
- Documentação tradicional falha porque vive longe do ciclo de dev. A viva **mora no repo, passa por PR e é validada no CI**.

## Regras — Arquitetura

| ID | Força | Regra | Tier |
|----|-------|-------|------|
| ARQ-01 | OBRIGATÓRIO | Registrar o **nível de maturidade** escolhido e por quê: (1) isolar o emaranhado → (2) **monólito modular** → (3) serviços separados. Maturidade é escolha contextual, não pontuação. | A |
| ARQ-02 | OBRIGATÓRIO | **Modelar o domínio antes das tabelas**: linguagem ubíqua (mesmo termo no código, nas conversas e na doc). | A |
| ARQ-03 | OBRIGATÓRIO | **Bounded contexts**: um termo = um significado por contexto ("cliente" no faturamento ≠ na entrega). Contextos conversam por **contratos/eventos** (`PedidoConfirmado`), sem expor persistência. | A |
| ARQ-04 | RECOMENDADO | Mapa de contextos simples: lista do que cada contexto **publica** e **consome** (arquivo versionado serve). Workshop de eventos de domínio (verbos no passado). | A |
| ARQ-05 | OBRIGATÓRIO | **Monólito modular**: módulos com API pública, **dono das próprias tabelas**, sem importar arquivos internos de outro módulo; fronteira **verificada por lint de dependência no CI**. `shared/` só tipos/utilitários sem regra de negócio. | A |
| ARQ-06 | OBRIGATÓRIO | **Microsserviços só por necessidade concreta**: ≥3–4 equipes sobre o mesmo código, escala/isolamento de falha distintos, **e** maturidade operacional (CI/CD + observabilidade). "Migrar para microsserviços" não é meta. | B |
| ARQ-07 | OBRIGATÓRIO | Todo **trade-off** declarado com atributos de qualidade **numéricos** (ex.: checkout p95 ≤ 800 ms; divergência de estoque ≤ 1 min; perda de pedido confirmado = inaceitável). | B |
| ARQ-08 | OBRIGATÓRIO | **ADR** para: decisão de arquitetura, tecnologia principal, contrato, persistência, consistência (CAP/PACELC). Não para estilo/renome/refactor local. | A |
| ARQ-09 | OBRIGATÓRIO | ADR contém **status, contexto, decisão, alternativas descartadas (com motivo), consequências**. É **imutável** depois de aceito: mudar = novo ADR que *substitui* (anterior vira "substituído"). Vive em `docs/adr/NNN-titulo.md`, vai por PR (`proposto` → `aceito`). | A |
| ARQ-10 | RECOMENDADO | **C4** em texto (Mermaid) versionado: **um diagrama por nível** — Contexto · Contêineres · Componentes · Código; não misturar níveis. Quase sempre bastam Contexto + Contêineres. | A (B: obrigatório) |
| ARQ-11 | RECOMENDADO | API REST no **nível 2 de Richardson** (recursos + verbos + status semânticos, `201 Created` + `Location`). HATEOAS (nível 3) raramente compensa em API interna. | A |
| ARQ-12 | OBRIGATÓRIO | Decisões de consistência (CAP/PACELC) viram **decisão de negócio documentada em ADR**: o saldo pode estar 1 s desatualizado? o pedido confirma sem validar estoque síncrono? | B |

## Regras — Documentação

| ID | Força | Regra | Tier |
|----|-------|-------|------|
| DOC-01 | OBRIGATÓRIO | **Documentação como código**: mesmo repo, revisada em PR, validada em CI quando possível. Documentar o que o código **não** diz (por quê, como rodar/deploy, contratos, falhas). | A |
| DOC-02 | OBRIGATÓRIO | **README** responde, nesta ordem: o que faz (2 frases) → como rodar (comandos que funcionam de 1ª) → como testar → variáveis de ambiente → onde estão as ADRs → a quem recorrer. **Testado em ambiente limpo** (alvo: rodando em ≤15 min). Template: [`../templates/readme-app.md`](../templates/readme-app.md). | S/A |
| DOC-03 | OBRIGATÓRIO | **Contrato de API em OpenAPI 3.1** (schemas reutilizáveis, **respostas de erro documentadas**, ex.: 404 "não existe ou não pertence"). | B (A: se há consumidor) |
| DOC-04 | RECOMENDADO | **Híbrido contract/code-first:** o contrato é o artefato revisado; o pipeline **verifica** que o código o cumpre. Nunca dois documentos divergindo em silêncio. | B |
| DOC-05 | OBRIGATÓRIO | CI: lint do OpenAPI (**Spectral**) + **Schemathesis** contra a API; toda falha = bug no servidor **ou** contrato errado (descobrir qual). | B |
| DOC-06 | RECOMENDADO | Regra de pipeline: **rota alterada ⇒ `openapi.yaml` alterado**; exceção justificada na descrição da PR (refator interno sem impacto). | B |
| DOC-07 | OBRIGATÓRIO | **Cada afirmação da doc é verificável** (código, teste ou execução); o que não é, é marcado como *decisão de design* com autor e data. Exemplos de uso viram testes. | B |
| DOC-08 | OBRIGATÓRIO | **Dono + revisão periódica + gatilhos** (mudança de contrato, runbook que falhou em incidente). Lacuna recorrente de doc = item de backlog. | B |
| DOC-09 | RECOMENDADO | **Onboarding** que ensine alguém a entender o sistema em ≤1 semana, respondendo perguntas reais respondidas **pela equipe** (onde estão as responsabilidades? como uma mudança típica atravessa a arquitetura? ciclo de vida de uma transação?). | B |
| DOC-10 | OBRIGATÓRIO | **CHANGELOG** mantido por release. | A |

## Como fazer

### Quando cada nível de maturidade (critérios)
| Nº de equipes | Escala/isolamento | Maturidade operacional | Recomendação |
|---------------|-------------------|------------------------|--------------|
| 1 | uniforme | qualquer | **Monólito modular** |
| 1–3 | uma parte diferente | CI/CD + observabilidade ok | Monólito modular + extrair só a parte que pede |
| ≥3–4, ciclos de release próprios | diferentes + picos | alta | Serviços separados (cada um com pipeline, monitor, plantão, doc) |
| qualquer | acesso cruzado por banco, sem testes | baixa | **Primeiro isolar o emaranhado** (fronteiras + interfaces) |

### ADR — formato (ver [`../templates/adr.md`](../templates/adr.md))
```markdown
# ADR 007: Usar fila para envio de notificações
Status: aceito  ·  Data: 2026-03-02
## Contexto  (p95 do checkout 2,1 s quando o provedor de e-mail está lento)
## Decisão   (publicar evento em fila; consumidor separado com retentativa limitada)
## Alternativas consideradas
- Síncrono com timeout 500 ms: descartado, perde notificações sob falha.
- Thread local: descartado, sem garantia de entrega.
## Consequências  (atraso de segundos; novo componente a monitorar)
```
A seção **Alternativas** é a mais valiosa: evita reabrir a mesma discussão em um ano.

### C4 em Mermaid (nível 1)
```mermaid
flowchart LR
  cliente[Cliente] -->|faz pedido| loja[Loja online]
  loja -->|cobra| gateway[Gateway de pagamento]
  loja -->|reserva itens| estoque[Sistema de estoque]
  loja -->|envia pedido| logistica[Operador logístico]
```

### Estrutura de módulos (monólito modular)
```
src/
  pedidos/      # regras + API pública do módulo
  pagamentos/   # só expõe PagamentoService e eventos
  estoque/
  shared/       # tipos/utilitários, sem regra de negócio
```
Regra implacável: `pagamentos` importando arquivo interno de `pedidos` = violação ⇒ lint de dependência barra.

### IA para documentar — "a IA redige, o código prova"
Dar **só** o router, os schemas e os testes de integração da rota; instruir: *"use apenas o que está nos arquivos; se um status não aparecer no código/testes, não inclua e liste a dúvida"*. Cruzar com os testes (suíte espera 422, rascunho diz 400 ⇒ há divergência a resolver). Template: [`../templates/prompt-ia.md`](../templates/prompt-ia.md).

### Estrutura mínima de `docs/`
```
docs/
  adr/            # NNN-titulo.md
  c4/             # contexto.md, containers.md (Mermaid)
  contexts.md     # mapa de bounded contexts (se houver ≥2)
  runbooks/       # um por sintoma
  openapi.yaml    # (ou na raiz do serviço)
  quality.md      # atributos de qualidade com números + SLOs
```

## Anti-padrões
- Estruturar o app pelas **tabelas** existentes; "cliente" com 5 significados.
- Microsserviços com banco compartilhado e chamadas síncronas em cadeia.
- Wiki desconectada do repo; OpenAPI gerado por IA sem verificação.
- ADR editado depois de aceito; ADR sem alternativas.
- Diagrama "tudo-em-um" (clientes, serviços, classes e tabelas juntos).

## Checklist rápido
- [ ] Declarei maturidade e atributos de qualidade numéricos?
- [ ] Decisão estrutural ⇒ ADR (com alternativas)?
- [ ] Fronteiras de módulo verificadas por lint?
- [ ] README roda em máquina limpa; contrato verificado em CI (B)?
- [ ] Docs tocadas pela mudança atualizadas na mesma PR?
