# 03 · Clean Code, POO, SOLID e Arquitetura Limpa (`CODE`)

**Fontes:** `modules/m1/eng-limpa-conteudo.md`, `eng-limpa-resumo.md`, `poo-aula3.md`, `poo-resumo.md`, `auloes/03` (KISS/DRY/SoC, smells, Strategy/Factory, over-engineering), `bibliography/engsoft-moderna-notas.md`.

## Por quê

- Código é **lido muito mais do que escrito**; Clean Code reduz o custo das leituras (não é estética).
- Três práticas valem mais que as outras juntas: **nomes que revelam intenção**, **funções curtas de uma responsabilidade** e **tratamento de erro que não polui a regra de negócio**.
- Princípios são **lentes de revisão**, não leis: "quando o princípio prejudica o código, ignora-se; um script de 30 linhas não precisa de 12 arquivos" (aulão 03).

## Regras

| ID | Força | Regra | Tier |
|----|-------|-------|------|
| CODE-01 | OBRIGATÓRIO | **Nomes revelam intenção.** Se a variável/função precisa de comentário para ser entendida, o nome falhou. Uma língua só no projeto (pt ou en). | S |
| CODE-02 | OBRIGATÓRIO | Funções fazem **uma coisa**, em **um nível de abstração**; cada trecho comentado "o que isto faz" é um método candidato (*Extract Method*). | A |
| CODE-03 | OBRIGATÓRIO | **Parâmetros:** 0–2 ideal; 3 exige justificativa; ≥3 → objeto de contexto. | A |
| CODE-04 | EVITAR | **Argumentos flag** (`true/false` escolhendo comportamento) — separar em duas funções (`publicarRascunho()`/`publicarAgendado()`). | A |
| CODE-05 | OBRIGATÓRIO | **Sem efeitos colaterais escondidos**: `verificarSenha()` não cria sessão. Consulta e alteração de estado em métodos distintos; se inevitável, o nome diz. | A |
| CODE-06 | OBRIGATÓRIO | **Erro explícito:** função devolve valor válido **ou falha com erro nomeado** (exceção de domínio, `Result`, `Optional`/`T \| null` tipado). **Não retornar `null` silencioso.** Exceções de domínio (`SaldoInsuficiente`) > `RuntimeException` genérica. | A |
| CODE-07 | OBRIGATÓRIO | **Boy Scout Rule:** deixar o trecho tocado melhor do que encontrou — sem reescrever o sistema. | A |
| CODE-08 | OBRIGATÓRIO | **Nunca refatorar sem testes** cobrindo o comportamento (legado = código sem testes — Feathers). Primeiro testes de caracterização (TEST-16). | A |
| CODE-09 | OBRIGATÓRIO | Refatorar = mudar estrutura **sem mudar comportamento observável**. Se mudou retorno/regra, é alteração funcional (outro commit/PR, outro teste). | A |
| CODE-10 | RECOMENDADO | **KISS**: a solução mais simples que resolve (respeitando o DoD). **DRY**: uma regra, um lugar. **SoC**: cada camada cuida de um assunto. | A |
| CODE-11 | EVITAR | **Número/string mágicos** — extrair constante nomeada (`T == 1` não diz nada). | A |
| CODE-12 | EVITAR | `if` dentro de `if` escondendo o caminho feliz — *guard clauses*/early return. Métodos ~60 linhas indicam excesso de responsabilidade. | A |
| CODE-13 | RECOMENDADO | Trocar `switch/if` por **tipo** por **polimorfismo/Strategy** quando houver ≥2 variações reais que tendem a crescer. **Não abstrair antes da 2ª variação real** (OCP prematuro = complexidade sem ganho). | A |
| CODE-14 | OBRIGATÓRIO | **Encapsulamento protege invariantes**: objeto nunca entra em estado inválido; regra vive **dentro** do objeto, não espalhada nos chamadores. Não expor lista interna mutável. | A |
| CODE-15 | RECOMENDADO | **Composição > herança** para reuso; hierarquias ≤2–3 níveis; herança só para especialização estável ("é um"). | A |
| CODE-16 | OBRIGATÓRIO | **DIP:** regras de negócio dependem de **abstrações** (interfaces), não de banco/framework/API externa; injeção por construtor. | A |
| CODE-17 | OBRIGATÓRIO | **Regra de dependência (Clean Architecture):** código de camada interna nunca cita camada externa (`Pedido` não importa Hibernate). Dependências apontam para dentro. | B (A: recomendado) |
| CODE-18 | OBRIGATÓRIO | Regra de negócio **testável sem abrir rede/banco/HTTP**. Esse é o teste de que a separação funciona. | A |
| CODE-19 | EVITAR | **Over-engineering** ("bazuca para matar mosca"): padrão de projeto só quando o problema existe hoje. | A |
| CODE-20 | RECOMENDADO | Abstração **não vaza detalhe** (`buscarComSqlPersonalizado(sql)` não abstrai nada). | A |
| CODE-21 | RECOMENDADO | Recursos externos (conexões/handles) encapsulados num serviço/decorator que garanta fechamento. | A |

## Como fazer

### Lentes SOLID (sintoma → princípio)
| Sintoma | Princípio | Remédio |
|---------|-----------|---------|
| Classe muda por motivos de atores diferentes (DBA e design) | **SRP** | Separar `Repositório` e `GeradorDePDF` |
| Cada novo tipo exige editar a mesma função em N lugares | **OCP** | Contrato + classe nova por tipo (Strategy/Factory) |
| Subclasse lança erro num método da base (`Pinguim.voar()`) | **LSP** | Modelar capacidade como outro contrato |
| Implementar métodos vazios por interface gorda | **ISP** | Interfaces menores |
| Serviço conhece Stripe/MySQL | **DIP** | Interface injetada; fake nos testes |

**Strategy vs Factory** (aulão 03): ambos resolvem "N tipos × M lugares". Strategy: pai + filhos substituíveis (LSP). Factory: centraliza a criação — ao chegar o tipo novo, altera-se só a fábrica. Escolha pela **perspectiva semântica**, não por dogma.

### Code smells (barrar em review)
Long Method / Large Class · Feature Envy · Data Clumps (rua+número+CEP → `Endereco`) · Switch sobre tipo repetido · número mágico · if aninhado · 6 parâmetros.

### Clean Architecture em 4 camadas
Entities (regras puras) → Use Cases (orquestram) → Interface Adapters (controllers/presenters/repositórios) → Frameworks & Drivers (web, DB, SDKs). Banco e UI são **plugins**: critério de design, não promessa de trocar tecnologia.

### Módulos (monólito modular) — ver ARQ-05
Cada módulo expõe API pública e dono das próprias tabelas; importar arquivo interno de outro módulo = violação de fronteira (bloquear com lint de dependência).

### Exemplo mínimo (TS)
```ts
// Encapsulamento + erro explícito + DIP
class Pedido {
  private itens: ItemPedido[] = [];
  private status: "aberto" | "pago" | "cancelado" = "aberto";
  adicionarItem(i: ItemPedido): void {
    if (this.status !== "aberto") throw new PedidoFechadoError();
    if (i.quantidade <= 0) throw new QuantidadeInvalidaError();
    this.itens.push(i);
  }
  pagar(): void { if (!this.itens.length) throw new PedidoVazioError(); this.status = "pago"; }
}
class ProcessadorPagamento {
  constructor(private readonly registrador: Registrador) {}   // composição + DIP
  processar(p: Pedido) { p.pagar(); this.registrador.info(`pago`); }
}
```

## Anti-padrões
- Herança para reaproveitar código (`Pedido → Entidade → Persistivel → ComLog`).
- Comentário explicando código ruim em vez de renomear/extrair.
- `catch` genérico que engole erro; `return null`.
- Abstrair "para depois" (YAGNI).

## Checklist rápido (autor e revisor)
- [ ] Nomes sem comentário-muleta?
- [ ] Alguma função >1 responsabilidade / >3 parâmetros / flag?
- [ ] Erros explícitos e nomeados; nenhum `null` silencioso?
- [ ] Regra de negócio testável sem I/O? Dependência aponta para dentro?
- [ ] Refatoração com testes verdes antes e depois, **sem** mudar comportamento?
- [ ] Algum padrão/abstração sem 2ª variação real?
