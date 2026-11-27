# Editor de código (VS Code ou Cursor)

## O que é
O editor é o **"Word" do programador**: onde você abre as pastas do projeto, lê os arquivos, vê as cores do código e acompanha o que o agente de IA mudou. O **VS Code** é o mais usado do mundo e é gratuito. O **Cursor** é um VS Code com IA embutida.

## Para que vamos usar
- Ver os arquivos que o agente cria e entender o que cada um faz.
- Comparar o antes e o depois de cada mudança (a aba de *Source Control* mostra o diff do Git).
- Ter um terminal integrado, sem trocar de janela.

## Como instalar
**Windows** (PowerShell), escolha um:
```powershell
winget install --id Microsoft.VisualStudioCode -e --source winget
winget install --id Anysphere.Cursor -e --source winget
```
**macOS e Linux:** <https://code.visualstudio.com/download> ou <https://cursor.com/downloads>.

## Como conferir
Abra o editor e use *File → Open Folder* na pasta deste repositório. No VS Code, o comando `code --version` no terminal também deve responder.

## Erros comuns
- **`code` não é reconhecido no terminal:** no VS Code, abra a paleta (`Ctrl+Shift+P`) e rode *Shell Command: Install 'code' command in PATH* (no Windows o instalador já faz isso; reabra o terminal).
- **Muitas extensões sugeridas:** não precisa instalar nada no começo. Menos é mais.
