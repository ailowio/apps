# Checklist · Algo deu errado (ou quase) — transformar em aprendizado

> Regras em [`../practices/melhoria-continua.md`](../practices/melhoria-continua.md). Vale para humano e agente. Para incidente em produção, use **também** [`incidente.md`](incidente.md) e o postmortem (MC-21).

## Agora (≤ 1 dia útil)
- [ ] Houve um gatilho? incidente · bug em produção · `main` vermelha · flaky · rollback · **correção do usuário ao agente** · regra violada · achado de auditoria · **quase-erro** · doc do harness errada (MC-01)
- [ ] Já existe lição parecida? `node harness/scripts/licoes.mjs status` / buscar `categoria:` → se sim, **incrementar `recorrencia`** e escalar a ação (MC-11)
- [ ] Se não, registrar: `node harness/scripts/licoes.mjs nova "<título>"` e preencher cabeçalho + pergunta 2 (MC-02)
- [ ] Correção imediata feita e registrada separadamente da ação corretiva (MC-09)
- [ ] Sem segredo/PII no registro (MC-20)

## Análise (sem culpa)
- [ ] Prime Directive lida/assumida; linguagem neutra (MC-03)
- [ ] 4 perguntas do AAR respondidas (MC-04)
- [ ] Vários fatores contribuintes, perguntando "como" (MC-05); "erro humano/da IA" não é a conclusão

## Ação
- [ ] ≥ 1 ação verificável, com dono e prazo — ou `sem-acao` justificado (MC-06)
- [ ] Nível mais alto possível: eliminar > automatizar > padronizar > documentar > orientar; nível 4–5 justificado (MC-07)
- [ ] Tipo marcado (prevenir/detectar/mitigar); S1/S2 tem prevenção ou detecção (MC-08)
- [ ] `verificar_em` definido e critério de eficácia escrito (MC-10)

## Padronizar e fechar
- [ ] Generalizável → PR no harness + entrada no `CHANGELOG.md` (MC-12)
- [ ] Comportamento de agente → item em `aprendizado/licoes-ativas.md` (≤ 25 itens) (MC-13)
- [ ] `node harness/scripts/check-harness.mjs` verde após mexer no harness
- [ ] Na data de verificação: evidência anexada → `status: encerrada` (MC-10)
