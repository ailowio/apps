# Node.js (e npm)

## O que é
O navegador entende JavaScript; o **Node.js** é o que permite rodar JavaScript **fora** do navegador, no seu computador ou num servidor. Junto vem o **npm**, que é a "loja de peças": em vez de escrever tudo do zero, você instala bibliotecas prontas (um calendário, um servidor web, uma ferramenta de testes) com um comando.

## Para que vamos usar
- Criar e rodar sites e apps web (Vite, React, Astro).
- Rodar os testes e o `verify` do seu projeto.
- Rodar os scripts deste harness (`node harness/scripts/...`).
- Instalar algumas CLIs de IA (ex.: Gemini CLI via npm).

## Como instalar
Use sempre a versão **LTS** ("suporte de longo prazo": a estável, recomendada).

**Windows** (PowerShell):
```powershell
winget install --id OpenJS.NodeJS.LTS -e --source winget
```
**macOS e Linux:** siga <https://nodejs.org/en/download> (a página mostra o comando para o seu sistema).

## Como conferir
```bash
node --version
npm --version
```
Devem aparecer dois números de versão (ex.: `v26.13.1` e `11.x`).

## Erros comuns
- **`node` não é reconhecido:** feche e abra o terminal.
- **Erro de permissão ao instalar algo com `npm install -g`:** nunca use `sudo` com npm; peça ao agente para investigar a pasta global do npm.
- **"Funciona na minha máquina":** cada projeto declara a versão do Node que usa (`engines` no `package.json` ou `.nvmrc`); o agente confere isso antes de mexer.
