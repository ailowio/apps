# Leituras e referências (consolidado das unidades)

Fonte: seções "Leituras recomendadas" de cada unidade + `bibliography/`. Prioridade: ★ = leitura de maior retorno para este harness.

## Engenharia de software / código
- ★ *Engenharia de Software Moderna* — Marco Tulio Valente (UFMG) — engsoftmoderna.info
- ★ *Clean Code* — Robert C. Martin · *Clean Architecture* — Robert C. Martin
- *Working Effectively with Legacy Code* — Michael Feathers (caracterização, legado = sem testes)
- *Design Patterns* — GoF · *The Object-Oriented Thought Process* — Matt Weisfeld
- *Refactoring* (smells/Extract Method) — referência do tema
- "Big Ball of Mud" — Foote & Yoder (1997)

## Testes / qualidade
- ★ "The Practical Test Pyramid" / pirâmide — Martin Fowler; *Succeeding with Agile* — Mike Cohn (2009)
- *Software Engineering Economics* — Barry Boehm (1981)
- Documentação Jest/Vitest/Supertest, Stryker (mutação), Playwright/Cypress

## Git / CI
- Git docs (git-scm.com/doc) · Conventional Commits · Semantic Versioning 2.0.0
- ★ *Continuous Integration* — Martin Fowler · *Continuous Delivery* — Humble & Farley (2010)
- GitHub Actions docs (docs.github.com/actions) · Semgrep (semgrep.dev) · Dependabot

## DevOps / entrega / segurança
- ★ *Accelerate* — Forsgren, Humble, Kim (2018) · *The DevOps Handbook* · *The Phoenix Project*
- Trunk-Based Development — trunkbaseddevelopment.com (Paul Hammant)
- ★ *Release It!* (2ª ed., 2018) — Michael Nygard
- ★ The Twelve-Factor App — 12factor.net
- "The Protection of Information in Computer Systems" — Saltzer & Schroeder (1975)
- *Threat Modeling* — Adam Shostack (2014) · ★ OWASP Top 10 e Cheat Sheet Series
- Trivy, gitleaks, SLSA (slsa.dev) · Terraform/OpenTofu docs

## Observabilidade / SRE / performance
- ★ *Site Reliability Engineering* — Beyer et al. (2016) · *Observability Engineering* — Majors et al. (2022)
- OpenTelemetry (opentelemetry.io) · The RED Method (Tom Wilkie) · The USE Method (Brendan Gregg)
- ★ *Designing Data-Intensive Applications* — Martin Kleppmann (2017)
- *Use the Index, Luke* — Markus Winand · docs PostgreSQL `EXPLAIN` · *High Performance Browser Networking* — Grigorik
- k6 docs (grafana.com/docs/k6)
- "Perspectives on the CAP Theorem" — Gilbert & Lynch (2012) · "Consistency Tradeoffs…" (PACELC) — Abadi (2012)

## Arquitetura / documentação
- ★ *Domain-Driven Design* — Eric Evans (2003) · *Implementing DDD* — Vernon (2013)
- ★ *Building Microservices* (2ª ed., 2021) — Sam Newman · *Software Architecture: The Hard Parts* (2021)
- C4 model — c4model.com (Simon Brown) · Richardson Maturity Model — Martin Fowler (2010)
- ★ "Documenting Architecture Decisions" — Michael Nygard (2011) · adr.github.io
- OpenAPI 3.1 (spec.openapis.org) · Spectral (Stoplight) · Schemathesis · Write the Docs

## Auditoria de sistemas e governança de TI *(fora do curso — ver `auditoria-fontes.md` para o status de verificação)*
- ★ *IT Auditing: Using Controls to Protect Information Assets* — Davis, Schiller, Wheeler (McGraw-Hill; 2ª ed. 2011; 3ª ed. 2019/2020 com Kegerreis)
- ★ *Auditoria de Sistemas de Informação* — Joshua Onome Imoniana (Atlas, 2016) — em português
- COBIT 2019 Framework (ISACA) · ITAF — IT Audit Framework (ISACA; 4ª ed. 2020, 5ª ed. 2026)
- ISA 315 (Revisada 2019) / NBC TA 315 (R2) — CFC (apêndices sobre ambiente de TI e controles gerais de TI)
- ISO/IEC 27001:2022 e 27002:2022 · NIST SP 800-53 Rev. 5 · AICPA Trust Services Criteria (SOC 2)
- Lei 13.709/2018 (LGPD), arts. 6º, 37, 46–49 · ANPD (guias de segurança e incidentes)

## Melhoria contínua e aprendizado com falhas *(fora do curso — ver `melhoria-continua-fontes.md`)*
- ★ *Site Reliability Engineering* (Google), cap. 15 "Postmortem Culture" · ★ *The Site Reliability Workbook*, cap. 10
- ★ John Allspaw, "The Infinite Hows (or, the Dangers of the Five Whys)" (2014)
- Sidney Dekker, *The Field Guide to Understanding 'Human Error'*
- Norm Kerth, *Project Retrospectives* (2001) · Derby & Larsen, *Agile Retrospectives*
- ISO 9001:2015, cláusula 10 · ciclo PDSA (Deming) · DORA: *generative organizational culture* (dora.dev)

## IA no desenvolvimento
- "Attention Is All You Need" (Vaswani et al., 2017)
- Tom Taulli — obra citada no LMS (ficha em `bibliography/tom-taulli.md`; **a comprar**)
- Níveis de autonomia de código — Quinn Slack (via material do curso)
- Documentação de privacidade/retenção do fornecedor de IA (confirmar por escrito antes de enviar código/logs)
