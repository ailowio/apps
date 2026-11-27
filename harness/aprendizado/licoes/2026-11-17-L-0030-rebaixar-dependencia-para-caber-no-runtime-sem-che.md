---
id: L-0030
titulo: Rebaixar dependência para caber no runtime sem checar advisories
data: 2026-11-17
tipo: quase-erro
gatilho: quase-erro
severidade: S4
escopo: app:ailow-index
categoria: seguranca
regras: ENV-19, SEC-10
status: em-acao
dono: usuário master
prazo_acao: 2026-11-24
verificar_em: 2026-12-01
nivel_acao: automatizar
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

# L-0030 — Rebaixar dependência para caber no runtime sem checar advisories

## 1. O que deveria acontecer?
Ao escolher a versão de uma dependência (ENV-19), conferir `engines` **e** advisories de segurança
da versão escolhida antes de instalar, sobretudo quando se escolhe uma versão mais antiga que a `latest`.

## 2. O que aconteceu?
Na S01 do `ailow-index` (2026-11-17), o `astro` latest (7.4.12) exigia Node ≥ 22.23.4 e o Node local era
22.14.0. O agente fixou `astro` 7.3.8 (última que aceita Node 22.12) olhando só o `engines`. O `npm install`
reportou 12 vulnerabilidades altas; uma delas é XSS no próprio Astro (≤ 7.4.4). Nada foi commitado nem
publicado; o problema foi pego pelo `npm audit` logo depois da instalação.

## 3. Por que houve diferença? (fatores contribuintes)
- A checagem de ENV-19 no harness fala de "versões atuais/suportadas" e não cita advisories.
- O critério usado foi "o que cabe no runtime local", não "o que é seguro"; a restrição veio do ambiente
  local (Node desatualizado), não do produto.
- O `npm audit` só roda depois da instalação; não há passo "antes de fixar".

## 4. O que manter / o que melhorar?
- Manter: conferir `engines` no registro antes de fixar; `npm audit` logo após instalar; registrar a
  pendência no ADR em vez de esconder.
- Melhorar: quando a versão escolhida não é a `latest`, conferir advisories antes; preferir atualizar o
  runtime a rebaixar a dependência.

## 5. Ações
| # | Ação (verificável) | Correção ou corretiva | Tipo (prevenir/detectar/mitigar) | Nível (MC-07) | Dono | Prazo | Status |
|---|--------------------|-----------------------|----------------------------------|---------------|------|-------|--------|
| 1 | Job `seguranca-sca` (`npm audit --audit-level=high`) no CI do ailow-index reprova a 7.3.8 | corretiva | detectar | automatizar | agente | 2026-11-17 | feito (arquivo `.github/workflows/ci.yml`) |
| 2 | Atualizar o Node local para ≥ 22.23.4 e subir o `astro` para 7.4.12; `npm audit` sem `high` | correção | mitigar | eliminar | usuário master | 2026-11-24 | aberta |

## 6. Verificação de eficácia (MC-10)
- Como vamos saber que funcionou: `npm audit --audit-level=high` verde no ailow-index antes do deploy (S07).
- Verificado em: · Evidência:

## 7. Padronização (MC-12/13)
- Mudança no harness (arquivo + entrada no CHANGELOG): nenhuma por ora; se recorrer, incluir "advisories" no item ENV-19 do `checklists/novo-app.md`.
- Lição ativa para agentes (se comportamental): não (recorrência 1).
