# 02 · Git, PRs e versionamento (`GIT`)

**Fontes:** `modules/m1/git-aula2.md`, `git-aula2-parte2.md`, `git-resumo.md`, `modules/m2/quality-gates.md` (branch protection), `modules/m3/devops-entrega.md` (trunk-based), `auloes/02`, `auloes/06–07` (commits semânticos, branch protegida).

## Por quê

- Git guarda **snapshots**, não diffs: cada commit aponta para a árvore completa (arquivos iguais reaproveitam o objeto). `HEAD` aponta para a branch que aponta para o último commit — quase todo "desfazer" é mover ponteiro.
- Commit pequeno e focado = fácil de revisar, reverter e achar com `git bisect`.
- PR é recurso da **plataforma**, não do Git: espaço de revisão e registro do *porquê*.
- Versão comunica o **contrato**, não o tamanho da mudança.

## Regras

| ID | Força | Regra | Tier |
|----|-------|-------|------|
| GIT-01 | OBRIGATÓRIO | Configurar identidade (`user.name`, `user.email`, `init.defaultBranch main`). | S |
| GIT-02 | OBRIGATÓRIO | **Um commit = uma ideia.** Não commitar código quebrado nem arquivos temporários. | A |
| GIT-03 | OBRIGATÓRIO | Mensagens em **Conventional Commits**: `tipo(escopo): descrição no imperativo`. Tipos: `feat`, `fix`, `docs`, `test`, `refactor`, `perf`, `chore`, `ci`. O corpo explica o **porquê**, não o "quê". | A |
| GIT-04 | OBRIGATÓRIO | `.gitignore` criado **antes** do primeiro commit (deps, `.env`, build, logs, caches, mídia temporária). | S |
| GIT-05 | OBRIGATÓRIO | Nunca commitar segredo. Se commitou: **revogar e trocar a credencial** — apagar do histórico não basta (clones preservam). | S |
| GIT-06 | OBRIGATÓRIO | Trabalhar em **branch curta** saída de `main` atualizada; nome `feature/…`, `fix/…`, `docs/…`, `chore/…`. | A |
| GIT-07 | OBRIGATÓRIO | `main` **protegida**: sem push direto; PR obrigatório; checks obrigatórios; branch atualizada antes do merge; sem bypass de admin (ou bypass registrado). | B (A: PR por convenção) |
| GIT-08 | RECOMENDADO | PR **pequena** (alvo ≲200 linhas; ~3.000 vira "lgtm"). Título que descreve; descrição com motivo, como testar e risco. | A |
| GIT-09 | RECOMENDADO | Integrar na `main` **com frequência** (trunk-based): branch viva >1–2 dias é sinal de lote grande demais. | A |
| GIT-10 | RECOMENDADO | Atualizar branch: **merge** (ou squash na PR) em branches compartilhadas; **rebase** só em branch que só você usa. Nunca reescrever histórico publicado. | A |
| GIT-11 | OBRIGATÓRIO | Desfazer commit **já publicado** com `git revert` (commit inverso), não `reset`. | A |
| GIT-12 | OBRIGATÓRIO | Antes de `git add`, `git status`/`git diff --staged`. Evitar `git add .` por hábito. | A |
| GIT-13 | OBRIGATÓRIO | Versionar com **SemVer 2.0** (`MAJOR.MINOR.PATCH`) e **tag** `vX.Y.Z` a cada release. | A (apps com consumidor) |
| GIT-14 | RECOMENDADO | Gerar changelog/release a partir dos commits convencionais (`feat`→MINOR, `fix`→PATCH, `!`/`BREAKING CHANGE:`→MAJOR). | A |
| GIT-15 | OBRIGATÓRIO | Resolver conflito **entendendo os dois lados**; na dúvida, perguntar a quem escreveu. Nunca "aceitar um lado" às cegas. | A |
| GIT-16 | RECOMENDADO | Em equipe: `CONTRIBUTORS.md`; squash merge configurado para histórico linear da `main`. | A |

## Como fazer

### Fluxo diário
```bash
git switch main && git pull
git switch -c feature/formulario-contato
# editar, rodar `verify`
git status && git add src/contato.ts tests/contato.test.ts
git diff --staged
git commit -m "feat(contato): validar e-mail no formulário" -m "Evita cadastro com domínio inválido (erro 422 no backend)."
git push -u origin feature/formulario-contato   # abre PR
```

### Desfazer — escolha pela situação
| Situação | Comando | Efeito / cuidado |
|----------|---------|------------------|
| Editou, não adicionou | `git restore arq` | Descarta edição — irreversível |
| Adicionou, não commitou | `git restore --staged arq` | Tira do stage; edição fica |
| Commitou local, quer refazer | `git reset --soft HEAD~1` | Mantém mudanças staged |
| Commitou local, descartar | `git reset --hard HEAD~1` | Destrutivo — conferir `status`/`diff` antes |
| **Já publicado** | `git revert <sha>` | Commit novo inverso; não reescreve histórico |
| "Perdi" um commit | `git reflog` | Por onde o HEAD passou nos últimos dias |
| Arquivo versionado por engano | `git rm --cached arq` + `.gitignore` | Se tinha segredo → **comprometido**, trocar |

### SemVer — aplicar ao contrato
- `MAJOR`: quebra compatibilidade (remover endpoint/campo, mudar formato, renomear campo lido por clientes — **mesmo com 2 linhas de código**).
- `MINOR`: funcionalidade compatível (endpoint novo, parâmetro opcional, campo opcional na resposta).
- `PATCH`: correção/otimização sem mudar contrato (trocar banco sem alterar respostas pode ser PATCH).
- Ao subir um nível, os da direita zeram (2.4.1 → 2.5.0 → 3.0.0).
- Pré-release: `1.0.0-alpha.1 < -beta.1 < -rc.1 < 1.0.0`.
- Versão de produto interno com granularidade fina (ex.: um bump por feature, como no `erp-referencia` 2.454.0) é escolha válida **se** a regra é consistente e o CHANGELOG acompanha — registrar no README do app.

### Template mínimo de PR
Ver [`../templates/pull-request.md`](../templates/pull-request.md).

## Anti-padrões
- `fix bug`, `wip`, `ajustes` como mensagem. 
- PR gigante "para revisar depois".
- Reescrever histórico compartilhado (`push --force` na `main`).
- Adicionar `.env` ao `.gitignore` **depois** de versioná-lo (não remove do histórico).
- Merge de PR com CI vermelho "porque é urgente" (vira bypass não registrado).

## Checklist rápido
- [ ] Branch curta de `main` atualizada?
- [ ] `status`/`diff --staged` antes de commitar?
- [ ] Commits convencionais, explicando o porquê?
- [ ] PR pequena com template; CI verde; revisão humana?
- [ ] Release → tag SemVer + changelog?
