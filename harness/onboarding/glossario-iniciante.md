# Glossário para quem está começando

> Palavras que vão aparecer no onboarding e na trilha, explicadas sem jargão. O glossário técnico completo do harness está em [`../glossary.md`](../glossary.md).

| Palavra | O que quer dizer |
|---|---|
| **Terminal** | A janela onde você digita comandos em vez de clicar. No Windows: PowerShell. É onde a CLI de IA roda. |
| **Repositório (repo)** | A pasta de um projeto com todo o histórico de versões guardado pelo Git. |
| **Commit** | Um "save" do projeto com uma mensagem dizendo o que mudou. |
| **Branch** | Uma linha paralela de trabalho: você testa uma ideia sem mexer na versão principal (`main`). |
| **Push / pull** | Mandar seus commits para o GitHub / trazer os do GitHub para o seu computador. |
| **Pull request (PR)** | Um pedido para juntar uma branch na `main`, com espaço para revisão antes. |
| **Merge** | Juntar a branch na `main` depois que o PR foi aprovado. |
| **Teste automático** | Um pedacinho de código que confere se outro código faz o que deveria. Roda em segundos, sempre igual. |
| **Test-first (TDD)** | Escrever o teste **antes** do código: primeiro ele falha (vermelho), depois o código faz passar (verde). |
| **Lint** | Um corretor automático de estilo e de erros bobos no código. |
| **`verify`** | O comando único que roda lint + checagem de tipos + testes. Se está verde, dá para seguir. |
| **CI (Integração Contínua)** | Um robô no GitHub que roda o `verify` a cada mudança e avisa se algo quebrou. |
| **Deploy** | Colocar o app no ar, num endereço que outras pessoas acessam. |
| **Dependência** | Uma biblioteca pronta que o projeto usa (instalada com `npm` ou `pip`). |
| **`.env`** | O arquivo de senhas e chaves do projeto. Fica só no seu computador e **nunca** vai para o Git nem para o chat da IA. |
| **PRD** | O documento que diz o que o app faz, para quem e como saber que funcionou. |
| **ADR** | Um registro curto de uma decisão importante (ex.: "escolhemos Supabase") com as alternativas que foram descartadas. |
| **Tier (S/A/B)** | O nível de rigor do projeto: S = experimento, A = uso real com risco baixo, B = produção séria. |
| **Harness** | Este manual de engenharia: regras com nome, checklists e modelos que o agente segue para trabalhar com qualidade. |
| **Skill** | Um "manual de uma tarefa" que o agente lê quando precisa (ex.: como fatiar um plano grande em sessões). |
| **Agente de IA** | O assistente que lê, escreve e roda coisas no seu projeto (Claude Code, Codex, Gemini/Antigravity). Ele propõe; você decide. |
