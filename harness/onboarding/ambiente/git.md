# Git

## O que é
O Git é o **"salvar jogo" do código**. Cada vez que você salva uma versão (um *commit*), dá para voltar exatamente àquele ponto depois, comparar o que mudou e trabalhar em várias ideias ao mesmo tempo sem bagunçar a principal (*branches*). Todo projeto sério do mundo usa Git.

## Para que vamos usar
- Guardar o histórico do seu app (cada passo da trilha termina num commit).
- Baixar este harness e mandar seu código para o GitHub.
- O agente de IA lê o histórico para entender o que já foi feito.

## Como instalar
**Windows** (PowerShell):
```powershell
winget install --id Git.Git -e --source winget
```
Fonte: <https://git-scm.com/install/windows> (o pacote do winget não é mantido pelo projeto Git for Windows; se preferir, baixe o instalador oficial na mesma página).

**macOS e Linux:** siga <https://git-scm.com/install/> (a página escolhe o comando certo para o seu sistema).

Depois de instalar, **feche e abra o terminal de novo** e diga ao Git quem você é (isso aparece em cada commit):
```bash
git config --global user.name "Seu Nome"
git config --global user.email "seu-email@exemplo.com"
```

## Como conferir
```bash
git --version
```
Deve aparecer algo como `git version 2.56.1`.

## Erros comuns
- **`git` não é reconhecido como comando:** o terminal foi aberto antes da instalação. Feche todos e abra de novo.
- **"Please tell me who you are":** faltou o `git config --global user.name/user.email` acima.
- **Medo de "quebrar" algo:** commit nunca apaga nada; o perigoso são comandos como `reset --hard` e `push --force`, e o agente só os usa se você pedir explicitamente.
