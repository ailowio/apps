# Checklist · Revisão de PR (humana; a IA pode assistir, nunca aprovar)

**PR:** ____ · **Tier:** S/A/B · **Revisor:** ____

## 1. Contexto e escopo
- [ ] A PR resolve o **problema certo** (issue/critério de aceite)? Escopo coeso, sem "carona"?
- [ ] Tamanho revisável (≲200 linhas)? Se gigante, pedir para fatiar (GIT-08)
- [ ] Descrição explica motivo, como testar, risco, rollback? Commits convencionais explicando o porquê? (GIT-03)

## 2. Correção e testes
- [ ] Há teste para o comportamento novo e para os **edge cases** com consequência? (TEST-01/05)
- [ ] Testes verificam **comportamento**, expectativa calculada à mão (sem tautologia)? (TEST-07)
- [ ] Algum teste foi **alterado para passar**? Se sim, houve decisão explícita? (TEST-08)
- [ ] Determinísticos e independentes? Algum flaky tolerado? (TEST-09/10)
- [ ] Coverage não-regressiva; branches importantes cobertos? (TEST-14)
- [ ] Bugfix tem teste que reproduz o bug? (TEST-01)

## 3. Design e legibilidade
- [ ] Nomes revelam intenção; funções pequenas; poucos parâmetros; sem flag boolean (CODE-01..04)
- [ ] Erros explícitos e nomeados; **nenhum `null` silencioso**; sem efeito colateral escondido (CODE-05/06)
- [ ] Smells: método longo, feature envy, data clumps, switch por tipo, número mágico, if aninhado (CODE-10..13)
- [ ] Abstração sem 2ª variação real (over-engineering)? (CODE-13/19)
- [ ] Dependência aponta para dentro; regra de negócio sem I/O; fronteira de módulo respeitada? (CODE-16/17/18, ARQ-05)
- [ ] Refatoração misturada com mudança funcional? (CODE-09)

## 4. Segurança
- [ ] Segredo/PII/credencial no diff, em logs ou em fixtures? (SEC-01/16)
- [ ] SQL parametrizado? Entrada validada? Autorização por recurso (dono)? (SEC-03/04)
- [ ] Nova dependência: necessária, mantida, sem vulnerabilidade, versão fixa? (SEC-10/11)
- [ ] Permissões mínimas (CI, DB, tokens)? (SEC-07)
- [ ] `service_role`/chave sensível fora do front? (SEC-09)

## 5. Operação
- [ ] Logs estruturados com `request_id`; nível correto; sem PII? (OBS-01..04)
- [ ] Impacto em performance: N+1, query em laço, índice, OFFSET profundo? (PERF-04)
- [ ] Banco: migração compatível com versão N e N+1; reversível? (OPS-11)
- [ ] Feature flag com dono/data? Gatilho de reversão? (OPS-03/05)
- [ ] Dá para saber em produção se isso funciona? (OBS-13)

## 6. Documentação e contrato
- [ ] README/`.env.example`/OpenAPI/ADR/runbook atualizados quando tocados? (DOC-*)
- [ ] Rota mudou ⇒ contrato mudou (ou exceção justificada)? (DOC-06)
- [ ] Mudança de contrato público ⇒ SemVer correto? (GIT-13)

## 7. Código gerado por IA (se aplicável)
- [ ] Autor explica linha a linha? (IA-02)
- [ ] Libs/métodos existem **na versão do projeto**? (IA-05)
- [ ] Padrão do projeto seguido (não inventou o próprio)? Licença suspeita? (IA-02/16)
- [ ] Comentário de bot **não** substitui aprovação humana (IA-12/CI-12)

## 8. Veredito
- ☐ Aprovar · ☐ Aprovar com ressalvas (itens não bloqueantes como issues) · ☐ Pedir mudanças
- Bloqueantes: segredo no diff, regra OBRIGATÓRIA do tier violada sem exceção documentada, teste faltando para regra de negócio, risco de dados/segurança.
