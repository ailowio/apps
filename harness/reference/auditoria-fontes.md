# Fontes da prática de auditoria (`AUD`) — o que foi verificado

Pesquisa feita em 2026-11-10, a pedido do Pedro, após visita do auditor de sistemas Lucas Batista (4 pilares: acessos · mudanças · rotinas computacionais · interfaces e sistemas).

**Legenda de confiabilidade:**
- ✅ **Verificado na fonte** — li a página/obra e o dado conferiu.
- 🟡 **Fonte secundária** — consultoria/associação/curso; consistente entre várias, mas não é o texto do padrão.
- ⚠️ **Não verificado** — não consegui ler o texto oficial; vem de conhecimento geral. **Confirmar antes de citar em documento formal.**

## Livros (leitura recomendada)

| Livro | Por que | Status |
|-------|---------|--------|
| **★ *IT Auditing: Using Controls to Protect Information Assets*** — Chris Davis, Mike Schiller, Kevin Wheeler. McGraw-Hill. **2ª ed. 2011** (ISBN 9780071742382). **3ª ed. 2019/2020** com Mike Kegerreis (ISBN 9781260453225). | Referência prática de auditoria de TI baseada em controles (cita COSO, COBIT, ITIL, ISO). Estrutura da 3ª ed.: construção da função de auditoria de TI, processo de auditoria, controles de nível de entidade, cibersegurança, datacenters/recuperação de desastres, redes, Windows, Unix/Linux, web, bancos de dados, big data, aplicações, nuvem/terceirização, regulamentos e gestão de risco. | ✅ metadados e autoria (catálogos de livrarias/bibliotecas). 🟡 lista de capítulos (parcial). **Eu não li o livro** — recomendação de leitura, não fonte dos textos das regras. |
| **★ *Auditoria de Sistemas de Informação*** — Joshua Onome Imoniana. Atlas, 2016 (ISBN 9788597005745 impresso; 9788597003116 digital). | Livro-texto em português para auditoria de sistemas (administração/contábeis/auditores/segurança). Tópicos listados: padrões e ética, equipe, ferramentas e técnicas, software de auditoria, auditoria de redes, relatórios; há capítulo de controles e segurança e planos de contingência. | ✅ metadados (Minha Biblioteca). 🟡 conteúdo (parcial). Disponível na Minha Biblioteca. |
| *Auditor's Guide to IT Auditing* (Wiley) | Alternativa: aborda desenvolvimento/aquisição/manutenção de sistemas e controles de operação de computador. | 🟡 só citado em resultado de busca. |

> Existe um PDF do livro de Davis em repositório universitário; **não foi usado** (provável cópia sem licença). Comprar/ler pela editora ou biblioteca.

## Padrões, normas e frameworks

| Fonte | Usada para | Status |
|-------|-----------|--------|
| **ISACA — COBIT 2019** (40 objetivos; BAI06 "Managed IT Changes") — [isaca.org](https://www.isaca.org/resources/news-and-trends/industry-news/2020/cobit-2019-and-cobit-5-comparison) | Governança de TI; mapeamento de mudanças | ✅ 40 processos e BAI06 conferidos. 🟡 DSS01/DSS04/DSS05/DSS06/APO13: de fontes secundárias. |
| **ISACA — ITAF** (framework de auditoria de TI; 4ª ed. 2020; **5ª ed. anunciada em fev/2026**) — [press release](https://www.isaca.org/about-us/newsroom/press-releases/2026/isaca-launches-future-ready-it-audit-framework-update-to-strengthen-digital-trust) | Como o auditor de TI trabalha; incluir ao ler o programa de auditoria | ✅ existência/edições (ISACA). Texto integral não lido. |
| **ISACA Journal 2022 v6** — Albeda, "Are IT General Controls Outdated?" — [artigo](https://www.isaca.org/resources/isaca-journal/issues/2022/volume-6/are-it-general-controls-outdated) | ITGC em 3 áreas (acesso, mudanças, operações), ressalva de que a orientação clássica está defasada frente a nuvem/terceirização; acrescentar monitoramento de vulnerabilidades, segurança de dados | ✅ |
| **ISA 315 (Revisada 2019)** — IAASB (adotada no Brasil como **NBC TA 315 (R2)**, CFC) | Os 3 processos de TI do auditor: **gerenciar acesso, gerenciar mudanças, gerenciar operações de TI**; apêndices sobre ambiente de TI e ITGC | 🟡 via ICAEW/AUASB/BDO. ⚠️ texto do apêndice não lido (documentos do CFC vieram binários). |
| **ISO/IEC 27001:2022 Annex A** — [iso.org](https://www.iso.org/standard/27001) (93 controles em 4 temas: organizacionais, pessoas, físicos, tecnológicos) | Mapeamento de controles | ✅ estrutura (ISACA/ISO). ⚠️ numeração específica (5.15, 8.2, 8.32 etc.) de conhecimento geral — a norma é paga. 8.15 (logs) conferido em publicação do ISO SC 27. |
| **NIST SP 800-53 Rev. 5** — [csrc.nist.gov](https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final) (20 famílias: AC, AU, CA, CM, CP, IA, IR, SA, SC, SI…; release 5.2.0 em ago/2025) | Catálogo de controles | ✅ título, data e 20 famílias. 🟡 AC-2, CP-9, CA-3. ⚠️ CM-3, AC-5, AC-6, SA-10 por conhecimento geral. |
| **AICPA — Trust Services Criteria (SOC 2, 2017; pontos de foco 2022)**: CC6 acesso lógico/físico, CC7 operações, CC8 gestão de mudanças | Mapeamento para SOC 2 (se um cliente pedir) | 🟡 estrutura. Critérios completos são licenciados. |
| **Lei 13.709/2018 (LGPD)** — [planalto.gov.br](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm) arts. 6º (VII segurança, VIII prevenção, X responsabilização), 37, 46–49 | Base legal de segurança, registro de operações e comunicação de incidente | ✅ lido na fonte |
| **PCAOB AS 2201** / **SEC 2007 (Rel. 33-8810)** / **ITGI "IT Control Objectives for Sarbanes-Oxley"** | Origem normativa das "quatro áreas" de ITGC (desenvolvimento, mudanças, operações, acesso) | ⚠️ **Não verifiquei**: site do PCAOB bloqueou (403) e os PDFs vieram ilegíveis. **Não cite** a SEC/PCAOB como origem da lista de 4 áreas sem checar o texto. A estrutura de 4 áreas é amplamente repetida por 🟡 fontes práticas (CPA/auditoria). |

## Fontes práticas (🟡) usadas para os pilares 3 e 4
- Controles de **interface** — completude e exatidão; conciliação de contagem de registros e totais de controle; riscos de campos descartados/convertidos: [Baker Tilly](https://www.bakertilly.com/insights/interface-controls-protect-data-transfers), [Moss Adams](https://mossadams.com/articles/2023/10/interface-controls-protect-data-transfers).
- **Operações:** agendamento e monitoramento de jobs, tratamento de erro de sincronização, teste de falha silenciosa: guia de ITGC da Stampli; resumo do ICAEW sobre ISA 315.
- Estrutura ITGC e papel dos ITGC sobre controles automáticos: SmartSuite, JumpCloud, BDEmerson, Cybersigma, eduyush (guias).

## O que **não** foi possível confirmar
1. Texto literal do PCAOB AS 2201, da SEC 33-8810, do ITGI e dos apêndices da NBC TA 315 (R2).
2. Capítulos exatos dos livros (li metadados e sumários parciais).
3. Numeração fina de ISO 27001 Annex A e NIST CM-3/AC-5/AC-6/SA-10, e objetivos COBIT além de BAI06.

**Para o encontro com o auditor:** peça a ele **o programa/escopo de auditoria e o framework usado** (COBIT? ISA 315/NBC TA 315? SOX? ISO 27001?) e **a lista de evidências esperadas por pilar**. Isso substitui qualquer suposição minha e permite ajustar a matriz de mapeamento do `practices/auditoria-governanca.md`.

## Como isto se liga ao harness
- Regras: [`../practices/auditoria-governanca.md`](../practices/auditoria-governanca.md) (`AUD-*`)
- Checklist: [`../checklists/auditoria.md`](../checklists/auditoria.md)
- Templates de evidência: [`../templates/auditoria/`](../templates/auditoria/)
