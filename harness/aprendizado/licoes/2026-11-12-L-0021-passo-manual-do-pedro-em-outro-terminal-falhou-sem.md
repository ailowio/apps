---
id: L-0021
titulo: Passo manual do usuário em outro terminal falhou sem diagnostico (credencial OAuth tipo Web; scp preso no PowerShell)
data: 2026-11-12
tipo: falha
gatilho: outro
severidade: S4
escopo: harness
categoria: processo
regras: AUD-90, ENV-04
status: em-acao
dono: usuário master (execução: agente)
prazo_acao: 2026-11-20
verificar_em: 2026-12-10
nivel_acao: orientar
recorrencia: 1
---
<!--
Campos (MC-01..MC-11):
  tipo:        falha | quase-erro | acerto | achado-auditoria | correcao-agente
  gatilho:     incidente | bug-producao | ci-main-vermelho | flaky | rollback | correcao-agente |
               violacao-regra | achado-auditoria | quase-erro | doc-errada | outro
  severidade:  S1 (dados/dinheiro/vazamento/parado) · S2 (usuários afetados) · S3 (interno/retrabalho) · S4 (quase-erro/atrito)
  escopo:      harness | app:<nome>
  categoria:   testes · hooks · docker · ci · seguranca · docs · deploy · dados · ia · auditoria · processo · outro
  regras:      IDs relacionados, separados por vírgula (ex.: TEST-09, SEC-01)
  status:      aberta | em-acao | verificar | encerrada | sem-acao
  datas:       AAAA-MM-DD
  nivel_acao:  eliminar | automatizar | padronizar | documentar | orientar   (MC-07: o mais alto possível)
Sem culpa (MC-03). Sem segredos/PII (MC-20).
-->

# L-0021 — Passo manual do usuário em outro terminal falhou sem diagnostico (credencial OAuth tipo Web; scp preso no PowerShell)

## 1. O que deveria acontecer?
O script de configuração do Drive (S14c, passo 4), rodado pelo usuário no PowerShell, autorizaria o Google, criaria o remoto cifrado e enviaria o `rclone.conf` à VPS, tudo na primeira tentativa.

## 2. O que aconteceu?
- 1ª tentativa: `Erro 400: redirect_uri_mismatch`. A credencial OAuth foi criada como "Aplicativo da Web"; a rclone recebe o retorno em `http://127.0.0.1:53682/`, que só um cliente "Desktop" aceita sem configuração. O runbook dizia "aplicativo para computador", mas o agente não repetiu o tipo exato nem como conferir.
- 2ª tentativa: o script concluiu a autorização e a criação do crypt e **parou no passo 4** (`ssh`/`scp` para a VPS), sem concluir. A causa **não foi verificada** (hipóteses: pedido de senha da chave SSH ou confirmação que não ficou visível no PowerShell). O `ssh`/`scp` pelo shell do agente funcionava com a mesma chave.
- O agente só soube que travou porque o usuário relatou; descobriu o estado conferindo o arquivo temporário e a VPS e fez o envio pelo próprio canal. Impacto: cerca de três idas e vindas e atraso na sessão. Nenhum dado nem segredo exposto.

## 3. Por que houve diferença? (fatores contribuintes)
- O passo misturava trabalho que só o humano pode fazer (navegador, login Google) com trabalho que o agente já fazia (enviar arquivo à VPS), obrigando o usuário a depender de um terminal cujo ambiente SSH o agente não conhece.
- A instrução da credencial citou o nome do tipo, não a pergunta de verificação ("a URI de redirecionamento é localhost?").
- O script não tinha timeout nem mensagem de "se parar aqui, pressione Ctrl+C e me diga o passo".
- Pressa para terminar no mesmo dia (pressão de prazo).

## 4. O que manter / o que melhorar?
- Manter: segredos nunca passaram pelo chat; o script lia o `.env` sem imprimir valores; o estado intermediário foi recuperável.
- Melhorar: dividir cada passo manual entre "só o humano" e "o agente faz pelo seu canal"; dizer o tipo exato de credencial de terceiros e como conferir antes de usar; todo script entregue ao humano imprime o passo em que está e diz o que fazer se travar.

## 5. Ações
| # | Ação (verificável) | Correção ou corretiva | Tipo (prevenir/detectar/mitigar) | Nível (MC-07) | Dono | Prazo | Status |
|---|--------------------|-----------------------|----------------------------------|---------------|------|-------|--------|
| 1 | Lição ativa nº 15 em `licoes-ativas.md` com a conduta acima | corretiva | prevenir | orientar | usuário master (execução: agente) | 2026-11-13 | feita |
| 2 | Nota no `backup.md` §2 (credencial "computador", `redirect_uri_mismatch`, como foi feito na S14c) | corretiva | prevenir | documentar | usuário master (execução: agente) | 2026-11-13 | feita (na PR da S14c) |
| 3 | Decidir se vale um template de script para o humano (passos numerados, timeout, "se travar") | corretiva | prevenir | padronizar | usuário master | 2026-11-20 | aberta |

## 6. Verificação de eficácia (MC-10)
- Como vamos saber que funcionou: na próxima sessão com passo manual do usuário (ex.: configurar alerta, criar conta externa), o passo roda sem idas e vindas por ambiente ou tipo de credencial.
- Verificado em: · Evidência:

## 7. Padronização (MC-12/13)
- Mudança no harness (arquivo + entrada no CHANGELOG): `aprendizado/licoes-ativas.md` (item 15); CHANGELOG do harness.
- Lição ativa para agentes (se comportamental): sim, item 15.
