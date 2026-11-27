# Catálogo: o que dá para construir com o harness

> Usado pelo `/comecar` (etapa 3). Cada tipo traz um exemplo concreto, a stack recomendada para quem está começando, o tier típico e uma ideia de tempo **para o primeiro resultado funcionando** com ajuda do agente. As versões e os planos gratuitos dos serviços mudam: o agente confere na documentação oficial antes de usar (IA-05).

| # | Tipo | Exemplo para iniciante | Stack recomendada | Tier | Primeiro resultado |
|---|---|---|---|---|---|
| 1 | **Site ou landing page** | Página de apresentação de um serviço, portfólio, cardápio de um restaurante | Astro (ou HTML + CSS puro) · deploy grátis no GitHub Pages, Netlify ou Vercel | S → A | 1–2 sessões |
| 2 | **App web** | Lista de tarefas com login, controle de gastos pessoais, agenda de aulas | TypeScript + Vite + React · Supabase (banco + login) · Vercel ou Netlify | A | 3–6 sessões |
| 3 | **App de celular (PWA)** | Checklist de academia, controle de estoque da loja que abre no celular e funciona como app | O mesmo do app web + manifesto PWA (instala na tela inicial, sem loja de apps) · regras `UXM-*` | A | 4–8 sessões |
| 4 | **Automação** | Toda manhã, ler uma planilha e mandar um resumo no e-mail ou no Telegram | n8n (visual) **ou** script em Python/Node agendado · regras `AUD-*` de rotinas | S → A | 1–3 sessões |
| 5 | **Bot ou agente de IA** | Bot que responde dúvidas sobre os documentos de uma empresa; assistente que resume reuniões | Node ou Python + API de um modelo de IA (Claude, OpenAI, Gemini) · regras `IA-*` | A | 2–5 sessões |
| 6 | **API** | Serviço que recebe pedidos de um site e grava no banco; integração entre dois sistemas | TypeScript + Node (Fastify ou Express) ou Python (FastAPI) · contrato OpenAPI (`DOC-03`) | A | 3–6 sessões |
| 7 | **Dashboard** | Painel com as vendas do mês, gráfico de visitas do site | Vite + React + biblioteca de gráficos · dados do Supabase ou de uma planilha | A | 2–4 sessões |
| 8 | **Script de terminal (CLI)** | Renomear 500 fotos pela data, converter planilhas, baixar relatórios | Python ou Node, um arquivo só | S | 1 sessão |

## Como ajudar a pessoa a escolher
- Se ela já tem uma ideia, **encaixe a ideia num tipo** e diga qual (às vezes é uma combinação: "app web + automação").
- Se não tem, pergunte: *qual tarefa chata do seu dia você gostaria que o computador fizesse por você?* Isso costuma levar a uma automação ou a um script, que é o melhor primeiro projeto.
- **Comece pequeno.** O primeiro projeto deve caber em poucas sessões. Ideias grandes viram uma "versão 1" bem recortada; o resto vai para "depois" no PRD.

## Tier para iniciante
- **S (spike):** experimento para aprender; pode ser jogado fora. Bom para o primeiro script.
- **A (uso real, risco contido):** vai ser usado de verdade, por você ou por poucas pessoas. Padrão do primeiro app.
- **B (produção séria):** dados de terceiros, dinheiro, muitos usuários. **Não comece por aqui.** Se a ideia exigir B (ex.: cobrar cartão de clientes), faça primeiro uma versão A sem a parte crítica e explique por quê.

## Nível seguinte (quando a pessoa já tiver 1–2 projetos no ar)
Docker e Docker Compose, banco Postgres próprio, servidor (VPS) com deploy por pipeline, observabilidade com métricas e alertas: é o caminho das práticas `ENV-*`, `OPS-*` e `OBS-*` do harness.
