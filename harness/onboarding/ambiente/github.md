# GitHub (conta + `gh`)

## O que é
Se o Git é o "salvar jogo" no seu computador, o **GitHub é a nuvem onde esses saves ficam guardados** e podem ser compartilhados. É lá que este harness está publicado. O **`gh`** é o controle remoto do GitHub pelo terminal: cria repositório, abre *pull request* (pedido de revisão) e acompanha o CI sem abrir o navegador.

## Para que vamos usar
- Guardar seu app fora do seu computador (se o PC morrer, o código não morre).
- Abrir *pull requests*: o jeito profissional de propor uma mudança e revisá-la antes de entrar.
- Rodar o CI (testes automáticos a cada mudança) com GitHub Actions, de graça para repositórios públicos.

## Como instalar
1. **Conta:** crie em <https://github.com/signup> (é gratuita). Ative a verificação em duas etapas nas configurações.
2. **`gh` no Windows** (PowerShell):
   ```powershell
   winget install --id GitHub.cli -e --source winget
   ```
3. **`gh` no macOS:** `brew install gh`. **Linux:** <https://github.com/cli/cli/blob/trunk/docs/install_linux.md>.
   Fonte: <https://cli.github.com/>.
4. **Login** (o agente roda o comando; **você** só completa a parte do navegador):
   ```bash
   gh auth login
   ```
   Escolha *GitHub.com* → *HTTPS* → *Login with a web browser*, copie o código que aparece e cole na página que abrir.

## Como conferir
```bash
gh --version
gh auth status
```
O segundo comando deve dizer que você está logado (`Logged in to github.com`).

## Erros comuns
- **`gh` não é reconhecido:** feche e abra o terminal depois de instalar.
- **O agente pediu sua senha ou token:** não passe. O login é sempre pelo navegador (`gh auth login`); senha e token nunca vão para o chat.
- **Repositório criado como público sem querer:** confira antes de mandar código com dados pessoais; dá para mudar em *Settings → General → Danger Zone*.
