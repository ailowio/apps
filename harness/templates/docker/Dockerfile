# Exemplo (Python/FastAPI). Adapte a linguagem mantendo os princípios ENV-02/06/08/09/10.
# ATENÇÃO: Dockerfile NÃO aceita comentário na mesma linha da instrução — comente sempre em linha própria.
#
# Se precisar de toolchain de build, use multi-stage:
#   FROM python:3.12 AS build
#   WORKDIR /src
#   COPY requirements.txt .
#   RUN pip wheel --no-cache-dir --wheel-dir /wheels -r requirements.txt
#   FROM python:3.12-slim
#   COPY --from=build /wheels /wheels
#   RUN pip install --no-cache-dir /wheels/*

# Tag FIXA, nunca latest (ENV-02). Confirme a versão suportada ao iniciar o projeto (ENV-19).
FROM python:3.12-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1

WORKDIR /app

# Manifesto antes do código => camada de dependências em cache (ENV-08)
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

# Usuário não-root (ENV-06); USER vem DEPOIS de instalar/copiar
RUN useradd --create-home appuser
USER appuser

# Documenta a porta; não a publica
EXPOSE 8000

# 0.0.0.0 dentro do container (ENV-10). Logs em stdout/stderr (ENV-09); estado/uploads fora do container.
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
