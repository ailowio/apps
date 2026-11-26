# 06 · Containers, ambientes, configuração e IaC (`ENV`)

**Fontes:** `modules/m1/docker-aula1.md`, `docker-resumo.md`, `modules/m1/videos/aula-01`, `modules/m3/ambientes-segredos.md`, `auloes/01` (Docker/Compose, Nginx+PHP+MySQL), `auloes/06` (efêmeros, `latest`), `auloes/07` (IaC, OpenTofu, OIDC).

## Por quê

- "Funciona na minha máquina" nasce de **ambiente de execução diferente** do de desenvolvimento. Docker empacota app + dependências numa **imagem**; quem executa recebe o mesmo ambiente.
- Container **não é VM**: compartilha o kernel (no Linux é processo isolado por namespaces/cgroups); em macOS/Windows roda dentro de uma VM Linux. Isolamento **não** é fronteira de segurança suficiente — imagem vulnerável continua vulnerável. "Funciona em qualquer lugar" vale para a **mesma arquitetura** (ARM ≠ x86: `--platform linux/amd64`).
- Ambientes **precisam ser parecidos, nunca são iguais**: "bug só em produção quase sempre nasce de diferença não documentada" (12-factor, paridade). Aulão 06: um onboarding que levou uma semana por causa de `mysql:latest` mudar de 8.0 para 8.4 (collation padrão).

## Regras

| ID | Força | Regra | Tier |
|----|-------|-------|------|
| ENV-01 | OBRIGATÓRIO | App roda por **um comando documentado** em ambiente limpo (`docker compose up`), com README testado seguindo-o ao pé da letra. | A |
| ENV-02 | OBRIGATÓRIO | **Tags fixas** de imagem (`python:3.12-slim`, `postgres:16-alpine`) — **nunca `latest`**; produção considera digest `@sha256`. Versões de banco/runtime iguais entre dev/CI/prod. | A |
| ENV-03 | OBRIGATÓRIO | **Mesma imagem imutável** promovida por todos os ambientes; só a **configuração** muda. | B |
| ENV-04 | OBRIGATÓRIO | **Config no ambiente**, não no código (12-factor III). `.env` real gitignored; **`.env.example` versionado** com todas as chaves e sem valores sensíveis. | S |
| ENV-05 | OBRIGATÓRIO | Variáveis obrigatórias **falham cedo na inicialização** com mensagem que cita o nome (`os.environ["DATABASE_URL"]`). Default só se for seguro em qualquer ambiente. | A |
| ENV-06 | OBRIGATÓRIO | Container roda como **usuário não-root** (`USER appuser`); validação: `docker compose exec app whoami` ≠ `root`. | A |
| ENV-07 | OBRIGATÓRIO | **`.dockerignore`** (`.git`, `.env`, `.venv`, `node_modules`, logs, tests) — contexto de build não vaza segredo. | A |
| ENV-08 | OBRIGATÓRIO | **Ordem de camadas para cache**: copiar manifesto de deps → instalar → copiar código. **Multi-stage** quando houver toolchain de build. Minimizar camadas desnecessárias. | A |
| ENV-09 | OBRIGATÓRIO | **Logs no stdout/stderr** (12-factor XI); nada de arquivo de log interno. **Estado fora do container** (volume/DB/objeto) — container é descartável. | A |
| ENV-10 | OBRIGATÓRIO | Servidor escuta **`0.0.0.0`** dentro do container (127.0.0.1 = o próprio container). | A |
| ENV-11 | OBRIGATÓRIO | Compose: **`healthcheck` + `depends_on: condition: service_healthy`** (ordem de start ≠ pronto para conectar). | A |
| ENV-12 | EVITAR | `docker compose down -v` sem consciência — **apaga volume**/dados. Nunca em ambiente com dados reais. | A |
| ENV-13 | OBRIGATÓRIO | Bancos separados para **dev manual** e **testes automatizados**. | A |
| ENV-14 | RECOMENDADO | Bind mount em dev: proteger `node_modules`/`.venv` do host com volume anônimo. | A |
| ENV-15 | OBRIGATÓRIO | **Infra como código** (OpenTofu/Terraform ou compose versionado); **nenhum recurso criado clicando no console**; mudança de infra = PR revisada. | B |
| ENV-16 | OBRIGATÓRIO | **State do IaC** em backend remoto criptografado e com acesso restrito — **nunca no repo**. | B |
| ENV-17 | RECOMENDADO | **GitOps** só quando Git, revisão e CI/CD já são sólidos; alteração manual no cluster é sobrescrita (esperado). | B |
| ENV-18 | OBRIGATÓRIO | **Menor privilégio**: app usa usuário de banco restrito ao próprio schema (nunca superusuário); jobs de CI com permissão mínima. | A |
| ENV-19 | OBRIGATÓRIO | Verificar **versões atuais/suportadas** de runtime e imagem ao iniciar o app (material do curso usa `python:3.9` em exemplo inicial; o resumo usa 3.12). | S |
| ENV-20 | RECOMENDADO | **Ambientes efêmeros** (PR/preview) para validar mudança de infra/banco sem tocar o estável. | B |

## Como fazer

### Dockerfile (API) — modelo
```dockerfile
FROM python:3.12-slim
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt     # camada cacheável
COPY . .
RUN useradd --create-home appuser
USER appuser                                            # APÓS instalar/copiar
EXPOSE 8000                                             # documenta; não publica
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```
Modelo completo + compose + `.dockerignore`: [`../templates/docker/`](../templates/docker/).

### Fluxo mental
`Dockerfile` → `docker build` → **imagem** (read-only, camadas) → `docker run` → **container** (camada gravável efêmera). Muitos containers por imagem; apagar container não apaga imagem.

### Comandos do dia a dia
`docker ps [-a]` · `images` · `logs -f <c>` · `exec -it <c> sh` · `stop` · `rm` · `rmi` · `compose up -d --build` · `compose down` · `run --rm` (limpa o container ao fim). Diagnóstico: `logs` + `inspect` resolvem em ~1 min.

### Arquitetura
Client CLI → Daemon → Registry. Rede do Compose: nome do serviço é **hostname** (`db`). Volume nomeado sobrevive a `down`; `tmpfs` só para casos específicos.

### Config e segredos
Ordem de maturidade: variáveis de ambiente → `.env` ignorado → cofre/secret store da plataforma → **credenciais de curta duração** sob demanda. Detalhe em SEC-06..09.

### IaC — modelo "tudo é código" (aulão 07)
Provisionar tudo por código (OpenTofu), deploy por GitHub Actions **sem senha nem JSON de conta de serviço** (troca por **token OIDC de curta duração** emitido pela nuvem), VM **sem porta de entrada aberta** (tráfego por túnel Cloudflare), deploy serializado (um por vez), imagem em registry. Trazer o ambiente do zero com um comando, e desfazer com `git revert`.

Exemplo seguro de recurso: `publicly_accessible = false`, `manage_master_user_password = true`.

### Três ambientes sem mudar código (exercício M3)
`.env.example` completo · falha cedo sem `DATABASE_URL` · `LOG_LEVEL=DEBUG` sem editar código · scanner de segredo detecta chave falsa (`AKIA` + 16 maiúsculas) · usuário SQL dedicado sem `DROP TABLE`.

## Anti-padrões
- `FROM x:latest`; segredo em `ENV` de Dockerfile; `.env` dentro da imagem.
- SQLite em dev e PostgreSQL em prod (classe inteira de falhas no dia do deploy).
- Uploads gravados dentro do container.
- Deploy "à mão" por uma pessoa específica (ponto único de falha).

## Checklist rápido
- [ ] Um comando sobe tudo? README testado em máquina limpa?
- [ ] Tags fixas, não-root, `.dockerignore`, healthcheck?
- [ ] `.env.example` completo; app falha cedo sem obrigatórias?
- [ ] Estado fora do container; logs no stdout?
- [ ] (B) Infra como código; state remoto; sem recursos "clicados"?
