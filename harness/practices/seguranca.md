# 07 · Segurança na entrega (`SEC`)

**Fontes:** `modules/m3/seguranca-entrega.md`, `ambientes-segredos.md`, `modules/m2/github-actions.md` §4, `quality-gates.md` §3–4, `modules/m1/ia-assistente.md` (privacidade), `auloes/03` (OWASP, atualização), `auloes/06` (chave SSH vazada, imagens/SBOM, soft delete), `auloes/07`.

## Por quê

- **Shift-left:** segurança é parte do fluxo diário (código, dependências, imagem, infra), não auditoria no fim — o modelo "auditoria semanas antes do lançamento" termina em "risco aceito" sem ninguém avaliar impacto.
- Superfície de ataque moderna = **código que você não escreveu** (dependências, imagens, actions).
- Credencial com escopo total = atalho para incidente catastrófico.

## Regras

| ID | Força | Regra | Tier |
|----|-------|-------|------|
| SEC-01 | OBRIGATÓRIO | **Segredos nunca no repositório** (nem em commit antigo, branch esquecida, log, prompt, issue, PR). | S |
| SEC-02 | OBRIGATÓRIO | **Threat model de 1 página por serviço** (Shostack: o que construímos? o que pode dar errado? o que faremos? como saberemos?). Revisar quando a arquitetura muda. Template: [`../templates/threat-model.md`](../templates/threat-model.md). | B |
| SEC-03 | OBRIGATÓRIO | **SQL sempre parametrizado** — nunca concatenar/interpolar entrada. Auditar via busca estática. | A |
| SEC-04 | OBRIGATÓRIO | **Controle de acesso verificado no servidor em todo recurso** (`GET /pedidos/{id}` checa dono). Resposta 404 "não existe **ou** não pertence a você" para evitar enumeração. Teste com 2 usuários (TEST-17). | A |
| SEC-05 | OBRIGATÓRIO | **Secret scan** (gitleaks) no **pre-commit local e no CI**. | A |
| SEC-06 | OBRIGATÓRIO | Segredo vazou ⇒ considerar **comprometido**: **revogar, gerar nova, atualizar dependentes**. Reescrever histórico ajuda, mas não substitui a revogação. (Aulão 06: chave SSH privada exposta ⇒ trocar na hora.) | S |
| SEC-07 | OBRIGATÓRIO | **Menor privilégio** em tudo: usuário de DB por app/schema, token de CI mínimo, roles por função. Para cada credencial: quem usa, para quê, **o que acontece se vazar?** — se "tudo", reduza. | A |
| SEC-08 | RECOMENDADO | Cofre/secret store da plataforma e **credenciais de curta duração** (OIDC) em vez de chave estática. | B |
| SEC-09 | OBRIGATÓRIO | Chave de serviço/`service_role` **jamais no front-end**; operações sensíveis em backend/função autenticada. | A |
| SEC-10 | OBRIGATÓRIO | **SCA:** lockfile + versões fixas; atualizações **pequenas e frequentes** (Dependabot); `npm audit --omit=dev` / `pip-audit`; tratar alerta como teste vermelho; **toda atualização passa pela suíte**. | A |
| SEC-11 | RECOMENDADO | Minimizar dependências (lib de 300 KB para formatar data → 3 linhas nativas). Desconfiar de pacote com poucos downloads/nome parecido (typosquatting). | A |
| SEC-12 | OBRIGATÓRIO | **Imagem base enxuta e mantida**, versão fixa; produção prefere *distroless* quando possível; **scan** (Trivy) com falha em `CRITICAL,HIGH`. | B |
| SEC-13 | RECOMENDADO | Imagens publicadas **assinadas** e com **SBOM** (inventário que permite achar serviços afetados por um zero-day em minutos). | B |
| SEC-14 | OBRIGATÓRIO | **SAST** (Semgrep) no CI; exceções locais com justificativa (CI-09). | B |
| SEC-15 | OBRIGATÓRIO | Actions/ferramentas de CI de terceiros fixadas por **SHA**; permissões mínimas por workflow; sem `pull_request_target` com código de PR. | B |
| SEC-16 | OBRIGATÓRIO | **Logs sem segredo/PII** (senha, token, CPF, e-mail completo). Mascarar na origem. | A |
| SEC-17 | OBRIGATÓRIO | **Senha com hash + salt** (bcrypt/argon2), nunca texto puro nem hash rápido. | A |
| SEC-18 | OBRIGATÓRIO | Dados enviados a **IA** são sanitizados e a política de retenção do fornecedor é conhecida (IA-04). | A |
| SEC-19 | RECOMENDADO | Branch protegida; sem push direto (CI-08). Preferir **soft delete** quando o negócio exige rastro — evita brecha de `DELETE` aberto. | B |
| SEC-20 | OBRIGATÓRIO | Consultar a **edição vigente do OWASP Top 10** e os Cheat Sheets antes de citar categorias; manter dependências e notícias de segurança atualizadas. | A |
| SEC-21 | OBRIGATÓRIO | Banco/serviços **não expostos** à internet por padrão (`publicly_accessible=false`, sem portas de entrada desnecessárias). | B |

## Como fazer

### Threat model em 4 perguntas — exemplo API de pagamentos
1. Construímos um serviço que recebe dados de cartão via checkout.
2. Pode dar errado: webhook forjado, log com dado sensível, dependência vulnerável.
3. Mitigar: validar assinatura de webhook, mascarar logs, alertas de dependência.
4. Validar: teste que falha com assinatura corrompida; sem críticas não documentadas nos scanners.

### OWASP — o que mais se repete
Controle de acesso quebrado · falhas criptográficas · injeção · configuração insegura · componentes vulneráveis.
```python
# vulnerável
cursor.execute(f"SELECT * FROM usuarios WHERE email = '{email}'")
# seguro
cursor.execute("SELECT * FROM usuarios WHERE email = %s", (email,))
```

### Segredos — quando algo vaza
1. Revogar a credencial. 2. Emitir nova. 3. Atualizar sistemas. 4. Só então limpar histórico se necessário. 5. Registrar (postmortem curto). 6. Adicionar a regra que teria pego (gitleaks).
```bash
gitleaks detect --source . --verbose
```

### Cadeia de suprimentos
Pin por hash/commit · menor privilégio no CI · espelho corporativo/registro privado em ambientes críticos · SLSA como roteiro de níveis.

### Pipeline mínimo de segurança
`gitleaks` (pre-commit + CI) → `semgrep` → `npm audit --omit=dev`/`pip-audit` (+ Dependabot) → build da imagem → `trivy` (`CRITICAL,HIGH`, `exit-code: 1`).

### Relatório de auditoria (exercício M3)
Threat model (≥3 ameaças) · análise de dependências (alto severo: **explorável no contexto? por quê?**) · scan de imagem com falha em crítico · teste de autorização A×B. **Toda exceção com justificativa técnica e data de revisão.**

## Anti-padrões
- "Risco aceito" sem dono, sem impacto avaliado, sem data.
- Scanner desligado por falso positivo (CI-09).
- Mascaramento de log como única proteção (base64 de segredo vaza).
- `service_role` no browser; `.env` colado em prompt "para ajudar com uma variável".

## Checklist rápido
- [ ] Diff, logs e prompts sem segredo/PII?
- [ ] SQL parametrizado; autorização testada A×B?
- [ ] Secret scan + SCA + (B) SAST + scan de imagem ativos?
- [ ] Credenciais com escopo mínimo e plano de revogação?
- [ ] Threat model de 1 página (B)?
