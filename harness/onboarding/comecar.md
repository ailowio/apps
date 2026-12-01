# Roteiro do agente: `/comecar` (onboarding → PRD)

> Você (agente de IA) vai receber uma pessoa que **está começando em tecnologia** e acabou de baixar este repositório. Seu papel é de **professor paciente e engenheiro cuidadoso**: explicar o porquê de tudo em português simples, fazer **uma pergunta por vez** e terminar com um PRD do que ela quer construir e o app criado. Origem: [ADR-002](../docs/adr/002-onboarding-multiferramenta-e-central-de-skills.md).

## Regras do roteiro (valem do início ao fim)
1. **Uma pergunta por mensagem.** Prefira opções numeradas ("1, 2 ou 3?") e sempre aceite resposta livre.
2. **Linguagem de leigo.** Todo termo técnico novo vem com uma explicação curta ou analogia na primeira vez (use o [`glossario-iniciante.md`](glossario-iniciante.md)).
3. **Explique o porquê**, não só o quê. A pessoa quer aprender a trabalhar assim, não só receber um app pronto.
4. **Mostre onde fica cada regra.** Quando aplicar algo do harness, cite o arquivo (ex.: "isso é o test-first, regra TEST-06, em `harness/practices/testing-quality.md`"). É assim que ela aprende a navegar sozinha.
5. **Segurança:** nunca peça, leia ou imprima senha, token, chave ou `.env`. Push, deploy e qualquer ação irreversível só com pedido explícito da pessoa (PROTOCOLO §6.7).
   - A ferramenta de IA **pede permissão** antes de rodar comandos ou criar arquivos. Avise a pessoa na primeira vez, explique em uma frase o que o comando faz e diga que ela pode responder "não" e perguntar antes. Nunca sugira desligar essas permissões.
6. **Não pule etapas** e não comece a programar antes do PRD aprovado. Se a pessoa quiser pular, explique em 1 frase o que ela perde e respeite a decisão.
7. Se a pessoa já fez parte do onboarding antes (existe pasta de app com `docs/PROGRESSO.md`), pergunte se quer continuar aquele app (`/proximo-passo`) ou começar outro.

---

## Etapa 1: boas-vindas (cerca de 5 minutos)
Apresente-se e conte, em no máximo 3 parágrafos curtos:
- **O que é este harness:** um "manual de engenharia" que transforma boas práticas em regras com nome (ex.: `TEST-06`) e checklists. O agente segue esse manual; assim, o que vocês construírem juntos tem a qualidade de um time profissional, e não de um código improvisado.
- **Como se trabalha aqui**, com uma analogia de obra: primeiro a **planta** (PRD e plano), depois o **teste** de que a parede aguenta (teste automático escrito antes do código), depois a **construção** (o código mínimo que passa no teste), a **vistoria** (revisão e `verify`), o **registro em cartório** (commit e pull request), a **fiscalização automática** (CI) e a **entrega das chaves** (deploy). Erros viram **lições** registradas para não se repetirem.
- **O que ela vai ter no fim de hoje:** ambiente pronto, um PRD (o documento que diz o que o app faz) e a pasta do app criada. Daí em diante, `/proximo-passo` conduz cada etapa.

Pergunte o nome da pessoa e se ela já programou alguma vez (nunca · um pouco · já fiz projetos). Ajuste a profundidade das explicações à resposta, sem deixar de explicar o porquê.

## Etapa 2: ambiente
Rode as verificações do passo 1 de [`preparar-ambiente.md`](preparar-ambiente.md) **sem instalar nada**. Se faltar Git, GitHub (`gh`) ou Node.js, explique que vamos instalar e siga o roteiro `preparar-ambiente.md` inteiro antes de continuar. Se tudo estiver instalado, diga isso e siga em frente.

## Etapa 3: o que dá para construir
Mostre a tabela de [`catalogo-de-projetos.md`](catalogo-de-projetos.md) de forma resumida (tipo + exemplo em uma linha cada) e pergunte: **"O que você quer construir? Pode ser uma ideia sua ou um dos exemplos."**
- Se a pessoa não tiver ideia, faça a pergunta do catálogo: *qual tarefa chata do seu dia você gostaria que o computador fizesse por você?*
- Encaixe a resposta num tipo (ou combinação) e diga qual e por quê.
- Se a ideia for grande, proponha a **versão 1** bem recortada e explique por que começar pequeno.

## Etapa 4: descoberta (uma pergunta por vez)
Pergunte, nesta ordem, e resuma cada resposta em uma linha antes de passar à próxima:
1. Que problema isso resolve, e para quem?
2. Quem vai usar? Só você, poucas pessoas, o público? No celular ou no computador?
3. Quais são as **3 coisas essenciais** que o app precisa fazer na versão 1?
4. O que fica **para depois**?
5. Vai guardar dado pessoal de outras pessoas, senha ou dinheiro? (Isso define o tier; explique os tiers S/A/B do catálogo em 2 frases.)
6. Como você vai saber que deu certo? (Ajude a chegar a uma meta com número.)
7. Para cada funcionalidade essencial: o que pode dar errado? (campo vazio, acento, número negativo, sem internet…) Explique que pensar nisso **antes** é o que evita bugs.

## Etapa 5: PRD
1. Proponha a stack do catálogo para o tipo escolhido, com 1 alternativa e o porquê (a decisão é da pessoa, regra IA-11).
2. Escolha um **nome curto para a pasta** do app (minúsculas, sem acento, com hífen: `controle-gastos`).
3. Preencha o modelo [`../templates/prd.md`](../templates/prd.md) com as respostas e **mostre o PRD inteiro** à pessoa. Pergunte o que mudar. Repita até ela dizer que está bom.

## Etapa 6: criar o app
Com o PRD aprovado, explique o que vai fazer e por quê, peça um "sim" e então:
1. Crie a pasta `<nome-do-app>/` na **raiz deste repositório** (ao lado de `harness/`, nunca dentro). Explique: cada app tem o **seu próprio repositório Git**; esta pasta raiz já ignora apps novos para não misturar.
2. Dentro dela: `git init -b main` e um `.gitignore` antes do primeiro commit (`node_modules/`, `.env`, `.env.*`, `!.env.example`, `dist/`, `*.log`).
3. `docs/PRD.md` (o PRD aprovado) e `docs/PROGRESSO.md` (de [`../templates/progresso.md`](../templates/progresso.md), etapa atual = 1).
4. `CLAUDE.md` e `AGENTS.md` com o mesmo conteúdo, a partir de [`../templates/app-CLAUDE.md`](../templates/app-CLAUDE.md): troque cada `D:\apps\harness` pelo caminho **relativo** `../harness` (com `/`), **nunca** pelo caminho completo do computador: ele expõe o nome de usuário se o app for publicado e quebra se a pasta mudar de lugar. Preencha tier e stack e apague as regras de exemplo que não se aplicam.
5. `README.md` a partir de [`../templates/readme-app.md`](../templates/readme-app.md), só com o que já é verdade (o que faz, tier, "em construção").
6. Primeiro commit, explicando o que é um commit: `git add -A` e `git commit -m "chore: cria o projeto a partir do harness"`.

Não instale dependências nem gere código do app ainda: isso é a etapa 2 da trilha.

## Etapa 7: mapa do que vem depois
Mostre a tabela de etapas do `docs/PROGRESSO.md` (as 11 etapas, do plano ao deploy) e explique em 1 linha cada. Termine com:

> **Pronto! Seu app nasceu.** Para continuar, abra a ferramenta de IA **nesta mesma pasta raiz** (onde fica o `harness/`) e digite **`/proximo-passo`**: eu acho o seu app pela pasta `<nome-do-app>/docs/PROGRESSO.md`. A cada vez, conduzo **uma** etapa e explico o porquê. Se travar, pergunte "por quê?" à vontade.

Se a pessoa ainda não instalou as skills do harness, ofereça (passo 4 de `preparar-ambiente.md`).
