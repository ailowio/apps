<!-- PRD (Product Requirements Document) do app. Gerado pelo /comecar e revisado com a pessoa. Linguagem simples. -->

# PRD — <Nome do app>

- **Data:** <AAAA-MM-DD> · **Autor(a):** <nome> · **Tier:** S | A _(ver `harness/PROTOCOLO.md` §3)_
- **Tipo de projeto:** <site · app web · PWA · automação · bot/agente de IA · API · dashboard · script>

## 1. Problema
<Em 2 frases: que dor existe hoje e de quem é.>

## 2. Para quem
<Quem vai usar. Quantas pessoas, mais ou menos. Usam no celular ou no computador?>

## 3. O que o app faz (versão 1)
As **3 funcionalidades essenciais**, cada uma como história de usuário com critério de aceite que dá para testar:

| # | Como <quem>, quero <o quê>, para <por quê> | Critério de aceite (como saberemos que funciona) |
|---|---|---|
| 1 | | |
| 2 | | |
| 3 | | |

## 4. Fora da versão 1 (depois)
<Ideias boas que ficam para depois. Escrever aqui é o que permite começar pequeno.>

## 5. Casos especiais (edge cases)
<O que acontece com campo vazio, número negativo, nome com acento, duas pessoas ao mesmo tempo, sem internet…> _(TEST-01..05)_

## 6. Como saberemos que deu certo
<Uma meta com número: "eu uso todo dia por 1 semana", "a página abre em menos de 2 s no celular", "o resumo chega até as 8h".>

## 7. Stack e onde vai rodar
<Linguagem, framework, banco, onde fica no ar. Com uma linha de porquê. Ver `harness/onboarding/catalogo-de-projetos.md`.>

## 8. Dados e segurança
<Guarda dados pessoais? Senhas? Dinheiro? Onde ficam as chaves (sempre no `.env`, nunca no código)? Se houver dado sensível, o tier sobe.>

## 9. Riscos e dúvidas em aberto
<O que ainda não sabemos e precisa ser decidido ou testado.>

## 10. Plano em fases
Gerado pela trilha (`/proximo-passo`); o estado atual fica em `docs/PROGRESSO.md`.
