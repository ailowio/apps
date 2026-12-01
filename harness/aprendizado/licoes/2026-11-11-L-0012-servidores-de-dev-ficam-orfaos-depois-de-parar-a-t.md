---
id: L-0012
titulo: Servidores de dev ficam órfaos depois de parar a tarefa (portas presas)
data: 2026-11-11
tipo: falha
gatilho: outro
severidade: S4
escopo: app:ailow-cloud
categoria: processo
regras: MC-01
status: em-acao
dono: usuário master (execução: agente)
prazo_acao: 2026-11-18
verificar_em: 2026-12-10
nivel_acao: orientar
recorrencia: 5
---

# L-0012 — Servidores de dev ficam órfaos depois de parar a tarefa (portas presas)

## 1. O que deveria acontecer?
Ao encerrar a sessão, parar a tarefa dos servidores de dev (`dev:db`, `dev:api`, `dev:web`) deveria deixá-los realmente parados, e a sessão seguinte deveria subi-los sem conflito.

## 2. O que aconteceu?
Na S06 os servidores foram "parados" com `TaskStop`, mas só o processo `npm` morreu: o Postgres embutido (porta 54329), a API (3000) e o Vite (5173) continuaram vivos. Na sessão seguinte, `dev:db` caiu com uma exceção sem mensagem (`undefined`) e `dev:web` com "Port 5173 is already in use". O Postgres antigo ainda aceitava conexão TCP mas a derrubava (`ECONNRESET`). Resolvido parando o Postgres com `pg_ctl stop -m fast` e encerrando a API e o Vite por PID. Impacto: cerca de 15 minutos de diagnóstico; nenhum dado perdido (banco de dev, dados fictícios).

**Recorrência 2 (2026-11-20, `app:ailow-index`, F0):** um `npx astro preview --port 4330` em segundo plano, para screenshots, continuou vivo depois do `TaskStop` (o filho `node` ficou na porta) e impediu o `webServer` do Playwright de subir ("Another astro preview server is already running"). Encerrado por PID e porta conferida. Mesmo mecanismo, outro servidor: a regra vale para **qualquer** servidor em segundo plano, não só os 3 do Cloud.

**Recorrência 3 (2026-11-20, `app:ailow-index`, V03):** um `astro preview` na 4330 ainda **ligado de propósito** (screenshots) derrubou o `webServer` do Playwright na 4329 com o mesmo "Another astro preview server is already running": o Astro 7 recusa um segundo preview do mesmo projeto **em qualquer porta**. Custo: uma rodada perdida da suíte (~1 min). Resolvido com `TaskStop` + `Stop-Process` pelo dono da porta e porta conferida. Ação proposta de nível maior (automatizar): o `npm run e2e` checar 4329/4330 antes de subir e falhar com mensagem clara (ou tirar screenshots pelo próprio `webServer` do Playwright).

**Recorrência 4 (2026-11-20, `app:ailow-index`, V07):** idêntica à 3: preview da 4330 subido para screenshots e ainda vivo quando rodei os canários de E2E; o `webServer` recusou subir. Custo: uma rodada (~30 s). Resolvido igual (`TaskStop` + `Stop-Process` pela porta, portas conferidas). É a 3ª vez no mesmo app: a ação de nível "automatizar" acima (checagem de 4329/4330 antes do E2E, ou screenshots pelo próprio Playwright) deixou de ser opcional.

**Recorrência 5 (2026-11-23, `app:ailow-cloud`, plano aprimoramentos-voz, M02):** um subagente de UI caiu por erro de rede (ENOTFOUND) no meio da sessão, depois de subir `dev:db`/`dev:api` para screenshots e antes do verify/commit. Ficaram 5 processos vivos (tsx, node na 3000, esbuild) e o trabalho sem commit. O orquestrador achou-os pelo `CommandLine` contendo o caminho da worktree, encerrou, conferiu portas e terminou a sessão. Novo fator: com worktrees paralelas, a porta sozinha não diz de quem é o processo; o caminho da worktree no `CommandLine` diz. Custo: ~5 min, nada perdido.

## 3. Por que houve diferença? (fatores contribuintes)
- Parar a tarefa encerra o processo-pai (`npm`), não os filhos (no Windows os filhos não recebem o sinal).
- A exceção do `dev:db` não trazia mensagem, o que escondeu a causa (porta e arquivo `postmaster.pid` ocupados).
- Nada no fim da sessão conferia as portas; o relato "servidores parados" foi feito sem verificar com um comando independente (mesma família da L-0006).

## 4. O que manter / o que melhorar?
- Manter: o banco de dev persistente em `.dev-data/` (nada se perdeu) e o `pg_ctl stop -m fast`, que desliga com segurança.
- Melhorar: ao encerrar, conferir as portas 54329, 3000 e 5173 (`netstat -ano`) e parar pelos PIDs; ao iniciar, olhar as portas antes e reaproveitar o que já está de pé.

## 5. Ações
| # | Ação (verificável) | Correção ou corretiva | Tipo (prevenir/detectar/mitigar) | Nível (MC-07) | Dono | Prazo | Status |
|---|--------------------|-----------------------|----------------------------------|---------------|------|-------|--------|
| 1 | Parar Postgres (`pg_ctl stop -m fast`), API e Vite por PID e confirmar as 3 portas livres | correção | mitigar | — | agente | 2026-11-12 | feito |
| 2 | Item 9 em `aprendizado/licoes-ativas.md`: depois de `TaskStop` de servidores de dev, conferir as portas e matar os filhos por PID | corretiva | prevenir | orientar | agente | 2026-11-12 | feito |
| 3 | Script `npm run dev:parar` no app (para banco, API e web e confere as portas), para dispensar a lembrança | corretiva | prevenir | automatizar | agente | 2026-11-12 | feita |
| 5 | Orquestrador: depois de TODO término de subagente (sucesso ou falha), listar processos com `CommandLine` contendo o caminho da worktree (`Get-CimInstance Win32_Process`), encerrá-los e conferir `git status` da worktree antes de aceitar ou retomar | corretiva | detectar | padronizar | agente | 2026-11-23 | feito |
| 4 | Lição ativa 9 generalizada para qualquer servidor em segundo plano (ex.: `astro preview`): depois do `TaskStop`, `Get-NetTCPConnection -LocalPort <p> -State Listen` e `Stop-Process` no dono da porta | corretiva | prevenir | orientar | agente | 2026-11-20 | feito |

## 6. Verificação de eficácia (MC-10)
- Como vamos saber que funcionou: a abertura da S07 não encontra portas 54329/3000/5173 ocupadas; se encontrar, a ação 3 sobe de prioridade.
- Verificado em: · Evidência:

## 7. Padronização (MC-12/13)
- Mudança no harness (arquivo + entrada no CHANGELOG): CHANGELOG 1.2.2.
- Lição ativa para agentes (se comportamental): item 9 de `aprendizado/licoes-ativas.md`.
