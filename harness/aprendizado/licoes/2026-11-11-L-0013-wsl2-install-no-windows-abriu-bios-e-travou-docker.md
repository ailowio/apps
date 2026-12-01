---
id: L-0013
titulo: WSL2 install no Windows abriu BIOS e travou; Docker autostart reabria o prompt
data: 2026-11-11
tipo: falha
gatilho: outro
severidade: S3
escopo: app:ailow-cloud
categoria: docker
regras: ENV-02, ENV-04, SEC-01, MC-07
status: em-acao
dono: usuário master
prazo_acao: 2026-11-12
verificar_em: 2026-11-19
nivel_acao: documentar
recorrencia: 1
---

# L-0013 — WSL2 install no Windows abriu BIOS e travou; Docker autostart reabria o prompt

## 1. O que deveria acontecer?

Instalar/atualizar WSL2 e abrir o Docker Desktop sem reinício surpresa para o firmware, sem travar o PC, e sem prompt de `wsl.exe` a cada login. O `.env` do Compose fica em `D:\apps\ailow-cloud\.env` com chaves obrigatórias preenchidas uma vez (sem duplicata vazia).

## 2. O que aconteceu?

- Docker Desktop permanecia em `HKCU\...\Run` mesmo com `AutoStart: false` em `settings-store.json`, abrindo `wsl.exe` no login.
- Aceitar o install do WSL reiniciava para a BIOS/firmware do VAIO (AMD Ryzen) e o PC travava se SVM/virtualização não estivesse explícita.
- Depois do install bem-sucedido: WSL 3.0.5 + Ubuntu (WSL2) ok; aviso não bloqueante de virtualização aninhada (`ERROR_INVALID_DATA`).
- O `.env` na raiz `D:\apps` (lugar errado) tinha uma segunda linha `AUTH_PEPPER=` vazia que sobrescrevia o valor bom no Compose (`required variable AUTH_PEPPER is missing a value`).

## 3. Por que houve diferença? (fatores contribuintes)

- Autostart do Docker Desktop dessincronizado entre UI/settings e chave Run do Windows.
- Install do WSL2/Virtual Machine Platform força reboot e depende de SVM no firmware AMD; no VAIO Positivo isso caiu na tela de BIOS.
- Documento do app ainda dizia “Compose não executado na máquina de desenvolvimento (sem Docker)”.
- Arquivo de ambiente criado fora da pasta do app e com chave duplicada vazia (last-wins no parser do Compose).

## 4. O que manter / o que melhorar?

Manter: caminho sem Docker (`dev:db`…) para não depender de WSL no dia a dia. Melhorar: runbook Windows (BIOS SVM, Docker, `.env`), não reativar Docker no login enquanto WSL estiver instável, e ao mover `.env` validar nomes + `valueLen>0` das obrigatórias sem imprimir valores.

## 5. Ações
| # | Ação (verificável) | Correção ou corretiva | Tipo (prevenir/detectar/mitigar) | Nível (MC-07) | Dono | Prazo | Status |
|---|--------------------|-----------------------|----------------------------------|---------------|------|-------|--------|
| 1 | Remover `Docker Desktop` de `HKCU\...\Run`; manter `AutoStart: false` | correção | mitigar | eliminar | agente | 2026-11-11 | feita |
| 2 | Instalar WSL2 + Ubuntu; documentar SVM na BIOS | correção | prevenir | documentar | usuário+agente | 2026-11-12 | feita |
| 3 | Mover `.env` para `ailow-cloud/`; remover `AUTH_PEPPER=` vazio duplicado; `git check-ignore -v .env` | correção | prevenir | padronizar | agente | 2026-11-12 | feita |
| 4 | Publicar `docs/dev-windows.md` + atualizar README e diário do plano | corretiva | prevenir | documentar | agente | 2026-11-12 | feita |
| 5 | Item em `licoes-ativas.md` (autostart Docker ≠ settings; `.env` sem chave vazia duplicada) | corretiva | prevenir | orientar | agente | 2026-11-12 | aberta |

## 6. Verificação de eficácia (MC-10)
- Como vamos saber que funcionou: login sem prompt `wsl.exe`; `docker info` ok; `docker compose up --build` + `/health` ok; S07 consegue começar sem bloqueio de ambiente.
- Verificado em: 2026-11-12 · Evidência: WSL Ubuntu v2; `docker compose` api+db healthy; `curl /health` → `{"status":"ok","db":"ok"}`; `/openapi.json` 200. Revalidar no login seguinte (sem prompt wsl) até 2026-11-19.

## 7. Padronização (MC-12/13)
- Mudança no harness: esta lição + item em `licoes-ativas.md` + CHANGELOG.
- App: `ailow-cloud/docs/dev-windows.md`.
- Lição ativa para agentes: sim (item 5).
