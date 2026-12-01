# CLI de IA (Claude Code, Codex, Gemini/Antigravity)

## O que é
É o **agente de IA que trabalha no terminal**: ele lê os arquivos do projeto, roda comandos, escreve código e testes, sempre pedindo permissão para o que é arriscado. É ele que conduz o `/comecar`. Você só precisa de **um**; o harness funciona com os três.

## Para que vamos usar
- Conversar em português sobre o que você quer construir.
- Seguir o protocolo do harness: planejar, escrever o teste, implementar, revisar.
- Aprender: peça sempre "me explica por quê" e ele explica.

## Como instalar
**Claude Code** (precisa de plano pago Pro ou superior, ou conta de API; fonte: <https://code.claude.com/docs/en/setup>):
```powershell
winget install --id Anthropic.ClaudeCode -e --source winget
```
ou, no PowerShell: `irm https://claude.ai/install.ps1 | iex` · macOS/Linux: `curl -fsSL https://claude.ai/install.sh | bash`.
Abrir: `claude` · Comando do onboarding: `/comecar`.

**Codex** (OpenAI; fonte: <https://developers.openai.com/codex/cli>):
```powershell
winget install --id OpenAI.Codex -e --source winget
```
macOS/Linux: `curl -fsSL https://chatgpt.com/codex/install.sh | sh`.
Abrir: `codex` · Comando do onboarding: `$comecar` (ou `/skills` e escolha `comecar`).

**Gemini CLI / Antigravity** (Google): o site oficial avisa que o Gemini CLI foi substituído pelo **Antigravity CLI** em 18/06/2026 para contas gratuitas e Google One. Gemini CLI: `npm install -g @google/gemini-cli` (precisa do Node.js; fonte: <https://geminicli.com/docs/get-started/installation/>). Antigravity: siga a página oficial do Google. Comando do onboarding: `/comecar`; se não aparecer, digite **começar**.

**Qualquer ferramenta:** se o comando não aparecer no menu, escreva só **começar** e o agente entende (está no `AGENTS.md` deste repositório).

## Como conferir
```bash
claude --version   # ou: codex --version / gemini --version
```
Depois, dentro da pasta deste repositório, abra a ferramenta e digite o comando do onboarding.

## Erros comuns
- **Pede login:** é normal na primeira vez; o login é pelo navegador. Nunca cole senha ou chave de API no chat.
- **O comando `/comecar` não aparece:** confira que você abriu a ferramenta **dentro da pasta do repositório** (`cd apps` antes). Se mesmo assim não aparecer, escreva **começar**.
- **Custo:** cada ferramenta tem seus planos; confira na página oficial antes de assinar. O harness não exige nenhuma em especial.
