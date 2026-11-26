# 04 · Testes e qualidade (`TEST`)

**Fontes:** `modules/m2/testes-software.md`, `testes-extra.md`, `m2-extra.md`, `testes-ia-conteudo.md`, `modules/m2/videos/aula-01..02` (Jest/Supertest, AAA), `modules/m1/ia-aprofundamento.md` §8–9 (tautologia, caracterização), `auloes/04` (determinismo, anti-patterns, Goodhart no coverage), `auloes/05` (coverage na prática).

## Por quê

- **Teste procura defeitos, não prova ausência** (Dijkstra). O valor de um teste está em **quanto ele é capaz de falhar**: teste que nunca falha não protege nada.
- Custo de corrigir cresce com o tempo no ciclo (Boehm). Os multiplicadores "1x/10x/100x/1000x" que circulam são **simplificação** — cite fonte e contexto ao usar números (m2-extra).
- Testes são rede de segurança contra **regressão** e habilitam refatorar sem medo.
- TDD é **metodologia de design** (escrever o teste primeiro força pensar na interface → menor acoplamento, maior coesão), não só técnica de teste.

## Regras

| ID | Força | Regra | Tier |
|----|-------|-------|------|
| TEST-01 | OBRIGATÓRIO | Toda regra de negócio tem **teste unitário**; bugfix começa com **teste que reproduz o bug**. | A |
| TEST-02 | RECOMENDADO | Forma de **pirâmide**: muitos unitários, menos integração, poucos E2E. Referência do curso: ≈70/20/10 (ordem de grandeza, não dogma). **Evitar "sorvete de casquinha"** (mais E2E/manual que unitário). | A |
| TEST-03 | OBRIGATÓRIO | Padrão **AAA** (Arrange–Act–Assert), um comportamento por teste. | A |
| TEST-04 | OBRIGATÓRIO | **Nome do teste descreve o comportamento/regra** ("aplica 10% de desconto quando total > 100"), não a implementação ("testa carrinho"). | A |
| TEST-05 | OBRIGATÓRIO | Cobrir **edge cases** relevantes: mínimo, máximo, zero, vazio, nulo, negativo, limite (≤ vs <), texto longo/acentos/emoji, data (29/02), estouro numérico. Escolher os de **consequência real**. | A |
| TEST-06 | RECOMENDADO | **TDD** onde fizer sentido: Red → Green → Refactor. Leis do Uncle Bob: nada de produção sem teste falhando; só o teste suficiente para falhar; só o código suficiente para passar. | A |
| TEST-07 | OBRIGATÓRIO | Teste verifica **comportamento observável**, não implementação. Expectativa **calculada à mão**, nunca com a mesma lógica da função (**anti-tautologia**). | A |
| TEST-08 | OBRIGATÓRIO | Nunca alterar um teste que falha só para passar. Mudar teste = mudar contrato → decisão humana explícita. | A |
| TEST-09 | OBRIGATÓRIO | Testes **determinísticos** (mesmo resultado sempre) e **independentes** (qualquer um roda sozinho, em qualquer ordem). Sem dependência de relógio, rede, aleatoriedade ou ordem. | A |
| TEST-10 | OBRIGATÓRIO | **Teste intermitente (flaky)** não se "reexecuta até passar": isolar, corrigir ou remover **com registro**. | A |
| TEST-11 | RECOMENDADO | Usar **test doubles** (stub, mock/spy, fake) para isolar I/O externo (pagamento, e-mail, API de terceiros); preferir fake em memória para repositório. | A |
| TEST-12 | OBRIGATÓRIO | Teste de **integração com banco real** (container/serviço do CI), não só mocks, para o que toca SQL/ORM/migração. | A (B: obrigatório em CI) |
| TEST-13 | OBRIGATÓRIO | E2E **poucos**, só nos fluxos críticos da jornada; seletores estáveis. | B |
| TEST-14 | OBRIGATÓRIO | **Coverage é indicador de onde NÃO há teste**, não meta. Gate = **não-regressiva vs `main`** (CI-04). Preferir **branch coverage**. Atenção à Lei de Goodhart. | A (B: gate) |
| TEST-15 | RECOMENDADO | **Teste de mutação** (Stryker etc.) em módulos críticos: cada mutante sobrevivente = asserção fraca. Ou mutação manual: trocar `<` por `<=` e ver se algo falha. | B |
| TEST-16 | OBRIGATÓRIO | Legado: **testes de caracterização** (capturam o comportamento atual, mesmo estranho) antes de qualquer mudança estrutural (Feathers). | A |
| TEST-17 | OBRIGATÓRIO | **Autorização testada com 2+ usuários**: usuário B não acessa recurso de A (403/404). Quebra de controle de acesso raramente é achada por scanner. | B |
| TEST-18 | RECOMENDADO | Teste de **contrato** da API contra a especificação OpenAPI (Schemathesis ou equivalente). | B |
| TEST-19 | RECOMENDADO | Teste de **carga/performance** como gate (k6 com thresholds) em ambiente representativo — ver PERF-11. | B |
| TEST-20 | OBRIGATÓRIO | Teste de unidade **não** abre rede, banco nem arquivo real; isso é integração. | A |

## Como fazer

### AAA + nome bom
```ts
describe("CarrinhoDeCompras", () => {
  it("aplica 10% de desconto quando o total passa de 100", () => {
    // Arrange
    const c = new CarrinhoDeCompras();
    c.adicionarItem({ nome: "Livro", preco: 120, quantidade: 1 });
    // Act
    const total = c.totalComDesconto();
    // Assert
    expect(total).toBe(108);           // valor conferido à mão
  });
});
```

### Tautologia (proibido) vs útil
```ts
// ruim: espelha a implementação
expect(aplicarDesconto(100, 0.1)).toBe(100 - 100 * 0.1);
// bom: número conferido
expect(aplicarDesconto(100, 0.1)).toBe(90);
```

### Roteiro de edge cases (por parâmetro)
Mínimo · máximo · zero · vazio · inválido · fronteira (`=`, `±1`). Ex. frete: peso/distância > 0 senão erro; mínimo R$ 10; > 30 kg +20% → testar 30 e 30,01 e **documentar no nome** se 30 entra no acréscimo.

### Test doubles
- **Stub**: resposta fixa (`{ status: "APPROVED" }`).
- **Mock/Spy**: registra e verifica chamada (`toHaveBeenCalledWith(...)`).
- **Fake**: implementação simples em memória (repositório).
- IA ajuda a simular **503, timeout e latência** para validar retry/fallback.

### Anti-patterns que "matam" testes (aulão 04)
1. **`new` interno** — dependência concreta criada dentro da função (injete).
2. **Estático com I/O** — leitura/escrita escondida.
3. **Efeitos colaterais escondidos** — função "calcula" que também grava e manda e-mail → **separar decisão de ação**.
4. **Estado global/Singleton** — instância compartilhada entre testes.

### Coverage na prática
```bash
npx vitest run --coverage      # ou: jest --coverage
npx stryker run                # mutação (módulo crítico)
```
Line (linhas executadas) · **Branch** (lados de cada `if`) · Function. 100% de cobertura de teste sem asserção prova nada. Relatório de cobertura mostra **onde não há teste**; relatório de mutação mostra **testes que existem mas não verificam nada**.

### Idempotência e testes de API
GET repetido = mesmo resultado; DELETE repetido: decidir (404 ou 200) e **testar a decisão**. Suíte nunca depende de "rodar A, depois C duas vezes".

### Setup Jest/Supertest (vídeos M2)
`npm i -D jest supertest`; `"test": "node --experimental-vm-modules node_modules/jest/bin/jest.js"` (ESM); `testMatch` apontando para `*.test.js`; scripts `test`, `test:watch`, `test:coverage`; arquivo de teste espelha o módulo (`hash.js` → `hash.test.js`). Stack do curso: Node/Express, bcrypt, JWT, Sequelize/Postgres.

## Anti-padrões
- Meta de coverage 80%/100% cumprida com testes sem `expect`.
- Mock de tudo (teste passa, produção quebra no SQL).
- Teste que depende de outro / de dados deixados no banco.
- Corrigir teste vermelho trocando o esperado.
- Aceitar teste gerado por IA sem auditar oráculos.

## Checklist rápido
- [ ] Teste vermelho antes do código? Vermelho **pelo motivo certo**?
- [ ] AAA, nome descreve a regra, expectativa calculada à mão?
- [ ] Edge cases com consequência cobertos?
- [ ] Sem flaky/ordem/rede/relógio?
- [ ] Coverage não caiu; fiz uma mutação manual para ver se a suíte reage?
- [ ] (B) Autorização com 2 usuários; integração em banco real?
