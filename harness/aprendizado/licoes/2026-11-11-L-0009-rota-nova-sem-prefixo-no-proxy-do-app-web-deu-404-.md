---
id: L-0009
titulo: Rota nova sem prefixo no proxy do app web deu 404 no navegador com tudo verde
data: 2026-11-11
tipo: quase-erro
gatilho: quase-erro
severidade: S4
escopo: app:ailow-cloud
categoria: testes
regras: TEST-12
status: verificar
dono: usuário master (execução: agente)
prazo_acao: 2026-11-11
verificar_em: 2026-12-10
nivel_acao: automatizar
recorrencia: 2
---

# L-0009 — Rota nova sem prefixo no proxy do app web deu 404 no navegador com tudo verde

## 1. O que deveria acontecer?
Ao criar as rotas `/financeiro/*` (S06), o app no navegador deveria alcançá-las, e a suíte deveria acusar se não alcançasse.

## 2. O que aconteceu?
API (330 testes) e web (121) estavam verdes, mas ao salvar uma despesa no navegador a tela mostrava "Não encontramos este lançamento". O proxy do Vite (dev) só repassa à API os prefixos de uma lista fixa em `apps/web/vite.config.ts` e `financeiro` não estava nela: a requisição morria no Vite com 404. Só apareceu na verificação manual com Playwright, antes de entregar. Impacto: nenhum em produção (a lista equivalente do proxy HTTPS será configurada na S14, onde o mesmo risco existe).

## 3. Por que houve diferença? (fatores contribuintes)
- Os testes de API usam `app.inject()` (sem proxy) e os do web testam funções puras e endpoints com `fetch` falso: nenhum passa pelo proxy.
- O proxy exige uma lista fechada de prefixos; esquecê-la não gera erro de compilação nem de teste.
- Cada módulo novo (Produtos, Vendas, Compras…) cria um prefixo novo: o risco se repete a cada sessão.

## 4. O que manter / o que melhorar?
- Manter: a verificação no navegador antes de entregar (foi ela que achou).
- Melhorar: a lista do proxy e o OpenAPI passam a ser conferidos por teste automático.

## 5. Ações
| # | Ação (verificável) | Correção ou corretiva | Tipo (prevenir/detectar/mitigar) | Nível (MC-07) | Dono | Prazo | Status |
|---|--------------------|-----------------------|----------------------------------|---------------|------|-------|--------|
| 1 | Acrescentar `financeiro` ao proxy | correção | mitigar | — | agente | 2026-11-11 | feito |
| 2 | `apps/api/test/proxy-web.test.ts`: todo prefixo do OpenAPI precisa estar na lista do proxy (visto vermelho antes do conserto) | corretiva | detectar | automatizar | agente | 2026-11-11 | feito |
| 3 | Na S14, repetir a conferência para o proxy HTTPS de produção (checklist do deploy) | corretiva | prevenir | padronizar | usuário master | 2026-11-30 | aberta |
| 4 | Recorrência na S06 (ajustes, 2026-11-12): o padrão do proxy exigia `/` ou o fim da URL depois do prefixo, então `/categorias?tipo=financeira` (query string) não era repassada: "Sem conexão" na tela com API e testes verdes. Achado de novo só no navegador. O teste do proxy agora monta a regex real do `vite.config.ts` e confere URLs com query string (visto vermelho antes do conserto) | correção + corretiva | detectar | automatizar | agente | 2026-11-12 | feito |
| 5 | Na S14, o proxy HTTPS de produção também precisa casar `?` depois do prefixo | corretiva | prevenir | padronizar | usuário master | 2026-11-30 | aberta |

## 6. Verificação de eficácia (MC-10)
- Como vamos saber que funcionou: a S07 (`/produtos`) e as seguintes não chegam ao navegador com 404 de proxy; o teste reprova se alguém esquecer o prefixo.
- Verificado em: 2026-11-16 · Evidência: rodada 2 de UX, prefixo novo `/opcoes-grade` sem entrar no proxy. O E2E deu 404 primeiro (o agente testou no navegador antes de rodar a suíte inteira), mas `proxy-web.test.ts` reprovou exatamente esse prefixo ao rodar: o mecanismo funciona. A falha foi de ordem (ver L-0026: suíte inteira antes de commitar/testar no navegador).

## 7. Padronização (MC-12/13)
- Mudança no harness (arquivo + entrada no CHANGELOG): nenhuma (mecanismo no app: teste + nota no README).
- Lição ativa para agentes (se comportamental): não precisa (o teste dispensa lembrar).
