# Templates de prompt (IA)

> Antes: nada sensível no prompt (IA-04). Troque valores reais por placeholders. Cole **arquivos reais**, não resumos.

## 1. Prompt de engenharia (5 partes)
```
Papel: você é um engenheiro <stack> sênior que revisa com rigor.
Contexto: <stack+versões>. Já existe <arquivo/interface/entidade> (colado abaixo).
          Decisões já tomadas: <ADRs relevantes>. Já tentei: <…>.
Tarefa: <verbo no imperativo, uma frase>.
Restrições: não altere <arquivos>; sem libs novas; TypeScript estrito; erros de domínio
            herdam de DomainError; <prazo/equipe>. Se faltar informação, PERGUNTE — não suponha.
Formato: <um arquivo por bloco / lista de riscos com severidade / diff>.
[arquivos…]
```

## 2. Testes (anti-tautologia)
```
Use <Vitest/Jest>, padrão AAA, nome do teste = regra. Escreva testes para a função abaixo
cobrindo: <valor negativo, zero, limite ±1, nulo, vazio, estouro>. Os valores esperados devem
ser números calculados à mão (NÃO reutilize a lógica da função). Liste os casos que ficaram de fora.
```

## 3. Alternativas de arquitetura (não "a melhor")
```
Contexto: <equipe de N, prazo, escala, restrições>. Problema: <…>.
Dê 3 alternativas com prós/contras, custo operacional e o que cada uma torna difícil de mudar.
Aponte onde cada uma falha. NÃO escolha por mim.
```

## 4. Legado: entender → caracterizar → refatorar
```
Passo 1: explique o que este código faz, linha a linha, e liste comportamentos estranhos.
Passo 2 (após eu confirmar): escreva testes de caracterização do comportamento ATUAL.
Passo 3: refatore <objetivo>; TODOS os testes de caracterização devem continuar passando. Não altere testes.
```

## 5. Documentação a partir do código (OpenAPI)
```
Gere a seção OpenAPI 3.1 do endpoint <POST /pedidos> a partir dos arquivos abaixo.
Use APENAS o que está nos arquivos. Se um código de resposta não aparecer no código ou nos testes,
não o inclua e liste a dúvida ao final. Formato: YAML, sem comentários.
[router] [schemas] [testes de integração]
```

## 6. Diagnóstico (fato × hipótese × teste)
```
Dados (sanitizados): <métrica/janela/rota/região/versões>.
1) Descreva a mudança observada, SEM interpretar.
2) Liste 3 hipóteses com evidência a favor e contra.
3) Para cada uma, qual consulta/medição a confirmaria ou descartaria.
```

## 7. Commit / PR a partir do diff
```
Com base neste `git diff --staged`, escreva a mensagem em Conventional Commits (tipo(escopo): imperativo).
Eu fornecerei o PORQUÊ: <motivo>. Liste riscos e o que a revisão deve olhar. Não invente nada que não esteja no diff.
```

## 8. Revisão de PR (assistente comenta; humano decide)
```
Revise o diff contra estas regras VERIFICÁVEIS: <lista curta do CLAUDE.md>. Liste: o que mudou,
o que NÃO mudou, riscos (com severidade), testes ausentes. Não aprove nem rejeite.
```
