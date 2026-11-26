# <Nome do app>

<O que o sistema faz, em duas frases.>

- **Tier:** S | A | B  _(ver `D:\apps\harness\PROTOCOLO.md` §3)_
- **Status / prazo (se tier S):** …
- **Harness:** práticas adotadas → `docs/harness-adoption.md` _(o que adotamos, o que pulamos e por quê)_

## Rodando localmente
```bash
cp .env.example .env          # preencha os valores
docker compose up -d --build  # sobe app + dependências
<comando de dev>              # ex.: pnpm dev
```
Validação: `curl -s http://localhost:<porta>/health` → `{"status":"ok"}`

## Testes e qualidade
```bash
<comando verify>      # lint + tipos + testes (igual ao CI)
<test unit>           # unitários
<test integração>     # exige o Postgres do docker compose
<coverage>            # relatório de cobertura
```

## Variáveis de ambiente
Veja `.env.example`. Obrigatórias: `<VAR_1>`, `<VAR_2>` (o app falha ao iniciar se faltar).

## Arquitetura e decisões
- Decisões: `docs/adr/`
- Diagramas C4: `docs/c4/`
- Contrato da API: `openapi.yaml` (ou `/docs`)
- Atributos de qualidade e SLOs: `docs/quality.md`

## Operação
- Deploy: <como> · Rollback: <como> · Runbooks: `docs/runbooks/`
- Observabilidade: logs JSON no stdout (`request_id`); painel: <link>

## Versionamento
SemVer + Conventional Commits. Changelog: `CHANGELOG.md`. Tag a cada release.

## Contato
<Quem acionar em caso de dúvida/incidente.>
