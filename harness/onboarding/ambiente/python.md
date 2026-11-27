# Python

## O que é
O Python é uma linguagem de programação famosa por ser **fácil de ler**, quase como inglês. É a favorita para automações, análise de dados, ciência e inteligência artificial. Muitas ferramentas que você vai usar por baixo dos panos são feitas em Python.

## Para que vamos usar
- Scripts de automação (renomear arquivos, ler planilhas, chamar APIs).
- Projetos de dados e IA (ex.: um bot que responde perguntas sobre seus documentos).
- Algumas ferramentas do harness (ex.: transcrição de áudio).

Se o seu primeiro projeto for um site ou app web, o Python pode ficar para depois: o agente avisa quando for preciso.

## Como instalar
**Windows** (PowerShell):
```powershell
winget install --id Python.Python.3.13 -e --source winget
```
**macOS e Linux:** <https://www.python.org/downloads/> (no Linux, o Python geralmente já vem instalado).

## Como conferir
```bash
python --version
```
No Windows, se não funcionar, tente `py --version`. Deve aparecer `Python 3.13.x` (ou mais novo).

## Erros comuns
- **Abre a Microsoft Store quando você digita `python`:** é um atalho do Windows. Em *Configurações → Aplicativos → Aliases de execução de aplicativo*, desligue os de `python.exe`, depois feche e abra o terminal.
- **`pip install` dá erro de permissão:** use um ambiente virtual por projeto (`python -m venv .venv`); o agente cria isso para você.
- **Duas versões instaladas:** confira com `python --version` e `py --list` (Windows) antes de instalar outra.
