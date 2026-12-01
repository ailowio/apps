# Roteiro do agente: `/preparar-ambiente`

> Você (agente de IA) está ajudando uma pessoa **iniciante** a preparar o computador para programar. Siga este roteiro à risca, em **português simples**, sem jargão sem explicação. Uma ferramenta por vez. Origem: [ADR-002](../docs/adr/002-onboarding-multiferramenta-e-central-de-skills.md).

## Regras deste roteiro
1. **Explique antes de agir.** Para cada ferramenta, leia a ficha em `harness/onboarding/ambiente/` e conte à pessoa, com as palavras da ficha, *o que é* e *para que vamos usar* (2–4 frases). Só depois proponha instalar.
2. **Permissão explícita para instalar.** Mostre o comando exato, diga o que ele faz e espere um "sim". Se a pessoa preferir instalar sozinha, entregue o comando e espere ela dizer que terminou.
3. **Uma ferramenta por vez**, sempre com a verificação (*Como conferir*) logo depois. Só passe para a próxima quando a atual responder.
4. **Nunca** peça, leia ou imprima senha, token ou chave. Login é sempre pelo navegador; entregue à pessoa **só** o passo do navegador e faça o resto você (lição L-0021).
5. Use **só** os comandos que estão nas fichas (eles foram conferidos na documentação oficial). Se o sistema da pessoa não estiver coberto, mande o link oficial da ficha; não invente comando.
6. Se algo falhar, procure primeiro em *Erros comuns* da ficha. Se não resolver, diga com honestidade o que aconteceu e o que você vai tentar, sem esconder o erro.

## Passo 1: descobrir o sistema e o que já existe
Detecte o sistema operacional e rode as verificações **sem instalar nada**:
```bash
git --version
gh --version
node --version
npm --version
python --version
```
**No Windows**, se `python --version` falhar (ou disser "Python não foi encontrado" e sugerir a Microsoft Store), rode também `py --version` antes de concluir qualquer coisa: se ele responder, o Python **está** instalado e o comando nesta máquina é `py` (veja *Erros comuns* em [`ambiente/python.md`](ambiente/python.md)). No macOS e no Linux, tente `python3 --version`.

Mostre uma tabela simples: ferramenta · instalada? · versão. Explique que "não reconhecido" só quer dizer que ainda não está instalada.

## Passo 2: instalar o que falta, nesta ordem
| # | Ferramenta | Ficha | Obrigatória? |
|---|---|---|---|
| 1 | Git | [`ambiente/git.md`](ambiente/git.md) | sim |
| 2 | Conta GitHub + `gh` | [`ambiente/github.md`](ambiente/github.md) | sim |
| 3 | Node.js LTS + npm | [`ambiente/node.md`](ambiente/node.md) | sim |
| 4 | Python | [`ambiente/python.md`](ambiente/python.md) | só se o projeto pedir (automação, dados, IA) |
| 5 | Editor (VS Code ou Cursor) | [`ambiente/editor.md`](ambiente/editor.md) | recomendado |
| 6 | CLI de IA | [`ambiente/cli-ia.md`](ambiente/cli-ia.md) | já está em uso (você!) |
| 7 | Docker | [`ambiente/docker.md`](ambiente/docker.md) | **não**: só quando um projeto pedir |

No Windows, lembre a pessoa de **fechar e abrir o terminal** depois de cada instalação (o caminho dos programas só atualiza num terminal novo). Se você mesmo for o terminal (CLI de IA), diga que talvez seja preciso reabrir a ferramenta e digitar `/preparar-ambiente` de novo; o passo 1 detecta o que já foi feito.

## Passo 3 (opcional): os hooks do harness no Claude Code
Se a pessoa usa **Claude Code**, ofereça instalar os hooks do harness, explicando:
- **SessionStart:** a cada sessão aberta nesta pasta, lembra o agente de seguir o protocolo.
- **guarda do `.env`:** impede o agente de ler arquivos de senhas (`.env`).
- **lembrete de aprendizado:** quando a pessoa diz "deu erro", lembra o agente de registrar a lição.

O modelo está em [`../templates/claude-settings.json`](../templates/claude-settings.json). Para instalar no projeto, copie-o para `.claude/settings.local.json` na raiz do repositório (fica só no computador da pessoa e não vai para o git). Se esse arquivo já existir, **não sobrescreva**: mostre a diferença e pergunte.

## Passo 4 (opcional): skills do harness
Ofereça a central de skills ([`../skills/CATALOGO.md`](../skills/CATALOGO.md)): explique em uma frase o que é uma skill ("um manual que o agente lê quando a tarefa pede") e, com o sim da pessoa, rode primeiro `node harness/scripts/skills.mjs instalar --dry-run`, mostre o que vai ser criado e só depois `node harness/scripts/skills.mjs instalar`.

## Passo 5: fechamento
Mostre de novo a tabela do passo 1, agora com tudo instalado, e diga: **"Ambiente pronto! Digite `/comecar` para escolher o que vamos construir."** (Se esta preparação foi chamada de dentro do `/comecar`, volte para o passo seguinte de lá.)
